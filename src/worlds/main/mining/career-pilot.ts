import * as T from 'three/webgpu';
import type {Facility,Facilities} from '../../../facilities/manager.ts';
import type {SoftBody} from '../../../physics/soft-body.js';
import {careerDistance,type Career} from './career-content.ts';
import {careerTargets,type CareerTarget} from './career-targets.ts';
import {CareerCard} from './career-card.ts';
import {DiscoveryMission} from './discovery-mission.ts';

export class CareerPilot implements Facility{
  readonly id='career-pilot';readonly label='Kierunki Górniczej';readonly active=false;
  get promptText(){return this.nearest?.target.career.kind==='klasa'?'Naciśnij E, aby poznać klasę':'Naciśnij E, aby poznać zawód';}
  get mobileAction(){return this.nearest?.target.career.tile??'Poznaj zawód';}
  readonly card=new CareerCard();
  readonly mission=new DiscoveryMission();
  onChange:(opened:boolean)=>void=()=>{};
  get opened(){return this.card.opened||this.mission.opened;}
  private readonly abort=new AbortController();
  private readonly targets:CareerTarget[];
  private hovered:CareerTarget|undefined;
  private readonly body:SoftBody;
  private readonly available:()=>boolean;
  private pending:{id:number;x:number;y:number;career:Career}|null=null;
  constructor(decor:T.Group,body:SoftBody,camera:T.Camera,canvas:HTMLCanvasElement,facilities:Facilities,baby:T.Mesh,available:()=>boolean){
    this.body=body;this.available=available;
    this.card.onChange=()=>this.onChange(this.opened);this.mission.onChange=()=>this.onChange(this.opened);
    this.card.decorate=(c,container)=>this.mission.attach(c,container,()=>this.card.close());
    this.mission.onReview=c=>this.card.show(c);
    const wall=decor.getObjectByName('career-showroom');if(!wall)throw Error('Brak ściany zawodów');
    this.targets=careerTargets(wall);
    const ray=new T.Raycaster(),pointer=new T.Vector2(),signal=this.abort.signal;
    window.addEventListener('pointermove',e=>{
      this.hovered=undefined;if(e.target!==canvas||e.buttons||!available()||this.opened)return;
      const rect=canvas.getBoundingClientRect();pointer.set((e.clientX-rect.left)/rect.width*2-1,-(e.clientY-rect.top)/rect.height*2+1);camera.updateMatrixWorld();ray.setFromCamera(pointer,camera);
      const hit=ray.intersectObjects(this.targets.map(t=>t.mesh),false)[0];if(hit)this.hovered=this.targets.find(t=>t.mesh===hit.object);
    },{passive:true,signal});
    window.addEventListener('pointerdown',e=>{
      if(e.target!==canvas||e.button!==0||!available()||this.opened||facilities.active)return;
      const rect=canvas.getBoundingClientRect();pointer.set((e.clientX-rect.left)/rect.width*2-1,-(e.clientY-rect.top)/rect.height*2+1);camera.updateMatrixWorld();ray.setFromCamera(pointer,camera);
      const hit=ray.intersectObjects(this.targets.map(t=>t.mesh),false)[0];if(!hit)return;
      const target=this.targets.find(t=>t.mesh===hit.object)!;
      if(!Number.isFinite(careerDistance(body.center.x,body.center.z,target.point.x,target.point.z)))return;
      const blocker=ray.intersectObject(baby,false)[0];if(blocker&&blocker.distance<hit.distance)return;
      // Claim only a nearby tile press; other canvas drags keep their original behavior.
      e.preventDefault();e.stopImmediatePropagation();this.pending={id:e.pointerId,x:e.clientX,y:e.clientY,career:target.career};
    },{capture:true,signal});
    window.addEventListener('pointerup',e=>{const p=this.pending;if(!p||p.id!==e.pointerId)return;this.pending=null;e.preventDefault();e.stopImmediatePropagation();if(Math.hypot(e.clientX-p.x,e.clientY-p.y)<6&&available())this.card.show(p.career);},{capture:true,signal});
    window.addEventListener('pointercancel',()=>{this.pending=null;},{signal});
  }
  private get nearest(){
    if(!this.available()||this.opened)return undefined;
    if(this.hovered){const t=this.hovered,d=careerDistance(this.body.center.x,this.body.center.z,t.point.x,t.point.z);if(Number.isFinite(d))return {target:t,distance:d};}
    let best:typeof this.targets[number]|undefined,distance=Infinity;
    for(const t of this.targets){const d=careerDistance(this.body.center.x,this.body.center.z,t.point.x,t.point.z);if(d<distance){distance=d;best=t;}}
    return best?{target:best,distance}:undefined;
  }
  get interactionDistance(){return this.nearest?.distance??Infinity;}
  interact(){const n=this.nearest;if(!n)return false;this.card.show(n.target.career);return true;}
  step(){}
  update(){}
  reset(){this.pending=null;this.card.close();this.mission.close();}
  dispose(){this.abort.abort();this.card.dispose();this.mission.dispose();}
}

