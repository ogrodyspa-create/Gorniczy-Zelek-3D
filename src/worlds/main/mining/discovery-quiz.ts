import {QUESTIONS} from './discovery-questions.ts';

export type QuizRun={items:{id:string;order:number[]}[];index:number;answered:boolean;mistakes:number};
export function shuffled<T>(values:readonly T[],random= Math.random):T[]{
 const result=[...values];for(let i=result.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[result[i],result[j]]=[result[j],result[i]];}return result;
}
export function createQuiz(random=Math.random):QuizRun{
 const selected=[...shuffled(QUESTIONS.filter(q=>q.group==='technikum'),random).slice(0,4),...shuffled(QUESTIONS.filter(q=>q.group==='branzowa'),random).slice(0,4),...shuffled(QUESTIONS.filter(q=>q.group==='szkola'),random).slice(0,2)];
 return {items:shuffled(selected,random).map(q=>({id:q.id,order:shuffled([0,1,2],random)})),index:0,answered:false,mistakes:0};
}
/** Stored progress is untrusted. Reject malformed runs without losing discoveries. */
export function restoreQuiz(raw:unknown):QuizRun|null{
 if(!raw||typeof raw!=='object')return null;
 const q=raw as Partial<QuizRun>;
 if(!Array.isArray(q.items)||q.items.length!==10||!Number.isInteger(q.index)||q.index!<0||q.index!>10||typeof q.answered!=='boolean'||!Number.isInteger(q.mistakes)||q.mistakes!<0||q.mistakes!>2)return null;
 const seen=new Set<string>(),groups={technikum:0,branzowa:0,szkola:0};
 for(const item of q.items){
  if(!item||typeof item!=='object')return null;
  const source=QUESTIONS.find(s=>s.id===item.id);
  if(!source||seen.has(item.id)||!Array.isArray(item.order)||item.order.length!==3||[...item.order].sort().join(',')!=='0,1,2'||item.order.some(n=>typeof n!=='number'))return null;
  seen.add(item.id);groups[source.group]++;
 }
 if(groups.technikum!==4||groups.branzowa!==4||groups.szkola!==2||q.index===10&&q.answered)return null;
 return {items:q.items.map(i=>({id:i.id,order:[...i.order]})),index:q.index!,answered:q.answered,mistakes:q.mistakes!};
}
