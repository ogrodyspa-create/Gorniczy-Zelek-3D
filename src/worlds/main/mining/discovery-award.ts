// Enable only after the school approves the promotional campaign.
export const GIFT_CAMPAIGN={enabled:false,message:'Wybierasz GÓRNICZĄ? Zachowaj swoje wyróżnienie. Podczas rekrutacji pokaż je w naszej szkole i zgłoś się po specjalny upominek Odkrywcy GÓRNICZEJ!'};

/** Portrait PNG, rendered locally without external images, fonts or personal data. */
export function awardCanvas():HTMLCanvasElement{
 const c=document.createElement('canvas');c.width=1080;c.height=1440;
 const ctx=c.getContext('2d');if(!ctx)throw Error('Przeglądarka nie obsługuje zapisu obrazu.');
 const bg=ctx.createLinearGradient(0,0,1080,1440);bg.addColorStop(0,'#283b44');bg.addColorStop(1,'#0d171e');ctx.fillStyle=bg;ctx.fillRect(0,0,1080,1440);
 const copper=ctx.createLinearGradient(120,200,960,1100);copper.addColorStop(0,'#ae6943');copper.addColorStop(.35,'#f3cfaa');copper.addColorStop(.6,'#bd7d52');copper.addColorStop(.8,'#f1c9a4');copper.addColorStop(1,'#b87449');
 ctx.strokeStyle=copper;ctx.lineWidth=3;ctx.strokeRect(44,44,992,1352);ctx.textAlign='center';
 const text=(value:string,y:number,size:number,color='#f3eee4',bold=false)=>{ctx.fillStyle=color;ctx.font=`${bold?700:400} ${size}px Arial, sans-serif`;ctx.fillText(value,540,y);};
 text('ZESPÓŁ SZKÓŁ NR 1 W LUBINIE',138,27,'#dcb18b');
 ctx.beginPath();ctx.arc(540,430,174,0,Math.PI*2);ctx.fillStyle=copper;ctx.fill();ctx.strokeStyle='#f3d8b9';ctx.lineWidth=3;ctx.stroke();
 ctx.beginPath();ctx.arc(540,430,151,0,Math.PI*2);ctx.strokeStyle='#824c32';ctx.lineWidth=2;ctx.stroke();
 text('✦',475,150,'#75442e');text('OSIĄGNĄŁEŚ SUKCES!',708,39,'#e7bc95',true);
 text('ODKRYWCA',810,70,'#fff0df',true);text('GÓRNICZEJ',894,70,'#fff0df',true);
 text('13/13 ODKRYĆ — QUIZ UKOŃCZONY',990,30,'#e6bc95',true);
 text('Poznałeś całą GÓRNICZĄ',1100,31);text('i ukończyłeś finałowe wyzwanie!',1145,31);
 text('Gratulujemy! Jesteś ODKRYWCĄ GÓRNICZEJ!',1230,27);
 text('Wyróżnienie edukacyjne • Górniczy Żelek 3D',1335,22,'#a8b9bd');
 return c;
}
export async function downloadAward(){
 const canvas=awardCanvas();
 const blob=await new Promise<Blob>((resolve,reject)=>canvas.toBlob(b=>b?resolve(b):reject(Error('Nie udało się utworzyć PNG.')),'image/png'));
 const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='Odkrywca-Gorniczej.png';document.body.append(a);a.click();a.remove();
 // Leave enough time for browsers to consume the download before releasing memory.
 setTimeout(()=>URL.revokeObjectURL(url),60000);
}
