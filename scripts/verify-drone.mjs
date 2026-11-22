import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {test} from 'node:test';
import {URL} from 'node:url';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import * as T from 'three';
import {droneFlight,DRONE_HOME} from '../src/worlds/main/mining/drone-flight.ts';

test('flight returns exactly home and spins down; takeoff and landing are vertical',()=>{
  for(const t of [0,18,24]){const f=droneFlight(t);assert.equal(f.x,DRONE_HOME.x);assert.equal(f.y,DRONE_HOME.y);assert.equal(f.z,DRONE_HOME.z);assert.equal(f.rotor,0);}
  for(const t of [2,3,4,5,13,14,15,16]){const f=droneFlight(t);assert.ok(Math.abs(f.x-DRONE_HOME.x)<1e-12);assert.ok(Math.abs(f.z-DRONE_HOME.z)<1e-12);}
});
test('conservative swept envelope stays inside room and outside swing/portal/bed',()=>{
  for(let t=0;t<=18;t+=.01){const f=droneFlight(t);assert.ok(f.x-.045>.15);assert.ok(f.x+.045<.466);assert.ok(f.z-.05>-.34);assert.ok(f.z+.05<.066);assert.ok(f.y>=.163&&f.y+.03<.31);}
});
test('real converted GLB rig and hover parse, fit shelf and keep finite animated bounds',async()=>{
  const b=readFileSync(new URL('../public/models/dron-demo.glb',import.meta.url));
  const j=JSON.parse(b.subarray(20,20+b.readUInt32LE(12)).toString());
  assert.equal(j.materials.length,1);assert.equal(j.extensionsRequired,undefined);assert.equal(j.asset.extras.author,'horizon man (https://sketchfab.com/mazurilla260)');
  assert.equal(j.images.length,4);assert.ok(j.images.every(i=>i.bufferView!==undefined&&!i.uri));
  const loader=new GLTFLoader();loader.register(()=>({name:'test-texture-placeholder',loadTexture:()=>Promise.resolve(new T.DataTexture())}));
  const model=await loader.parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength),'');
  assert.equal(model.animations.length,1);const clip=model.animations[0];assert.equal(clip.name,'hover');
  assert.equal(clip.tracks.filter(t=>/^prop_[1-4]_jnt.*quaternion$/.test(t.name)).length,4);
  const mx=new T.AnimationMixer(model.scene);mx.clipAction(new T.AnimationClip('local',clip.duration,clip.tracks.filter(t=>!t.name.startsWith('Center3_3.')))).play();
  const union=new T.Box3();for(let i=0;i<=30;i++){mx.setTime(i*clip.duration/30);model.scene.updateMatrixWorld(true);model.scene.traverse(o=>{if(o.isSkinnedMesh)o.skeleton.update();});union.union(new T.Box3().setFromObject(model.scene,true));}
  const scale=.09/2.819331262232785,size=union.getSize(new T.Vector3()).multiplyScalar(scale);
  assert.ok(size.z<.09&&size.x<.142&&size.y<.03,JSON.stringify(size));
  assert.ok(Number.isFinite(size.length()));mx.stopAllAction();mx.uncacheRoot(model.scene);
});

