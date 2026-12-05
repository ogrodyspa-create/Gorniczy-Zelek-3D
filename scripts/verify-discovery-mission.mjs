import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import {Buffer} from 'node:buffer';
import {URL} from 'node:url';
import ts from 'typescript';
import {DiscoveryState,DISCOVERY_KEY} from '../src/worlds/main/mining/discovery-state.ts';
import {CAREERS} from '../src/worlds/main/mining/career-content.ts';
import {QUESTIONS} from '../src/worlds/main/mining/discovery-questions.ts';
import {createQuiz,restoreQuiz} from '../src/worlds/main/mining/discovery-quiz.ts';
const {Event,EventTarget,structuredClone}=globalThis;
function store(){const data=new Map();return {data,getItem:k=>data.get(k)??null,setItem:(k,v)=>data.set(k,v),removeItem:k=>data.delete(k)};}
test('explicit discovery covers all 13, awards once, retains school identities and continues after three',()=>{
 const storage=store(),s=new DiscoveryState(storage);assert.equal(s.discover(CAREERS[0].id).added,false);s.start();let awards=0;
 for(const c of CAREERS){const before=s.ids.size;const r=s.discover(c.id);assert.equal(r.added,true);awards+=Number(r.award);assert.equal(s.ids.size,before+1);assert.equal(s.discover(c.id).added,false);}
 assert.equal(s.ids.size,13);assert.equal(s.progress,3);assert.equal(awards,1);assert.equal(s.discover('unknown').added,false);
 for(const id of ['tech-elektryk','branzowa-elektryk','tech-gornik','branzowa-gornik'])assert.ok(s.ids.has(id));
 const restored=new DiscoveryState(storage);assert.deepEqual([...restored.ids],[...s.ids]);assert.equal(restored.active,true);assert.deepEqual(Object.keys(JSON.parse(storage.getItem(DISCOVERY_KEY))),['version','active','ids','quiz']);
 restored.reset();assert.equal(storage.getItem(DISCOVERY_KEY),null);assert.equal(new DiscoveryState(storage).ids.size,0);
});
test('malformed storage, obsolete IDs and blocked storage do not break gameplay',()=>{
 const storage=store();storage.setItem(DISCOVERY_KEY,'broken');assert.equal(new DiscoveryState(storage).ids.size,0);
 storage.setItem(DISCOVERY_KEY,JSON.stringify({version:1,active:true,ids:[CAREERS[0].id,CAREERS[0].id,'unknown',null,12]}));assert.equal(new DiscoveryState(storage).ids.size,1);
 const blocked={getItem(){throw Error('blocked')},setItem(){throw Error('blocked')},removeItem(){throw Error('blocked')}};const s=new DiscoveryState(blocked);s.start();assert.equal(s.discover(CAREERS[0].id).added,true);assert.equal(s.persistent,false);s.reset();assert.equal(s.ids.size,0);
});
class Element extends EventTarget{
 children=[];attributes={};dataset={};open=false;hidden=false;disabled=false;textContent='';
 style={setProperty(){}};querySelector(){return null;}
 append(...n){this.children.push(...n)}replaceChildren(...n){this.children=n}setAttribute(k,v){this.attributes[k]=v}focus(){}remove(){}scrollIntoView(){}showModal(){this.open=true}close(){this.open=false;this.dispatchEvent(new Event('close'))}
}
const walk=e=>[e,...e.children.flatMap(walk)];
const click=(root,text)=>{const b=walk(root).find(n=>n.textContent===text);assert.ok(b,'Missing '+text);b.dispatchEvent(new Event('click'));return b;};
test('real mission UI: opt-in, 13 card actions, award at third only, Escape, continuation, restore and confirmed reset',async()=>{
 const doc=globalThis.document,win=globalThis.window,html=globalThis.HTMLElement,storage=store();globalThis.document={createElement:()=>new Element(),body:new Element(),activeElement:null};globalThis.window=new EventTarget();globalThis.window.localStorage=storage;globalThis.HTMLElement=Element;
 try{
 let source=await fs.readFile(new URL('../src/worlds/main/mining/discovery-mission.ts',import.meta.url),'utf8');source=source.replace("import './discovery-mission.css';",'');for(const name of ['career-content','discovery-state','discovery-award'])source=source.replace(`'./${name}.ts'`,JSON.stringify(new URL(`../src/worlds/main/mining/${name}.ts`,import.meta.url).href));
 const js=ts.transpileModule(source,{compilerOptions:{module:ts.ModuleKind.ESNext,target:ts.ScriptTarget.ES2022}}).outputText;const {DiscoveryMission}=await import('data:text/javascript;base64,'+Buffer.from(js).toString('base64'));
 const m=new DiscoveryMission(),changes=[];m.onChange=v=>changes.push(v);m.show();assert.equal(m.opened,true);assert.equal(m.state.active,false);click(m.dialog,'ZACZYNAM ODKRYWANIE');assert.equal(m.opened,false);assert.equal(m.state.active,true);
 let closedCards=0;for(const [i,c]of CAREERS.entries()){const host=new Element();m.attach(c,host,()=>closedCards++);assert.equal(m.state.ids.size,i,'opening does not count');const b=click(host,'ODKRYTE — DODAJ DO MOJEJ MISJI');assert.equal(b.disabled,true);assert.equal(m.state.ids.size,i+1);b.dispatchEvent(new Event('click'));assert.equal(m.state.ids.size,i+1);
 if(i===2){assert.equal(m.opened,true);assert.ok(walk(m.dialog).some(n=>n.textContent==='GRATULACJE!'));assert.ok(walk(m.dialog).some(n=>n.textContent==='ODKRYWAM DALEJ!'));const e=new Event('keydown',{cancelable:true});Object.defineProperty(e,'code',{value:'Escape'});globalThis.window.dispatchEvent(e);assert.equal(m.opened,false);}else if(i===12){assert.equal(m.opened,true);assert.ok(walk(m.dialog).some(n=>n.textContent==='ODKRYŁEŚ CAŁĄ GÓRNICZĄ!'));assert.equal(m.state.quiz,null);}else assert.equal(m.opened,false);
 }
 assert.equal(closedCards,2);assert.deepEqual(changes,[true,false,true,false,true]);
 click(m.dialog,'ROZPOCZYNAM FINAŁ!');assert.equal(m.state.quiz.index,0);
 for(let i=0;i<10;i++){
  const q=m.state.question,run=m.state.quiz;const answerButton=index=>walk(m.dialog).find(n=>n.textContent===`${'ABC'[run.items[i].order.indexOf(index)]}. ${q.answers[index]}`);
  if(i===0){const wrong=(q.correct+1)%3;answerButton(wrong).dispatchEvent(new Event('click'));assert.equal(run.answered,false);assert.ok(walk(m.dialog).some(n=>n.textContent==='Spróbuj jeszcze raz. '+q.hint));assert.ok(!walk(m.dialog).some(n=>n.textContent.includes(q.explanation)));assert.equal(walk(m.dialog).find(n=>n.textContent==='NASTĘPNE PYTANIE').hidden,true);answerButton(wrong).dispatchEvent(new Event('click'));assert.equal(run.mistakes,2);assert.equal(m.state.ids.size,13);}
  answerButton(q.correct).dispatchEvent(new Event('click'));assert.equal(run.answered,true);assert.ok(walk(m.dialog).some(n=>n.textContent==='Dobrze! '+q.explanation));click(m.dialog,i===9?'ZOBACZ WYRÓŻNIENIE':'NASTĘPNE PYTANIE');
 }
 assert.equal(m.state.completed,true);assert.ok(walk(m.dialog).some(n=>n.textContent==='ZAPISZ WYRÓŻNIENIE'));assert.ok(!walk(m.dialog).some(n=>n.textContent.includes('upominek')));
 m.dispose();const reload=new DiscoveryMission();assert.equal(reload.state.ids.size,13);assert.equal(reload.state.completed,true);reload.show();click(reload.dialog,'Resetuj postęp');assert.equal(reload.state.ids.size,13);click(reload.dialog,'Anuluj');assert.equal(reload.state.ids.size,13);click(reload.dialog,'Resetuj postęp');click(reload.dialog,'Tak, wyzeruj misję');assert.equal(reload.state.ids.size,0);assert.equal(reload.state.active,false);assert.equal(storage.getItem(DISCOVERY_KEY),null);reload.dispose();
 }finally{globalThis.document=doc;globalThis.window=win;globalThis.HTMLElement=html;}
});

