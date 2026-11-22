/** Exhibition motion only: never writes the jelly's state or collision world. */
export const DRONE_HOME={x:.410,y:.163,z:-.240};
export const DRONE_DURATION=18;
export function droneFlight(t:number){
  t=Math.max(0,Math.min(DRONE_DURATION,t));
  const smooth=(v:number)=>{v=Math.max(0,Math.min(1,v));return v*v*v*(v*(v*6-15)+10);};
  const lift=smooth((t-2)/3)*(1-smooth((t-13)/3));
  const tour=smooth((t-6)/6),angle=tour*Math.PI*2;
  // Closed, smooth excursion on the right, clear of swing, portal and bed.
  const x=DRONE_HOME.x-.105*(1-Math.cos(angle));
  const z=DRONE_HOME.z+(tour>0&&tour<1?.045*Math.sin(angle):0);
  const y=DRONE_HOME.y+.075*lift;
  const rotor=smooth(t/2)*(1-smooth((t-16)/2));
  const phase=t<2?'Rozruch wirników':t<5?'Start pionowy':t<6?'Zawis':t<12?'Przelot':t<13?'Powrót nad półkę':t<16?'Lądowanie':t<18?'Zatrzymywanie wirników':'Na półce';
  return {x,y,z,rotor,phase,done:t>=DRONE_DURATION};
}


