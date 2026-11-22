import * as T from 'three/webgpu';
import {positionWorld,texture,uniform} from 'three/tsl';
import type {CausticReceivers} from '../../../graphics/optics/caustic-receivers.ts';
import type {FacilityShadows} from '../../../facilities/shadows.ts';

/** Hole follows the existing room footprint; no physics or height change. */
export function makeExteriorGround(caustics:CausticReceivers,shadows:FacilityShadows,windowFraction:number){
  const map=new T.TextureLoader().load(`${import.meta.env.BASE_URL}models/exterior-earth.png`);
  map.colorSpace=T.SRGBColorSpace;map.wrapS=map.wrapT=T.RepeatWrapping;map.anisotropy=8;
  const uv=positionWorld.xz.div(.42);
  const albedo=texture(map,uv).rgb.mul(.72);
  const material=new T.MeshPhysicalNodeMaterial({roughness:.94,metalness:0,clearcoat:0,depthWrite:false,fog:false});
  const mesh=new T.Mesh(makeExteriorGroundGeometry(),material);mesh.name='exterior-ground-no-collision';mesh.rotation.x=-Math.PI/2;mesh.position.y=-.00004;mesh.renderOrder=-.5;
  const fraction=uniform(windowFraction);caustics.registerGround(mesh,albedo,shadows,fraction);
  return {mesh,map,setLighting:(value:number)=>{fraction.value=value;}};
}

export function makeExteriorGroundGeometry(){
  const shape=new T.Shape();shape.moveTo(-100,-100);shape.lineTo(100,-100);shape.lineTo(100,100);shape.lineTo(-100,100);shape.closePath();
  const hole=new T.Path();hole.moveTo(-.47,-.515);hole.lineTo(-.47,.365);hole.lineTo(.47,.365);hole.lineTo(.47,-.515);hole.closePath();shape.holes.push(hole);
  return new T.ShapeGeometry(shape);
}

