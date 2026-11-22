/** Offline, deterministic conversion of horizon man's CC BY 4.0 GLB.
 * Original is read-only. Convert spec/gloss textures in linear light, keep hover,
 * compact referenced accessors, share identical materials. No mesh simplification.
 */
import {readFileSync,writeFileSync} from 'node:fs';
import {Buffer} from 'node:buffer';
import {inflateSync,deflateSync} from 'node:zlib';
import {createHash} from 'node:crypto';
const source=process.argv[2];
if(!source)throw Error('Usage: node scripts/prepare-drone.mjs path/to/original.glb');
const file=readFileSync(source),jsonLength=file.readUInt32LE(12);
if(file.toString('ascii',0,4)!=='glTF'||file.readUInt32LE(4)!==2)throw Error('Expected GLB2');
const gltf=JSON.parse(file.subarray(20,20+jsonLength).toString()),binary=file.subarray(28+jsonLength);
const view=i=>{const v=gltf.bufferViews[i];return binary.subarray(v.byteOffset||0,(v.byteOffset||0)+v.byteLength);};
function decodePNG(buf){
  const width=buf.readUInt32BE(16),height=buf.readUInt32BE(20),channels=buf[25]===2?3:buf[25]===6?4:0;
  if(buf[24]!==8||buf[28]!==0||!channels)throw Error('Expected noninterlaced RGB/RGBA PNG');
  const chunks=[];for(let p=8;p<buf.length;){const len=buf.readUInt32BE(p);if(buf.toString('ascii',p+4,p+8)==='IDAT')chunks.push(buf.subarray(p+8,p+8+len));p+=len+12;}
  const raw=inflateSync(Buffer.concat(chunks)),stride=width*channels,out=Buffer.alloc(stride*height);
  if(raw.length!==(stride+1)*height)throw Error('PNG length mismatch');
  for(let y=0;y<height;y++)for(let x=0;x<stride;x++){
    const filter=raw[y*(stride+1)],left=x>=channels?out[y*stride+x-channels]:0,up=y?out[(y-1)*stride+x]:0,ul=y&&x>=channels?out[(y-1)*stride+x-channels]:0;
    const p=left+up-ul,pa=Math.abs(p-left),pb=Math.abs(p-up),pc=Math.abs(p-ul);
    const predictor=[0,left,up,Math.floor((left+up)/2),pa<=pb&&pa<=pc?left:pb<=pc?up:ul][filter];
    if(predictor===undefined)throw Error('PNG filter');out[y*stride+x]=(raw[y*(stride+1)+x+1]+predictor)&255;
  }
  return {width,height,channels,out};
}
function crc32(bytes){let c=0xffffffff;for(const b of bytes){c^=b;for(let k=0;k<8;k++)c=(c>>>1)^((c&1)?0xedb88320:0);}return (c^0xffffffff)>>>0;}
function chunk(type,data){const t=Buffer.from(type),out=Buffer.alloc(data.length+12);out.writeUInt32BE(data.length);t.copy(out,4);data.copy(out,8);out.writeUInt32BE(crc32(Buffer.concat([t,data])),out.length-4);return out;}
function png(width,height,rgba){const ihdr=Buffer.alloc(13);ihdr.writeUInt32BE(width);ihdr.writeUInt32BE(height,4);ihdr[8]=8;ihdr[9]=6;const rows=Buffer.alloc((width*4+1)*height);for(let y=0;y<height;y++)rgba.copy(rows,y*(width*4+1)+1,y*width*4,(y+1)*width*4);return Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),chunk('IHDR',ihdr),chunk('IDAT',deflateSync(rows,{level:9})),chunk('IEND',Buffer.alloc(0))]);}
const diffuse=decodePNG(view(gltf.images[0].bufferView)),spec=decodePNG(view(gltf.images[1].bufferView));
if(diffuse.width!==spec.width||diffuse.height!==spec.height)throw Error('Texture dimensions differ');
const count=diffuse.width*diffuse.height,base=Buffer.alloc(count*4),mr=Buffer.alloc(count*4);
const linear=v=>{v/=255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4;};
const srgb=v=>{v=Math.max(0,Math.min(1,v));return Math.round(255*(v<=.0031308?v*12.92:1.055*v**(1/2.4)-.055));};
const brightness=c=>Math.sqrt(.299*c[0]**2+.587*c[1]**2+.114*c[2]**2);
for(let i=0;i<count;i++){
  const d=[0,1,2].map(k=>linear(diffuse.out[i*diffuse.channels+k])),s=[0,1,2].map(k=>linear(spec.out[i*4+k]));
  const strength=1-Math.max(...s),sb=brightness(s),db=brightness(d),a=.04,b=db*strength/.96+sb-.08,c=.04-sb;
  const metal=sb<.04?0:Math.max(0,Math.min(1,(-b+Math.sqrt(Math.max(0,b*b-4*a*c)))/(2*a)));
  for(let k=0;k<3;k++){const fromD=d[k]*strength/.96/Math.max(1-metal,1e-6),fromS=(s[k]-.04*(1-metal))/Math.max(metal,1e-6);base[i*4+k]=srgb(fromD*(1-metal*metal)+fromS*metal*metal);}
  base[i*4+3]=255;mr[i*4]=255;mr[i*4+1]=255-spec.out[i*4+3];mr[i*4+2]=Math.round(metal*255);mr[i*4+3]=255;
}
const images=[png(diffuse.width,diffuse.height,base),png(diffuse.width,diffuse.height,mr),view(gltf.images[2].bufferView),view(gltf.images[3].bufferView)];
gltf.animations=gltf.animations.filter(a=>a.name==='hover');if(gltf.animations.length!==1)throw Error('Expected hover');
const used=new Set();for(const m of gltf.meshes)for(const p of m.primitives){Object.values(p.attributes).forEach(a=>used.add(a));if(p.indices!==undefined)used.add(p.indices);if(p.targets)throw Error('Unexpected morph target');p.material=0;}
for(const s of gltf.skins||[])if(s.inverseBindMatrices!==undefined)used.add(s.inverseBindMatrices);
for(const a of gltf.animations)for(const s of a.samplers){used.add(s.input);used.add(s.output);}
const oldAccessors=gltf.accessors,oldViews=gltf.bufferViews,accessors=[],views=[],parts=[];let offset=0;const mapping=new Map();
function append(data){const index=views.length;views.push({buffer:0,byteOffset:offset,byteLength:data.length});parts.push(data);offset+=data.length;const pad=(4-offset%4)%4;if(pad){parts.push(Buffer.alloc(pad));offset+=pad;}return index;}
for(const index of [...used].sort((a,b)=>a-b)){
  const old=oldAccessors[index];if(old.sparse)throw Error('Unexpected sparse accessor');const components={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT4:16}[old.type],bytes={5120:1,5121:1,5122:2,5123:2,5125:4,5126:4}[old.componentType],size=components*bytes;
  const v=oldViews[old.bufferView],stride=v.byteStride||size,data=Buffer.alloc(old.count*size),start=(v.byteOffset||0)+(old.byteOffset||0);
  for(let i=0;i<old.count;i++)binary.copy(data,i*size,start+i*stride,start+i*stride+size);
  mapping.set(index,accessors.length);accessors.push({...old,bufferView:append(data),byteOffset:0});
}
for(const m of gltf.meshes)for(const p of m.primitives){for(const k of Object.keys(p.attributes))p.attributes[k]=mapping.get(p.attributes[k]);if(p.indices!==undefined)p.indices=mapping.get(p.indices);}
for(const s of gltf.skins||[])if(s.inverseBindMatrices!==undefined)s.inverseBindMatrices=mapping.get(s.inverseBindMatrices);
for(const a of gltf.animations)for(const s of a.samplers){s.input=mapping.get(s.input);s.output=mapping.get(s.output);}
gltf.images=images.map(data=>({bufferView:append(data),mimeType:'image/png'}));gltf.accessors=accessors;gltf.bufferViews=views;gltf.buffers=[{byteLength:offset}];
gltf.materials=[{name:'horizon-man-drone-PBR',doubleSided:true,pbrMetallicRoughness:{baseColorTexture:{index:0},metallicRoughnessTexture:{index:1},metallicFactor:1,roughnessFactor:1},normalTexture:{index:2},occlusionTexture:{index:3}}];
delete gltf.extensionsRequired;delete gltf.extensionsUsed;
gltf.asset.extras.modifications='Specular/glossiness to metallic/roughness approximation; shared material; hover only; lossless accessor repacking. Original geometry, rig and hover keys retained.';
let json=Buffer.from(JSON.stringify(gltf));json=Buffer.concat([json,Buffer.alloc((4-json.length%4)%4,32)]);const bin=Buffer.concat(parts),header=Buffer.alloc(20),bh=Buffer.alloc(8);header.write('glTF');header.writeUInt32LE(2,4);header.writeUInt32LE(28+json.length+bin.length,8);header.writeUInt32LE(json.length,12);header.writeUInt32LE(0x4e4f534a,16);bh.writeUInt32LE(bin.length);bh.writeUInt32LE(0x004e4942,4);
const result=Buffer.concat([header,json,bh,bin]);writeFileSync('public/models/dron-demo.glb',result);
console.log(JSON.stringify({originalSHA256:createHash('sha256').update(file).digest('hex'),originalBytes:file.length,resultBytes:result.length,materials:1,animation:'hover',accessors:accessors.length}));
