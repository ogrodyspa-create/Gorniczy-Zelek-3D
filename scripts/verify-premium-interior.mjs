import assert from 'node:assert/strict';
import {test} from 'node:test';
import * as T from 'three/webgpu';
import {CAREER_ROWS} from '../src/worlds/main/mining/decor.ts';
import {makeOreSpecimen,MINERAL_NAMES} from '../src/worlds/main/mining/minerals.ts';

test('approved career copy keeps combined transport tile and no retired classes',()=>{
  assert.deepEqual(CAREER_ROWS[1],[['ELEKTRYK','GÓRNIK'],['ŚLUSARZ','OPERATOR CNC'],['KLASA WIELOZAWODOWA'],['MOTORYZACJA + KOLEJE DOLNOŚLĄSKIE']]);
  assert.equal(CAREER_ROWS[0].flat().length,7);
});
test('all mineral variants are finite, fit existing shelves and remain lightweight',()=>{
  let triangles=0;
  for(let kind=0;kind<3;kind++)for(let v=0;v<4;v++){
    const specimen=makeOreSpecimen(kind,v);assert.equal(specimen.name,MINERAL_NAMES[kind]);
    const p=specimen.geometry.attributes.position;assert.ok([...p.array].every(Number.isFinite));
    const bounds=new T.Box3().setFromObject(specimen),size=bounds.getSize(new T.Vector3());
    assert.ok(size.x<.04&&size.z<.04&&size.y<.03);assert.ok(bounds.min.y>=-.001);
    triangles+=p.count/3;specimen.geometry.dispose();specimen.material.dispose();
  }
  assert.ok(triangles<12000);console.log({mineralTriangles:triangles});
});
import {careerTextMetrics,careerLines} from '../src/worlds/main/mining/career-exhibition.ts';
test('career lettering uses equal world scale in both axes across tile shapes',()=>{
  for(const [w,h] of [[.35,.025],[.36,.012],[.276,.028],[.081,.031],[.129,.031],[.267,.0205]]){
    const m=careerTextMetrics(w,h);
    assert.ok(Math.abs(w/m.width-m.planeHeight/m.height)<1e-12);
  }
  assert.deepEqual(careerLines('MOTORYZACJA + KOLEJE DOLNOŚLĄSKIE'),['MOTORYZACJA +','KOLEJE DOLNOŚLĄSKIE']);
});
