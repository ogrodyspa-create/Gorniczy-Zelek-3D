import * as T from 'three/webgpu';
import {ConvexGeometry} from 'three/addons/geometries/ConvexGeometry.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';

export const MINERAL_NAMES=['CHALKOZYN','BORNIT','CHALKOPIRYT'];
/** Massive host rock and embedded crystal aggregates, not displaced spherical balls. */
export function makeOreSpecimen(kind:number,variant=0){
  let seed=921+kind*103+variant*307;
  const random=()=>{seed=(Math.imul(seed,1664525)+1013904223)|0;return (seed>>>0)/4294967296;};
  const chunks:T.BufferGeometry[]=[];
  const colorize=(g:T.BufferGeometry,base:T.Color,ore:boolean)=>{
    g.deleteAttribute('uv');
    const colors=new Float32Array(g.attributes.position.count*3);
    for(let i=0;i<colors.length;i+=9){const c=base.clone().multiplyScalar(.7+random()*.5);if(ore&&kind===1&&random()>.65)c.setHSL(.60+random()*.17,.28,.23+random()*.12);for(let j=0;j<9&&i+j<colors.length;j+=3)c.toArray(colors,i+j);}
    g.setAttribute('color',new T.BufferAttribute(colors,3));chunks.push(g);
  };
  const points:T.Vector3[]=[];
  for(let i=0;i<38;i++){const a=i*Math.PI*2/38,r=.008+random()*.004;points.push(new T.Vector3(Math.cos(a)*r,.001+random()*.009,Math.sin(a)*r*.65));}
  points.push(new T.Vector3(0,.014,0));
  colorize(new ConvexGeometry(points),new T.Color('#70665a'),false);
  for(let i=0;i<30;i++){
    const x=(random()-.5)*.016,z=(random()-.5)*.010,y=.007+random()*.006,s=.0013+random()*.0025;
    let g:T.BufferGeometry;
    if(kind===0){g=new T.CylinderGeometry(s,s*.9,s*.55,6,1).toNonIndexed();g.rotateX(random()*.6);}
    else if(kind===2){g=new T.OctahedronGeometry(s,0);g.scale(1,.65,1);g.rotateY(random()*Math.PI);}
    else{const p=[];for(let n=0;n<10;n++)p.push(new T.Vector3((random()-.5)*s*2,(random()-.5)*s*1.3,(random()-.5)*s*2));g=new ConvexGeometry(p);}
    g.translate(x,y,z);colorize(g,new T.Color(['#64717b','#a46746','#d8b75d'][kind]),true);
  }
  const geometry=mergeGeometries(chunks);chunks.forEach(g=>g.dispose());geometry.computeVertexNormals();
  const material=new T.MeshStandardNodeMaterial({vertexColors:true,metalness:[.78,.72,.8][kind],roughness:[.31,.40,.28][kind],flatShading:true});
  const mesh=new T.Mesh(geometry,material);mesh.name=MINERAL_NAMES[kind];mesh.rotation.y=variant*.7;return mesh;
}

export function mineralShelfLabel(){
  const c=document.createElement('canvas');c.width=1024;c.height=96;const g=c.getContext('2d')!;
  g.fillStyle='#172126';g.fillRect(0,0,1024,96);g.textAlign='center';g.fillStyle='#f1d6b2';g.font='600 42px sans-serif';
  MINERAL_NAMES.forEach((n,i)=>g.fillText(n,(i+.5)*1024/3,62,315));
  const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;
  return new T.Mesh(new T.PlaneGeometry(.142,.009),new T.MeshBasicNodeMaterial({map}));
}