test('exact bank keys, balanced unique sampling and stable answer identity after shuffling',()=>{
 assert.equal(QUESTIONS.length,20);assert.deepEqual(QUESTIONS.map(q=>q.correct),[0,1,2,0,1,2,0,1,1,1,0,1,2,0,1,2,1,0,2,0]);
 for(const q of QUESTIONS){assert.equal(q.answers.length,3);assert.equal(new Set(q.answers).size,3);assert.ok(q.hint&&q.explanation);if(q.career)assert.ok(CAREERS.some(c=>c.id===q.career));}
 const sequences=new Set(),orders=new Set();
 for(let i=0;i<200;i++){const q=createQuiz();assert.equal(new Set(q.items.map(i=>i.id)).size,10);assert.deepEqual(restoreQuiz(q),q);const groups=q.items.map(i=>QUESTIONS.find(q=>q.id===i.id).group);assert.equal(groups.filter(g=>g==='technikum').length,4);assert.equal(groups.filter(g=>g==='branzowa').length,4);assert.equal(groups.filter(g=>g==='szkola').length,2);sequences.add(q.items.map(i=>i.id).join());q.items.forEach(i=>orders.add(i.order.join()));}
 assert.ok(sequences.size>1);assert.equal(orders.size,6);
 const invalid=createQuiz();invalid.items[1]=invalid.items[0];assert.equal(restoreQuiz(invalid),null);assert.equal(restoreQuiz({...createQuiz(),index:11}),null);assert.equal(restoreQuiz({...createQuiz(),answered:'true'}),null);
});

