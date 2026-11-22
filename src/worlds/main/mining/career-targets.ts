import * as T from 'three/webgpu';
import {CAREERS,type Career} from './career-content.ts';
export type CareerTarget={career:Career;mesh:T.Object3D;point:T.Vector3};
/** Existing text planes: school column + title disambiguate repeated names without changing the wall. */
export function careerTargets(wall:T.Object3D):CareerTarget[]{
 wall.updateWorldMatrix(true,true);
 return CAREERS.map(career=>{const mesh=wall.children.find(m=>m.name===career.tile&&(career.school==='technikum'?m.position.x<0:m.position.x>0));if(!mesh)throw Error(`Brak kafelka ${career.id}`);return {career,mesh,point:mesh.getWorldPosition(new T.Vector3())};});
}
