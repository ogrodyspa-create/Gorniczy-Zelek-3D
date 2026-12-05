import {ICONS,SCHOOL_NAMES,youtubeVideo,schoolURL,qrDestination,type Career} from './career-content.ts';
import qrcode from '../../../vendor/qrcode.mjs';
import './career-card.css';

function link(label:string,url:string){const a=document.createElement('a');a.textContent=label;a.href=url;a.target='_blank';a.rel='noopener noreferrer';return a;}
export class CareerCard{
 readonly dialog=document.createElement('dialog');
 private readonly abort=new AbortController();private previous:HTMLElement|null=null;
 onChange:(opened:boolean)=>void=()=>{};
 decorate:((career:Career,container:HTMLElement)=>void)|undefined;
 constructor(){
  this.dialog.className='career-card';this.dialog.setAttribute('aria-labelledby','career-title');this.dialog.setAttribute('aria-describedby','career-description');document.body.append(this.dialog);
  this.dialog.addEventListener('cancel',e=>{e.preventDefault();this.close();},{signal:this.abort.signal});
  this.dialog.addEventListener('close',()=>{this.onChange(false);this.previous?.focus();},{signal:this.abort.signal});
  window.addEventListener('keydown',e=>{if(!this.opened)return;if(e.code==='Escape'){e.preventDefault();this.close();}e.stopImmediatePropagation();},{capture:true,signal:this.abort.signal});
  window.addEventListener('keyup',e=>{if(this.opened)e.stopImmediatePropagation();},{capture:true,signal:this.abort.signal});
 }
 get opened(){return this.dialog.open;}
 show(c:Career){
  this.previous=document.activeElement instanceof HTMLElement?document.activeElement:null;this.dialog.replaceChildren();this.dialog.dataset.careerId=c.id;
  const close=document.createElement('button');close.className='career-close';close.type='button';close.textContent='×';close.setAttribute('aria-label','Zamknij kartę');close.addEventListener('click',()=>this.close());
  const eyebrow=document.createElement('p');eyebrow.className='career-eyebrow';eyebrow.textContent=c.kind==='klasa'?'GÓRNICZA / POZNAJ KLASĘ':'GÓRNICZA / POZNAJ ZAWÓD';
  const icon=document.createElementNS('http://www.w3.org/2000/svg','svg');icon.setAttribute('viewBox','0 0 40 40');icon.setAttribute('aria-hidden','true');icon.classList.add('career-icon');const path=document.createElementNS(icon.namespaceURI,'path');path.setAttribute('d',ICONS[c.icon]);icon.append(path);
  const school=document.createElement('p');school.className='career-school';school.textContent=SCHOOL_NAMES[c.school];
  const title=document.createElement('h2');title.id='career-title';title.textContent=c.title;
  const description=document.createElement('p');description.id='career-description';description.textContent=c.description;
  const learn=document.createElement('section');learn.className='career-learning';const heading=document.createElement('h3');heading.textContent='Czego się nauczysz';const text=document.createElement('p');text.textContent=c.learning;learn.append(heading,text);
  this.dialog.append(close,eyebrow,icon,school,title,description,learn);
  const actions=document.createElement('div');actions.className='career-actions';const url=youtubeVideo(c.youtube),site=schoolURL(c.website),qrURL=qrDestination(c);
  if(url){const a=link('Obejrzyj film ↗',url);a.className='career-film';actions.append(a);}
  if(site)actions.append(link('Więcej informacji — strona szkoły ↗',site));
  if(c.extraWebsite){const extra=schoolURL(c.extraWebsite);if(extra)actions.append(link('Materiały szkoły — Koleje Dolnośląskie ↗',extra));}
  this.dialog.append(actions);
  if(qrURL){
   const toggle=document.createElement('button');toggle.className='career-qr-toggle';toggle.type='button';toggle.textContent='POKAŻ KOD QR';toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-controls','career-qr');
   const figure=document.createElement('figure');figure.id='career-qr';figure.hidden=true;figure.className='career-qr';
   toggle.addEventListener('click',()=>{
    if(!figure.firstChild){const qr=qrcode(0,'M');qr.addData(qrURL);qr.make();const n=qr.getModuleCount(),scale=8,canvas=document.createElement('canvas');canvas.width=canvas.height=(n+8)*scale;canvas.dataset.url=qrURL;canvas.setAttribute('role','img');canvas.setAttribute('aria-label','Kod QR: '+qrURL);const ctx=canvas.getContext('2d')!;ctx.fillStyle='#fff';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.fillStyle='#000';for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(qr.isDark(y,x))ctx.fillRect((x+4)*scale,(y+4)*scale,scale,scale);
     const caption=document.createElement('figcaption');caption.textContent=url?'Zeskanuj, aby obejrzeć film':c.kind==='klasa'?'Zeskanuj, aby poznać klasę':'Zeskanuj, aby poznać zawód';figure.append(canvas,caption);
    }
    figure.hidden=!figure.hidden;toggle.setAttribute('aria-expanded',String(!figure.hidden));toggle.textContent=figure.hidden?'POKAŻ KOD QR':'UKRYJ KOD QR';
   });this.dialog.append(toggle,figure);
  }
  this.decorate?.(c,this.dialog);
  const foot=document.createElement('footer');foot.textContent='Poznaj możliwości. Aktualną ofertę, warunki przyjęcia i organizację praktyk potwierdź w szkole.';this.dialog.append(foot);
  this.onChange(true);this.dialog.showModal();this.dialog.scrollTop=0;close.focus();
 }
 close(){if(this.opened)this.dialog.close();}
 dispose(){this.close();this.abort.abort();this.dialog.remove();}
}
