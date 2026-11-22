import * as T from 'three/webgpu';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';

/** Text planes share their canvas aspect ratio; font fitting never stretches glyphs. */
export function careerTextMetrics(w:number,h:number){
  const height=256,width=Math.round(height*w/h);
  return {width,height,planeHeight:w*height/width};
}
export function careerLines(title:string){
  if(title==='BRANŻOWA SZKOŁA I STOPNIA')return ['BRANŻOWA SZKOŁA','I STOPNIA'];
  if(title==='KLASA WIELOZAWODOWA')return ['KLASA','WIELOZAWODOWA'];
  if(title==='MOTORYZACJA + KOLEJE DOLNOŚLĄSKIE')return ['MOTORYZACJA +','KOLEJE DOLNOŚLĄSKIE'];
  if(title==='OPERATOR CNC')return ['OPERATOR','CNC'];
  return [title];
}
/** Shallow architectural relief. Local +Z faces into the room. No colliders. */
export function careerExhibition(rows:string[][][]){
  const group=new T.Group();group.name='career-showroom';
  const graphite=new T.MeshStandardNodeMaterial({color:'#10171d',metalness:.55,roughness:.38});
  const copper=new T.MeshStandardNodeMaterial({color:'#bd8050',metalness:.82,roughness:.28});
  const inset=new T.MeshStandardNodeMaterial({color:'#202b32',metalness:.45,roughness:.35});
  const glow=new T.MeshBasicNodeMaterial({color:new T.Color(1.5,.78,.30)});
  const batches=new Map<T.Material,T.BufferGeometry[]>();
  const box=(w:number,h:number,d:number,x:number,y:number,z:number,m:T.Material)=>{
    const g=new T.BoxGeometry(w,h,d);g.translate(x,y,z);const a=batches.get(m)??[];a.push(g);batches.set(m,a);
  };
  const text=(title:string,w:number,h:number,x:number,y:number,z:number,fontHeight:number,color='#f8e9d3')=>{
    const {width,height,planeHeight}=careerTextMetrics(w,h),c=document.createElement('canvas');c.width=width;c.height=height;
    const ctx=c.getContext('2d')!,lines=careerLines(title);ctx.fillStyle=color;ctx.textAlign='center';ctx.textBaseline='middle';
    let size=fontHeight/planeHeight*height;
    ctx.font=`600 ${size}px Arial, sans-serif`;
    const widest=Math.max(...lines.map(line=>ctx.measureText(line).width));
    size=Math.min(size,size*(width*.91)/widest,height*.84/(lines.length*1.2));
    ctx.font=`600 ${size}px Arial, sans-serif`;
    lines.forEach((line,i)=>ctx.fillText(line,width/2,height/2+(i-(lines.length-1)/2)*size*1.2));
    const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8;
    const mesh=new T.Mesh(new T.PlaneGeometry(w,planeHeight),new T.MeshBasicNodeMaterial({map,transparent:true,depthWrite:false}));mesh.name=title;mesh.position.set(x,y,z);group.add(mesh);
  };
  box(.605,.043,.007,0,.211,0,graphite);
  box(.580,.0008,.001,0,.188,.004,glow);
  text('GÓRNICZA',.35,.025,0,.218,.004,.021,'#edbd83');
  text('Z TRADYCJI DO TECHNOLOGII',.36,.012,0,.198,.004,.0085);
  rows.forEach((column,col)=>{
    const x=col===0?-.155:.155;
    box(.294,.172,.008,x,.097,0,graphite);
    for(const edge of [-1,1])box(.0007,.166,.001,x+edge*.146,.097,.0045,copper);
    text(col?'BRANŻOWA SZKOŁA I STOPNIA':'TECHNIKUM',.276,.028,x,.164,.005,.0115);
    box(.268,.0007,.001,x,.146,.005,glow);
    const area=.126,gap=.007,step=area/column.length,tileH=step-gap;
    column.forEach((row,r)=>row.forEach((name,i)=>{
      const tileW=(.272-gap*(row.length-1))/row.length;
      const cx=x-.136+tileW/2+i*(tileW+gap),cy=.139-tileH/2-r*step;
      box(tileW,tileH,.004,cx,cy,.006,copper);
      box(tileW-.0014,tileH-.0014,.0045,cx,cy,.007,inset);
      box(tileW-.006,.00065,.001,cx,cy-tileH/2+.001,.0095,glow);
      text(name,tileW-.005,tileH-.004,cx,cy,.0095,.010);
    }));
  });
  for(const [material,geometries] of batches){const geometry=mergeGeometries(geometries);geometries.forEach(g=>g.dispose());const mesh=new T.Mesh(geometry,material);mesh.receiveShadow=true;group.add(mesh);}
  group.position.set(.450,0,.18);group.rotation.y=-Math.PI/2;return group;
}
