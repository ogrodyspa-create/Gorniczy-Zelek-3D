import assert from 'node:assert/strict';
import {test} from 'node:test';
import * as T from 'three/webgpu';
import {makeExteriorGroundGeometry} from '../src/worlds/main/mining/exterior-ground.ts';

test('exterior surface leaves every interior sample uncovered and covers all four approaches',()=>{
  const geometry=makeExteriorGroundGeometry();
  const mesh=new T.Mesh(geometry,new T.MeshBasicMaterial({side:T.DoubleSide}));mesh.rotation.x=-Math.PI/2;mesh.updateMatrixWorld();
  const ray=new T.Raycaster();
  const hit=(x,z)=>{ray.set(new T.Vector3(x,1,z),new T.Vector3(0,-1,0));return ray.intersectObject(mesh).length>0;};
  for(let x=-.46;x<.47;x+=.05)for(let z=-.35;z<.51;z+=.05)assert.equal(hit(x,z),false,`${x},${z} stays wood`);
  for(const [x,z] of [[0,.53],[0,-.38],[-.49,0],[.49,0],[.9,.8],[3,3],[-3,-3]])assert.equal(hit(x,z),true);
  geometry.dispose();mesh.material.dispose();
});
