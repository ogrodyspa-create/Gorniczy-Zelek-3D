import * as T from 'three/webgpu';
import {careerExhibition} from './career-exhibition.ts';

export const CAREER_ROWS = [
  [['INFORMATYK','MECHATRONIK','ROBOTYK'],['MECHANIK','ELEKTRYK'],['SPAWALNIK','GÓRNIK']],
  [['ELEKTRYK','GÓRNIK'],['ŚLUSARZ','OPERATOR CNC'],['KLASA WIELOZAWODOWA'],['MOTORYZACJA + KOLEJE DOLNOŚLĄSKIE']],
];

/** Decorative surfaces only. No collider, camera, light or existing object changes. */
export class WorkshopDecor {
  readonly group=new T.Group();
  static async create(parent:T.Object3D,hideDistantShaft=false){
    const mural=await new T.TextureLoader().loadAsync(`${import.meta.env.BASE_URL}models/copper-mine-wide.png`);
    mural.colorSpace=T.SRGBColorSpace;mural.anisotropy=8;
    mural.repeat.y=.218/(.855/3);mural.offset.y=(1-mural.repeat.y)/2;
    return new WorkshopDecor(parent,mural,hideDistantShaft);
  }
  private constructor(parent:T.Object3D,mural:T.Texture,hideDistantShaft:boolean){
    this.group.name='workshop-wall-decor';parent.add(this.group);
    const panel=(map:T.Texture,w:number,h:number,x:number,y:number,z:number,rotation=0)=>{
      const mesh=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicNodeMaterial({map}));
      mesh.position.set(x,y,z);mesh.rotation.y=rotation;this.group.add(mesh);return mesh;
    };
    const canvas=(w:number,h:number,paint:(c:CanvasRenderingContext2D)=>void)=>{
      const c=document.createElement('canvas');c.width=w;c.height=h;paint(c.getContext('2d')!);
      const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t;
    };
    this.group.add(careerExhibition(CAREER_ROWS));
    const patrons=canvas(1024,460,c=>{
      c.fillStyle='#15272a';c.fillRect(0,0,1024,460);c.strokeStyle='#a77952';c.lineWidth=4;c.strokeRect(8,8,1008,444);
      c.textAlign='center';c.fillStyle='#dfc8a9';c.font='500 38px sans-serif';c.fillText('KLASY PATRONACKIE',512,66);
      for(const [s,y,size] of [['KGHM',210,92],['KOLEJE DOLNOŚLĄSKIE',365,54]] as const){
        c.strokeStyle='#6c5743';c.strokeRect(40,y-105,944,135);c.fillStyle='#ffe5b8';c.shadowColor='#f5a35c';c.shadowBlur=17;c.font=`600 ${size}px sans-serif`;c.fillText(s,512,y);c.shadowBlur=0;
      }
    });
    panel(patrons,.174,.078,.322,.211,-.318);
    // Cover the left wall, with uniform scale and a vertical crop, not stretched vehicles.
    panel(mural,.855,.218,-.458,.119,.075,Math.PI/2);
    const copper=new T.MeshStandardNodeMaterial({color:'#ac7952',metalness:.7,roughness:.45});
    const beam=(a:T.Vector3,b:T.Vector3,r:number,material:T.Material)=>{
      const d=b.clone().sub(a),mesh=new T.Mesh(new T.CylinderGeometry(r,r,d.length(),6),material);
      mesh.position.copy(a).add(b).multiplyScalar(.5);mesh.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());this.group.add(mesh);
    };
    const led=new T.MeshBasicNodeMaterial({color:new T.Color(2,1.05,.4)});
    for(const y of [.010,.228])beam(new T.Vector3(-.455,y,-.351),new T.Vector3(-.455,y,.501),.00065,led);
    // Slim overhead reveal, without protruding into the circulation area.
    const reveal=new T.Mesh(new T.BoxGeometry(.006,.003,.855),copper);reveal.position.set(-.457,.232,.075);this.group.add(reveal);
    // Recessed mine entrance surround: a shallow lintel, not a tunnel.
    const frameSteel=new T.MeshStandardNodeMaterial({color:'#182125',metalness:.72,roughness:.36});
    const frameBox=(w:number,h:number,d:number,x:number,y:number,z:number,material:T.Material)=>{const mesh=new T.Mesh(new T.BoxGeometry(w,h,d),material);mesh.position.set(x,y,z);this.group.add(mesh);};
    frameBox(.038,.015,.89,-.450,.243,.075,frameSteel);
    frameBox(.025,.002,.862,-.442,.234,.075,copper);
    for(const z of [-.359,.509]){
      frameBox(.022,.237,.014,-.451,.119,z,frameSteel);
      frameBox(.001,.222,.002,-.439,.119,z+(z<0?.008:-.008),led);
      frameBox(.030,.008,.023,-.450,.004,z,copper);
    }
    // Distant lightweight headframe silhouette, outside the workshop's bounds.
    if(hideDistantShaft)return;
    const steel=new T.MeshBasicNodeMaterial({color:'#647575'}),rail=new T.MeshBasicNodeMaterial({color:'#aa946b'});
    const base=new T.Vector3(-1.12,-.04,-1.55);
    const v=(x:number,y:number,z:number)=>base.clone().add(new T.Vector3(x,y,z));
    for(const z of [-.08,.08]){
      for(const x of [-.12,.12])beam(v(x,0,z),v(x*.55,.93,z),.012,steel);
      for(let y=.06;y<.9;y+=.145){beam(v(-.12+y*.058,y,z),v(.12-(y+.145)*.058,y+.145,z),.005,steel);beam(v(.12-y*.058,y,z),v(-.12+(y+.145)*.058,y+.145,z),.005,steel);}
      beam(v(-.065,.88,z),v(.32,0,z+.1),.015,steel);
      beam(v(-.16,.94,z),v(.16,.94,z),.01,rail);
    }
    for(const z of [-.07,.07]){
      const wheel=new T.Mesh(new T.TorusGeometry(.067,.006,6,32),rail);wheel.position.copy(v(0,.97,z));this.group.add(wheel);
      for(let i=0;i<8;i++){const a=i*Math.PI/4;beam(v(0,.97,z),v(Math.cos(a)*.065,.97+Math.sin(a)*.065,z),.0025,steel);}
    }
    const deck=new T.Mesh(new T.BoxGeometry(.33,.018,.22),steel);deck.position.copy(v(0,.89,0));this.group.add(deck);
  }
  dispose(){
    const materials=new Set<T.Material>(),textures=new Set<T.Texture>();
    this.group.traverse(o=>{if(o instanceof T.Mesh){o.geometry.dispose();for(const m of Array.isArray(o.material)?o.material:[o.material]){materials.add(m);for(const value of Object.values(m))if(value instanceof T.Texture)textures.add(value);}}});
    materials.forEach(m=>m.dispose());textures.forEach(t=>t.dispose());this.group.removeFromParent();
  }
}



