import assert from 'node:assert/strict';
import {test} from 'node:test';
import {CYBER_POSITION,CYBER_RANGE,CYBER_LESSONS,cyberProximity} from '../src/worlds/main/mining/cyber-content.ts';

test('proximity stays bounded and only activates inside the local exhibition radius',()=>{
  const {x,z}=CYBER_POSITION;
  assert.equal(cyberProximity(x,z),1);
  assert.equal(cyberProximity(0,0),0);
  assert.equal(cyberProximity(x+CYBER_RANGE+.001,z),0);
  assert.ok(Math.abs(cyberProximity(x+CYBER_RANGE/2,z)-.5)<1e-12);
  for(let a=0;a<Math.PI*2;a+=.1)for(let r=0;r<2;r+=.03){const p=cyberProximity(x+Math.cos(a)*r,z+Math.sin(a)*r);assert.ok(p>=0&&p<=1);}
});
test('installation and approach radius stay outside the room and portal approach',()=>{
  assert.ok(CYBER_POSITION.x-CYBER_RANGE>.47);
  assert.ok(CYBER_POSITION.z-.145>.52);
  assert.equal(CYBER_LESSONS.length,3);
  assert.ok(CYBER_LESSONS.every(c=>c.title&&c.text&&!/https?:/.test(c.text)));
});
