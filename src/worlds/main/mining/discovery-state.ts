import {CAREERS} from './career-content.ts';
import {createQuiz,restoreQuiz,type QuizRun} from './discovery-quiz.ts';
import {QUESTIONS} from './discovery-questions.ts';

export const DISCOVERY_KEY='gornicza.discovery.v1';
type Store=Pick<Storage,'getItem'|'setItem'|'removeItem'>;
const valid=new Set(CAREERS.map(c=>c.id));
/** Only explicit discoveries are persisted; no names, timestamps or analytics. */
export class DiscoveryState{
 active=false;
 readonly ids=new Set<string>();
 persistent=true;
 quiz:QuizRun|null=null;
 private readonly storage:Store|undefined;
 constructor(storage?:Store){
  this.storage=storage;this.persistent=!!storage;
  try{const raw=storage?.getItem(DISCOVERY_KEY);if(raw){const data=JSON.parse(raw);if((data?.version===1||data?.version===2)&&data.active===true&&Array.isArray(data.ids)){this.active=true;for(const id of data.ids.slice(0,100))if(typeof id==='string'&&valid.has(id))this.ids.add(id);if(this.unlocked)this.quiz=restoreQuiz(data.quiz);}}}catch{this.persistent=false;}
 }
 get progress(){return Math.min(3,this.ids.size);}
 get unlocked(){return this.active&&this.ids.size===valid.size;}
 get completed(){return this.unlocked&&this.quiz?.index===10;}
 get question(){return this.quiz?QUESTIONS.find(q=>q.id===this.quiz!.items[this.quiz!.index]?.id):undefined;}
 startQuiz(random=Math.random){if(!this.unlocked)return false;if(!this.quiz)this.quiz=createQuiz(random);this.save();return true;}
 replayQuiz(random=Math.random){if(!this.completed)return false;this.quiz=createQuiz(random);this.save();return true;}
 answer(index:number){
  const q=this.question,run=this.quiz;if(!this.unlocked||!q||!run||run.answered||!Number.isInteger(index)||index<0||index>2)return false;
  const correct=q.correct===index;if(correct)run.answered=true;else run.mistakes=Math.min(2,run.mistakes+1);this.save();return correct;
 }
 nextQuestion(){const run=this.quiz;if(!this.unlocked||!run||!run.answered||this.completed)return false;run.index++;run.answered=false;run.mistakes=0;this.save();return true;}
 start(){this.active=true;this.save();}
 discover(id:string){
  if(!this.active||!valid.has(id)||this.ids.has(id))return {added:false,award:false};
  this.ids.add(id);this.save();return {added:true,award:this.ids.size===3};
 }
 reset(){this.active=false;this.ids.clear();this.quiz=null;try{this.storage?.removeItem(DISCOVERY_KEY);}catch{this.persistent=false;}}
 private save(){try{this.storage?.setItem(DISCOVERY_KEY,JSON.stringify({version:2,active:this.active,ids:[...this.ids],quiz:this.quiz}));}catch{this.persistent=false;}}
}