test('migration preserves v1 discoveries; quiz gates, retries, resume, completion and replay never reset them',()=>{
 const storage=store();storage.setItem(DISCOVERY_KEY,JSON.stringify({version:1,active:true,ids:CAREERS.slice(0,3).map(c=>c.id)}));let s=new DiscoveryState(storage);assert.equal(s.ids.size,3);assert.equal(s.startQuiz(),false);
 for(const c of CAREERS.slice(3))s.discover(c.id);assert.equal(s.startQuiz(),true);const run=structuredClone(s.quiz);s=new DiscoveryState(storage);assert.deepEqual(s.quiz,run);assert.equal(s.nextQuestion(),false);
 for(let i=0;i<10;i++){const q=s.question;s.answer((q.correct+1)%3);assert.equal(s.quiz.index,i);assert.equal(s.quiz.answered,false);s=new DiscoveryState(storage);assert.equal(s.quiz.mistakes,1);s.answer(q.correct);assert.equal(s.quiz.answered,true);s=new DiscoveryState(storage);assert.equal(s.quiz.answered,true);assert.equal(s.answer(q.correct),false);assert.equal(s.nextQuestion(),true);}
 assert.equal(s.completed,true);assert.equal(s.ids.size,13);assert.equal(new DiscoveryState(storage).completed,true);s.replayQuiz();assert.equal(s.completed,false);assert.equal(s.ids.size,13);assert.equal(s.quiz.index,0);
 storage.setItem(DISCOVERY_KEY,JSON.stringify({version:2,active:true,ids:[CAREERS[0].id],quiz:run}));assert.equal(new DiscoveryState(storage).quiz,null);
});

