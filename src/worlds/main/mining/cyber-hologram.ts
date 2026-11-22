import * as T from 'three/webgpu';

export class CyberHologram {
  readonly group=new T.Group();
  private readonly particles:T.Points;
  private readonly arcs=new T.Group();
  private readonly blue=new T.MeshBasicNodeMaterial({color:'#28bbec',transparent:true,opacity:.45,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide,fog:false});
  private readonly face=new T.MeshBasicNodeMaterial({color:'#147ea5',transparent:true,opacity:.12,depthWrite:false,side:T.DoubleSide,fog:false});
  private readonly network=new T.LineBasicNodeMaterial({color:'#75e5ff',transparent:true,opacity:.48,blending:T.AdditiveBlending,depthWrite:false,fog:false});
  constructor(){
    const outline=[[-.075,.08],[0,.103],[.075,.08],[.069,-.015],[.043,-.064],[0,-.096],[-.043,-.064],[-.069,-.015],[-.075,.08]];
    const shape=new T.Shape(outline.map(([x,y])=>new T.Vector2(x,y)));
    const face=new T.Mesh(new T.ExtrudeGeometry(shape,{depth:.012,bevelEnabled:true,bevelSize:.002,bevelThickness:.002,bevelSegments:2,steps:1}),this.face);face.position.z=-.006;this.group.add(face);
    for(const z of [-.009,.009]){
      const curve=new T.CatmullRomCurve3(outline.slice(0,-1).map(([x,y])=>new T.Vector3(x,y,z)),true,'centripetal');
      this.group.add(new T.Mesh(new T.TubeGeometry(curve,80,.0009,4,true),this.blue));
    }
    const lines:T.Vector3[]=[];const seg=(a:number[],b:number[])=>lines.push(new T.Vector3(...a as [number,number,number]),new T.Vector3(...b as [number,number,number]));
    // Small lock at front, circuits separated in depth, not a flat rectangular grid.
    const lock=[[-.018,-.014,.015],[.018,-.014,.015],[.018,.021,.015],[-.018,.021,.015],[-.018,-.014,.015]];
    lock.slice(1).forEach((p,i)=>seg(lock[i],p));
    const shackle=[[-.012,.021,.015],[-.012,.039,.015],[0,.047,.015],[.012,.039,.015],[.012,.021,.015]];shackle.slice(1).forEach((p,i)=>seg(shackle[i],p));
    seg([0,-.006,.015],[0,.008,.015]);
    const dots:number[]=[];
    for(let i=0;i<20;i++){
      const a=i*Math.PI*2/20,r=.043+(i%3)*.009,z=(i%2?1:-1)*.016;
      const x=Math.cos(a)*r,y=Math.sin(a)*r;
      seg([Math.sign(x)*.023,y*.4,z],[x*.8,y*.4,z]);seg([x*.8,y*.4,z],[x,y,z]);dots.push(x,y,z);
    }
    this.group.add(new T.LineSegments(new T.BufferGeometry().setFromPoints(lines),this.network));
    this.particles=new T.Points(new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(dots,3)),new T.PointsNodeMaterial({color:'#9deaff',size:.0025,sizeAttenuation:true,transparent:true,opacity:.85,depthWrite:false,blending:T.AdditiveBlending}));this.group.add(this.particles);
    const copper=new T.MeshBasicNodeMaterial({color:'#d79a63',transparent:true,opacity:.8,depthWrite:false,fog:false});
    for(let i=0;i<3;i++){
      const ring=new T.Mesh(new T.TorusGeometry(.104+i*.006,.0007,4,64,Math.PI*1.15),i===1?copper:this.blue);ring.rotation.set(.3+i*.4,i*.5,i*2);this.arcs.add(ring);
    }
    this.group.add(this.arcs);
  }
  update(time:number,near:number){
    this.group.position.y=.142+Math.sin(time*.8)*.003;this.group.rotation.y=Math.sin(time*.4)*.16;
    this.arcs.rotation.y=time*.16;this.arcs.rotation.z=Math.sin(time*.3)*.1;
    this.particles.rotation.z=time*.08;this.network.opacity=.36+near*.4+Math.sin(time*2)*.06;
    this.blue.opacity=.35+near*.32;this.face.opacity=.10+near*.08;
  }
}
