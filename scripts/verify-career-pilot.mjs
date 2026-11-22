import assert from 'node:assert/strict';
import {URL} from 'node:url';
import {Buffer} from 'node:buffer';
const {Event,EventTarget}=globalThis;
import {test} from 'node:test';
import {CAREERS,youtubeVideo,careerDistance,schoolURL,qrDestination,ICONS} from '../src/worlds/main/mining/career-content.ts';
import qrcode from '../src/vendor/qrcode.mjs';
test('all 13 unique cards have school links, distinct school identities and two classes',()=>{
 assert.equal(CAREERS.length,13);assert.equal(new Set(CAREERS.map(c=>c.id)).size,13);
 assert.equal(CAREERS.filter(c=>c.school==='technikum').length,7);assert.equal(CAREERS.filter(c=>c.kind==='klasa').length,2);
 for(const c of CAREERS){assert.ok(schoolURL(c.website));assert.ok(ICONS[c.icon]);assert.ok(c.learning.length>30);assert.equal(qrDestination(c),youtubeVideo(c.youtube)??c.website);}
 for(const tile of ['ELEKTRYK','GÓRNIK']){const pair=CAREERS.filter(c=>c.tile===tile);assert.equal(pair.length,2);assert.notEqual(pair[0].website,pair[1].website);assert.notEqual(pair[0].description,pair[1].description);}
 assert.equal(schoolURL('https://www.zs1.lubin.pl.evil.test/'),null);
});

