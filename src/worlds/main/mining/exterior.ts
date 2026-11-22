import * as T from 'three/webgpu';
import {makeCopperBeltPanorama} from './panorama.ts';
import {CyberHologram} from './cyber-hologram.ts';
import {makeExteriorGround} from './exterior-ground.ts';
import type {CausticReceivers} from '../../../graphics/optics/caustic-receivers.ts';
import type {FacilityShadows} from '../../../facilities/shadows.ts';
import {CYBER_POSITION,CYBER_LESSONS,cyberProximity} from './cyber-content.ts';

/** Optional local exhibition. Receives position read-only; never mutates physics. */
export class ExteriorExhibit {
  readonly group=new T.Group();
  private readonly hologram=new CyberHologram();
  private readonly ground:ReturnType<typeof makeExteriorGround>;
  private readonly button=document.createElement('button');
  private readonly dialog=document.createElement('dialog');
  private readonly abort=new AbortController();
  private elapsed=0;private disposed=false;
  constructor(parent:T.Object3D,caustics:CausticReceivers,shadows:FacilityShadows,windowFraction:number){
    this.group.name='exterior-demo';parent.add(this.group);this.group.add(makeCopperBeltPanorama());
    this.ground=makeExteriorGround(caustics,shadows,windowFraction);this.group.add(this.ground.mesh);
    const installation=new T.Group();installation.position.set(CYBER_POSITION.x,0,CYBER_POSITION.z);this.group.add(installation);
    const copper=new T.MeshBasicNodeMaterial({color:'#bf8a62'});
    for(const radius of [.13,.145]){const ring=new T.Mesh(new T.TorusGeometry(radius,.0014,6,64),copper);ring.rotation.x=-Math.PI/2;ring.position.y=.001;installation.add(ring);}
    installation.add(this.hologram.group);
    const pedestal=new T.Mesh(new T.CylinderGeometry(.085,.095,.008,48),new T.MeshStandardNodeMaterial({color:'#24343b',metalness:.7,roughness:.35}));pedestal.position.y=.004;installation.add(pedestal);
    const label=(lines:string[],w:number,h:number,y:number)=>{
      const c=document.createElement('canvas');c.width=1536;c.height=256;const g=c.getContext('2d')!;
      g.fillStyle='#102b36ec';g.roundRect(0,0,1536,256,18);g.fill();g.strokeStyle='#be8d63';g.lineWidth=4;g.strokeRect(8,8,1520,240);g.textAlign='center';g.fillStyle='#daeff2';
      lines.forEach((line,i)=>{g.font=`600 ${i?34:64}px sans-serif`;g.fillText(line,768,lines.length===1?155:102+i*85,1480);});
      const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;const p=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicNodeMaterial({map,transparent:true,side:T.DoubleSide}));p.position.set(0,y,0);installation.add(p);
    };
    label(['CYBERTARCZA GÓRNICZEJ'],.21,.028,.027);

    this.button.className='cyber-launch';this.button.textContent='Cybertarcza · poznaj 3 zasady';this.button.hidden=true;
    this.dialog.className='cyber-dialog';this.dialog.setAttribute('aria-label','Cybertarcza Górniczej — prezentacja');
    const heading=document.createElement('h2');heading.textContent='CYBERTARCZA GÓRNICZEJ';
    const note=document.createElement('p');note.className='cyber-note';note.textContent='Ekspozycja edukacyjna. Kierunek technik cyberbezpieczeństwa jest rozważany — nie stanowi potwierdzonej oferty szkoły.';
    const title=document.createElement('h3'),text=document.createElement('p'),count=document.createElement('p');
    const next=document.createElement('button'),close=document.createElement('button');let index=0;
    const show=()=>{title.textContent=CYBER_LESSONS[index].title;text.textContent=CYBER_LESSONS[index].text;count.textContent=`${index+1} / ${CYBER_LESSONS.length}`;next.textContent=index===2?'Jeszcze raz':'Dalej';};
    next.addEventListener('click',()=>{index=(index+1)%3;show();},{signal:this.abort.signal});close.textContent='Wróć do gry';close.addEventListener('click',()=>this.dialog.close(),{signal:this.abort.signal});
    this.button.addEventListener('click',()=>{index=0;show();this.dialog.showModal();},{signal:this.abort.signal});
    this.dialog.append(heading,note,count,title,text,next,close);document.querySelector('#app')!.append(this.button,this.dialog);
    // Prevent modal key presses reaching the game's existing keyboard handlers.
    for(const event of ['keydown','keyup'])this.dialog.addEventListener(event,e=>e.stopPropagation(),{signal:this.abort.signal});
  }
  update(dt:number,center:{x:number;z:number},home:boolean){
    if(this.disposed)return;this.group.visible=home;
    if(!home){this.button.hidden=true;if(this.dialog.open)this.dialog.close();return;}
    this.elapsed+=Math.min(dt,.05);const near=cyberProximity(center.x,center.z);
    this.button.hidden=near<=0;this.hologram.update(this.elapsed,near);
  }
  setLighting(fraction:number){this.ground.setLighting(fraction);}
  get presenting(){return this.dialog.open;}
  dispose(){
    if(this.disposed)return;this.disposed=true;this.abort.abort();this.ground.map.dispose();this.button.remove();this.dialog.remove();
    const mats=new Set<T.Material>(),maps=new Set<T.Texture>();this.group.traverse(o=>{if(o instanceof T.Mesh||o instanceof T.LineSegments||o instanceof T.Points){o.geometry.dispose();for(const m of Array.isArray(o.material)?o.material:[o.material]){mats.add(m);for(const v of Object.values(m))if(v instanceof T.Texture)maps.add(v);}}});mats.forEach(m=>m.dispose());maps.forEach(m=>m.dispose());this.group.removeFromParent();
  }
}

