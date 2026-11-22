import * as T from 'three/webgpu';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {DRONE_HOME,droneFlight} from './drone-flight.ts';

function textPanel(lines:string[],width:number,height:number){
  const canvas=document.createElement('canvas');canvas.width=1536;canvas.height=256;
  const ctx=canvas.getContext('2d')!;ctx.fillStyle='#142124';ctx.fillRect(0,0,1536,256);
  ctx.strokeStyle='#b67b50';ctx.lineWidth=6;ctx.strokeRect(4,4,1528,248);ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#fff2db';
  ctx.font=`500 ${lines.length===1?52:64}px sans-serif`;lines.forEach((s,i)=>ctx.fillText(s,768,256*(i+.5)/lines.length,1470));
  const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;
  return new T.Mesh(new T.PlaneGeometry(width,height),new T.MeshBasicNodeMaterial({map}));
}

/** Self-contained, explicitly started demonstration. No flight/character physics. */
export class DroneExhibit {
  readonly group=new T.Group();
  readonly carrier=new T.Group();
  private readonly panel=document.createElement('div');
  private readonly button=document.createElement('button');
  private readonly status=document.createElement('span');
  private readonly abort=new AbortController();
  private readonly mixer:T.AnimationMixer;
  private readonly root:T.Group;
  private elapsed=0;
  private flying=false;
  private disposed=false;
  private wasHome=true;
  static async create(parent:T.Object3D){
    const model=await new GLTFLoader().loadAsync(`${import.meta.env.BASE_URL}models/dron-demo.glb`);
    try{return new DroneExhibit(parent,model.scene,model.animations);}catch(error){
      model.scene.traverse(o=>{if(o instanceof T.Mesh)o.geometry.dispose();});throw error;
    }
  }
  private constructor(parent:T.Object3D,root:T.Group,clips:T.AnimationClip[]){
    this.root=root;this.group.name='drone-exhibition';parent.add(this.group);
    const steel=new T.MeshStandardNodeMaterial({color:'#233033',metalness:.8,roughness:.32});
    const copper=new T.MeshStandardNodeMaterial({color:'#b97c50',metalness:.85,roughness:.32});
    const glow=new T.MeshBasicNodeMaterial({color:new T.Color(1.7,1.25,.75)});
    const box=(w:number,h:number,d:number,x:number,y:number,z:number,material:T.Material)=>{
      const m=new T.Mesh(new T.BoxGeometry(w,h,d),material);m.position.set(x,y,z);this.group.add(m);return m;
    };
    // Floating graphite cassette; original landing coordinates and swept envelope preserved.
    box(.105,.006,.142,.410,.158,-.240,steel);
    box(.002,.0015,.138,.3575,.160,-.240,copper);
    box(.074,.001,.125,.410,.162,-.240,steel);
    box(.003,.088,.142,.463,.201,-.240,steel);
    box(.001,.074,.124,.461,.201,-.240,new T.MeshStandardNodeMaterial({color:'#152225',metalness:.45,roughness:.6}));
    for(const z of [-.307,-.173])box(.0015,.078,.0015,.459,.201,z,glow);
    box(.0015,.0015,.134,.459,.240,-.240,glow);
    box(.009,.003,.146,.460,.244,-.240,copper);
    box(.090,.002,.132,.410,.155,-.240,copper);
    box(.065,.001,.105,.410,.154,-.240,glow);
    const plaque=textPanel(['Model 3D „dron” — horizon man | CC BY 4.0'],.140,.016);
    plaque.position.set(.356,.145,-.240);plaque.rotation.y=-Math.PI/2;this.group.add(plaque);
    const clip=clips.find(c=>c.name==='hover');if(!clip)throw Error('Model drona nie zawiera hover');
    // Hover bakes a large height offset and root drift. Preserve articulated
    // motion but let the exhibition's closed path own global translation/heading.
    const localTracks=clip.tracks.filter(t=>!t.name.startsWith('Center3_3.')&&!t.name.startsWith('Center.3_3.')&&!t.name.startsWith('Root2_2.'));
    this.mixer=new T.AnimationMixer(root);this.mixer.clipAction(new T.AnimationClip('hover-local',clip.duration,localTracks)).play();this.mixer.update(0);
    root.updateMatrixWorld(true);root.traverse(o=>{if(o instanceof T.SkinnedMesh)o.skeleton.update();});
    const bounds=new T.Box3().setFromObject(root,true),size=bounds.getSize(new T.Vector3()),center=bounds.getCenter(new T.Vector3());
    const scale=.09/Math.max(size.x,size.z);const normalizer=new T.Group();normalizer.scale.setScalar(scale);
    root.position.add(new T.Vector3(-center.x,-bounds.min.y,-center.z));normalizer.add(root);normalizer.rotation.y=Math.PI/2;
    this.carrier.add(normalizer);this.group.add(this.carrier);this.carrier.position.set(DRONE_HOME.x,DRONE_HOME.y,DRONE_HOME.z);
    this.panel.className='drone-controls';this.button.type='button';this.button.textContent='Uruchom drona';
    this.status.setAttribute('role','status');this.status.textContent='Dron na półce';
    const credits=document.createElement('details'),summary=document.createElement('summary');credits.className='drone-credits';summary.textContent='Autorzy i licencje';credits.append(summary);
    const attribution=document.createElement('p');attribution.append('Model 3D „dron” — horizon man. ');
    for(const [title,url] of [['Oryginalny model','https://sketchfab.com/3d-models/dron-d2d0be8972a1445da054363e0dd8f58d'],['CC BY 4.0','https://creativecommons.org/licenses/by/4.0/']]){
      const a=document.createElement('a');a.textContent=title;a.href=url;a.target='_blank';a.rel='noopener noreferrer';attribution.append(a,' · ');
    }
    attribution.append('Zmiany: konwersja materiałów PBR, współdzielenie materiału, pozostawienie hover, pakowanie danych, dopasowanie skali; sterowany tor lotu zastępuje globalny ruch animacji. Autor modelu nie patronuje projektowi.');credits.append(attribution);
    this.panel.append(this.button,this.status,credits);document.querySelector('#app')!.append(this.panel);
    this.button.addEventListener('click',()=>{if(this.flying||this.disposed)return;this.elapsed=0;this.flying=true;this.button.disabled=true;this.button.textContent='Powrót na półkę';},{signal:this.abort.signal});
  }
  update(dt:number,home:boolean){
    if(this.disposed)return;this.panel.hidden=!home;
    if(!home){if(this.wasHome)this.reset();this.wasHome=false;return;}this.wasHome=true;
    if(!this.flying)return;
    this.elapsed+=Math.max(0,Math.min(.05,dt));const f=droneFlight(this.elapsed);
    this.mixer.update(Math.max(0,Math.min(.05,dt))*f.rotor);
    this.carrier.position.set(f.x,f.y,f.z);this.status.textContent=f.phase;
    if(f.done){this.flying=false;this.button.disabled=false;this.button.textContent='Uruchom drona';this.status.textContent='Dron na półce — pokaz zakończony';}
  }
  reset(){this.flying=false;this.elapsed=0;this.mixer.setTime(0);this.carrier.position.set(DRONE_HOME.x,DRONE_HOME.y,DRONE_HOME.z);this.status.textContent='Dron na półce';this.button.disabled=false;this.button.textContent='Uruchom drona';}
  dispose(){
    if(this.disposed)return;this.disposed=true;this.abort.abort();this.panel.remove();this.mixer.stopAllAction();this.mixer.uncacheRoot(this.root);
    const geometries=new Set<T.BufferGeometry>(),materials=new Set<T.Material>(),textures=new Set<T.Texture>(),skeletons=new Set<T.Skeleton>();
    this.group.traverse(o=>{if(o instanceof T.Mesh){geometries.add(o.geometry);for(const m of Array.isArray(o.material)?o.material:[o.material]){materials.add(m);for(const v of Object.values(m))if(v instanceof T.Texture)textures.add(v);}if(o instanceof T.SkinnedMesh)skeletons.add(o.skeleton);}});
    geometries.forEach(g=>g.dispose());materials.forEach(m=>m.dispose());textures.forEach(t=>t.dispose());skeletons.forEach(s=>s.dispose());this.group.removeFromParent();
  }
}