test('YouTube allowlist rejects executable, spoofed and non-video URLs',()=>{
 for(const url of ['javascript:alert(1)','https://youtube.com.evil.test/watch?v=abcdefghijk','https://youtube.com@evil.test/watch?v=abcdefghijk','http://youtu.be/abcdefghijk','https://youtube.com/playlist?list=abcdefghijk','https://youtube.com/watch?v=bad'])assert.equal(youtubeVideo(url),null);
 // Syntactic IDs used only in tests, never assigned to a career.
 for(const url of ['https://youtu.be/abcdefghijk','https://www.youtube.com/watch?v=abcdefghijk&t=12','https://youtube.com/shorts/abcdefghijk'])assert.equal(youtubeVideo(url),'https://www.youtube.com/watch?v=abcdefghijk');
});
test('proximity uses floor distance, excludes the wall exterior and remote positions',()=>{
 assert.equal(careerDistance(.45,0,.44,0),.010000000000000009);
 assert.equal(careerDistance(.48,0,.44,0),Infinity);
 assert.equal(careerDistance(0,0,.44,0),Infinity);
 assert.ok(careerDistance(.35,.02,.44,0)<.1);
});
test('local QR encoder produces bounded matrix and standard finder patterns',()=>{
 const qr=qrcode(0,'M');qr.addData('https://www.youtube.com/watch?v=abcdefghijk');qr.make();
 const n=qr.getModuleCount();assert.ok(n>=21&&n<80);
 for(const [x,y] of [[0,0],[n-7,0],[0,n-7]])for(let r=0;r<7;r++)for(let c=0;c<7;c++)assert.equal(qr.isDark(y+r,x+c),r===0||r===6||c===0||c===6||(r>=2&&r<=4&&c>=2&&c<=4));
});
import {Facilities} from '../src/facilities/manager.ts';
test('E arbitrates with existing facilities and disabled worlds cannot interact',()=>{
 const savedDoc=globalThis.document,savedWindow=globalThis.window;let keydown;const nodes=[];
 const element=()=>{const e={hidden:false,textContent:'',className:'',type:'',setAttribute(){},append(){},addEventListener(){},remove(){}};nodes.push(e);return e;};
 globalThis.document={createElement:element,querySelector:()=>element()};globalThis.window={addEventListener:(type,cb)=>{if(type==='keydown')keydown=cb;}};
 try{
  const manager=new Facilities();const calls=[];
  const fixture=(id,d)=>({id,label:id,active:false,interactionDistance:d,interact(){calls.push(id);return true;},step(){},update(){},reset(){},dispose(){}});
  const bed=fixture('bed',.03),career=fixture('career',.08);career.promptText='Naciśnij E, aby poznać kierunek';manager.add(bed);manager.add(career);
  const e={code:'KeyE',repeat:false,target:null,preventDefault(){}};
  keydown(e);assert.deepEqual(calls,['bed']);bed.interactionDistance=.12;keydown(e);assert.deepEqual(calls,['bed','career']);assert.ok(nodes.some(n=>n.textContent===career.promptText));
  bed.active=true;keydown(e);assert.equal(calls.at(-1),'bed');manager.enabled=false;const count=calls.length;keydown(e);assert.equal(calls.length,count);manager.dispose();
 }finally{globalThis.document=savedDoc;globalThis.window=savedWindow;}
});
import * as T from 'three/webgpu';
import ts from 'typescript';
import fs from 'node:fs/promises';
import {careerExhibition} from '../src/worlds/main/mining/career-exhibition.ts';
import {careerTargets} from '../src/worlds/main/mining/career-targets.ts';
class Element extends EventTarget{
 children=[];attributes={};dataset={};open=false;hidden=false;textContent='';width=0;height=0;classList={add(){}};context={fillStyle:'',fillRect(){},measureText:t=>({width:t.length*10}),fillText(){}};
 append(...nodes){this.children.push(...nodes);}replaceChildren(...nodes){this.children=nodes;}setAttribute(k,v){this.attributes[k]=v;}get firstChild(){return this.children[0];}getContext(){return this.context;}focus(){}remove(){}showModal(){this.open=true;}close(){this.open=false;this.dispatchEvent(new Event('close'));}
}
const walk=e=>[e,...e.children.flatMap(walk)];
test('every existing tile maps once to the correct school without changing geometry',()=>{
 const doc=globalThis.document;globalThis.document={createElement:()=>new Element()};
 try{const rows=[[['INFORMATYK','MECHATRONIK','ROBOTYK'],['MECHANIK','ELEKTRYK'],['SPAWALNIK','GÓRNIK']],[['ELEKTRYK','GÓRNIK'],['ŚLUSARZ','OPERATOR CNC'],['KLASA WIELOZAWODOWA'],['MOTORYZACJA + KOLEJE DOLNOŚLĄSKIE']]];
 const wall=careerExhibition(rows),before=wall.children.map(m=>m.position.toArray());const targets=careerTargets(wall);
 assert.equal(targets.length,13);assert.equal(new Set(targets.map(t=>t.mesh)).size,13);assert.deepEqual(wall.children.map(m=>m.position.toArray()),before);
 for(const t of targets){assert.equal(t.mesh.name,t.career.tile);assert.ok(t.point instanceof T.Vector3);assert.equal(t.mesh.position.x<0,t.career.school==='technikum');}
 }finally{globalThis.document=doc;}
});
test('all 13 real card components open, link safely, lazily draw correct QR and close',async()=>{
 const doc=globalThis.document,win=globalThis.window,html=globalThis.HTMLElement;
 globalThis.document={createElement:()=>new Element(),createElementNS:()=>new Element(),body:new Element(),activeElement:null};globalThis.window=new EventTarget();globalThis.HTMLElement=Element;
 try{
 let source=await fs.readFile(new URL('../src/worlds/main/mining/career-card.ts',import.meta.url),'utf8');source=source.replace("import './career-card.css';",'').replace("'./career-content.ts'",JSON.stringify(new URL('../src/worlds/main/mining/career-content.ts',import.meta.url).href)).replace("'../../../vendor/qrcode.mjs'",JSON.stringify(new URL('../src/vendor/qrcode.mjs',import.meta.url).href));
 const js=ts.transpileModule(source,{compilerOptions:{module:ts.ModuleKind.ESNext,target:ts.ScriptTarget.ES2022}}).outputText;
 const {CareerCard}=await import('data:text/javascript;base64,'+Buffer.from(js).toString('base64'));const card=new CareerCard();const changes=[];card.onChange=v=>changes.push(v);
 for(const c of CAREERS){card.show(c);assert.equal(card.opened,true);assert.equal(card.dialog.dataset.careerId,c.id);let nodes=walk(card.dialog);assert.ok(nodes.some(n=>n.textContent===c.title));assert.ok(nodes.some(n=>n.textContent===c.learning));
 const links=nodes.filter(n=>n.href);assert.ok(links.some(n=>n.href===c.website));for(const a of links){assert.equal(a.target,'_blank');assert.equal(a.rel,'noopener noreferrer');}
 assert.equal(links.some(n=>n.textContent.startsWith('Obejrzyj film')),!!c.youtube);
 const button=nodes.find(n=>n.textContent==='POKAŻ KOD QR');assert.ok(button);assert.equal(nodes.some(n=>n.dataset.url),false);button.dispatchEvent(new Event('click'));nodes=walk(card.dialog);const canvas=nodes.find(n=>n.dataset.url);assert.equal(canvas.dataset.url,qrDestination(c));assert.ok(canvas.width>=232);assert.equal(button.attributes['aria-expanded'],'true');button.dispatchEvent(new Event('click'));assert.equal(button.attributes['aria-expanded'],'false');card.close();assert.equal(card.opened,false);
 }
 assert.equal(changes.filter(Boolean).length,13);assert.equal(changes.filter(v=>!v).length,13);card.dispose();
 }finally{globalThis.document=doc;globalThis.window=win;globalThis.HTMLElement=html;}
});
