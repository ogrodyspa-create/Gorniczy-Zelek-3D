import * as T from 'three/webgpu';
import {uv,smoothstep} from 'three/tsl';

/** Full azimuth backdrop. A visual horizon only, never a collider. */
export function makeCopperBeltPanorama(){
  const group=new T.Group();group.name='copper-belt-panorama';
  const map=new T.TextureLoader().load(`${import.meta.env.BASE_URL}models/copper-belt-landscape.png`);
  map.colorSpace=T.SRGBColorSpace;map.wrapS=T.MirroredRepeatWrapping;map.repeat.set(4,.63);map.offset.y=.37;map.anisotropy=4;
  const material=new T.MeshBasicNodeMaterial({map,side:T.BackSide,fog:false,toneMapped:false,transparent:true,depthWrite:false});
  material.opacityNode=smoothstep(0,.06,uv().y);
  const ribbon=new T.Mesh(new T.CylinderGeometry(8,8,3.15,160,1,true),material);
  ribbon.position.y=1.575;ribbon.renderOrder=-10;ribbon.name='full-azimuth-landscape';group.add(ribbon);
  return group;
}


