import {CAREERS,SCHOOL_NAMES,type Career} from './career-content.ts';
import {DiscoveryState} from './discovery-state.ts';
import {downloadAward,GIFT_CAMPAIGN} from './discovery-award.ts';
import './discovery-mission.css';

function button(text:string,action:()=>void,className='mission-primary'){
 const b=document.createElement('button');b.type='button';b.textContent=text;b.className=className;b.addEventListener('click',action);return b;
}
function paragraph(text:string,className=''){const p=document.createElement('p');p.textContent=text;p.className=className;return p;}
export class DiscoveryMission{
 readonly state:DiscoveryState;
 readonly dialog=document.createElement('dialog');
 private readonly launcher=document.createElement('button');
 private readonly abort=new AbortController();
 private previous:HTMLElement|null=null;
 onChange:(opened:boolean)=>void=()=>{};
 onReview:(career:Career)=>void=()=>{};
 constructor(){
  let storage:Storage|undefined;try{storage=window.localStorage;}catch{/* Memory-only mode remains playable. */}
  this.state=new DiscoveryState(storage);
  this.launcher.type='button';this.launcher.className='mission-launcher';this.launcher.addEventListener('click',()=>this.show());
  this.dialog.className='career-card mission-dialog';this.dialog.setAttribute('aria-labelledby','mission-title');
  this.dialog.addEventListener('cancel',e=>{e.preventDefault();this.close();});
  this.dialog.addEventListener('close',()=>{this.onChange(false);this.previous?.focus();});
  const signal=this.abort.signal;
  window.addEventListener('keydown',e=>{if(!this.opened)return;if(e.code==='Escape'){e.preventDefault();this.close();}e.stopImmediatePropagation();},{capture:true,signal});
  window.addEventListener('keyup',e=>{if(this.opened)e.stopImmediatePropagation();},{capture:true,signal});
  document.body.append(this.launcher,this.dialog);this.refresh();
 }
 get opened(){return this.dialog.open;}
 private refresh(){
  this.launcher.replaceChildren();
  const label=document.createElement('span');label.textContent=this.state.active?(this.state.ids.size>=3?`TWOJA MISJA: ${this.state.ids.size}/13`:`ODKRYWCA GÓRNICZEJ — ${this.state.progress}/3`):'MISJA: ODKRYWCA GÓRNICZEJ';
  this.launcher.append(label);this.launcher.setAttribute('aria-label',label.textContent);
  if(this.state.active){const bars=document.createElement('span');bars.className='mission-segments';bars.setAttribute('aria-hidden','true');for(let i=0;i<3;i++){const bar=document.createElement('i');bar.className=i<this.state.progress?'lit':'';bars.append(bar);}this.launcher.append(bars);if(this.state.progress===3)this.launcher.append(paragraph(this.state.completed?'Finał ukończony · zapisz wyróżnienie':this.state.unlocked?'Finał odblokowany · 10 pytań':'Poznaj wszystkie 13 możliwości i odblokuj finałowe wyzwanie!'));}
 }
 attach(c:Career,container:HTMLElement,closeCard:()=>void){
  const section=document.createElement('section');section.className='career-mission';
  if(!this.state.active){section.append(button('Rozpocznij misję Odkrywca Górniczej',()=>{closeCard();this.show();},'mission-secondary'));}
  else {
   const count=paragraph(`TWOJA MISJA: ${this.state.ids.size}/13`,'mission-card-progress');count.setAttribute('aria-live','polite');
   const b=button(this.state.ids.has(c.id)?'ODKRYTE ✓':'ODKRYTE — DODAJ DO MOJEJ MISJI',()=>{
    const result=this.state.discover(c.id);if(!result.added)return;
    b.disabled=true;b.textContent='ODKRYTE ✓';count.textContent=`TWOJA MISJA: ${this.state.ids.size}/13`;this.refresh();
    if(result.award||this.state.unlocked){closeCard();this.show(result.award);}
   });b.disabled=this.state.ids.has(c.id);section.append(count,b);
  }
  if(this.state.unlocked)section.append(button(this.state.quiz?'Wróć do finału':'Przejdź do finału',()=>{closeCard();this.show();},'mission-secondary'));
  container.append(section);
 }
 private shell(eyebrow:string,titleText:string){
  if(!this.opened)this.previous=document.activeElement instanceof HTMLElement?document.activeElement:null;
  this.dialog.replaceChildren();
  const close=button('×',()=>this.close(),'career-close');close.setAttribute('aria-label','Zamknij misję');
  const title=document.createElement('h2');title.id='mission-title';title.textContent=titleText;
  this.dialog.append(close,paragraph(eyebrow,'career-eyebrow'),title);
 }
 private present(){
  this.dialog.append(paragraph(this.state.persistent?'Postęp zapisujemy tylko w tej przeglądarce. Bez konta i danych osobowych.':'Zapis lokalny jest niedostępny. Postęp zachowamy tylko do odświeżenia strony.','mission-privacy'));
  if(!this.opened){this.dialog.showModal();this.onChange(true);}this.dialog.scrollTop=0;
  this.dialog.querySelector<HTMLButtonElement>('.career-close')?.focus();
 }
 private medal(){const medal=document.createElement('div');medal.className='mission-medal';medal.setAttribute('aria-hidden','true');medal.textContent='✦';this.dialog.append(medal);}
 private resetControl(){
  const reset=button('Resetuj postęp',()=>{
   reset.disabled=true;const confirm=document.createElement('div');confirm.className='mission-confirm';confirm.append(paragraph('Usunąć wszystkie odkrycia i postęp finału na tym urządzeniu?'),button('Tak, wyzeruj misję',()=>{this.state.reset();this.refresh();this.show();}),button('Anuluj',()=>this.show(),'mission-secondary'));this.dialog.append(confirm);confirm.scrollIntoView({block:'nearest'});
  },'mission-reset');this.dialog.append(reset);
 }
 show(award=false){
  if(this.state.completed){this.showFinal();return;}
  if(this.state.unlocked){if(this.state.quiz)this.showQuiz();else this.showUnlock();return;}
  if(!this.opened)this.previous=document.activeElement instanceof HTMLElement?document.activeElement:null;
  this.dialog.replaceChildren();
  const close=button('×',()=>this.close(),'career-close');close.setAttribute('aria-label','Zamknij misję');
  this.dialog.append(close,paragraph(award?'GRATULACJE!':'TWOJA WŁASNA DROGA','career-eyebrow'));
  if(award||this.state.progress===3){
   const medal=document.createElement('div');medal.className='mission-medal';medal.setAttribute('aria-hidden','true');medal.textContent='✦';this.dialog.append(medal);
   this.dialog.append(paragraph(award?'ZDOBYWASZ WYRÓŻNIENIE':'TWOJE WYRÓŻNIENIE','mission-award-label'));
  }
  const title=document.createElement('h2');title.id='mission-title';title.textContent='ODKRYWCA GÓRNICZEJ';this.dialog.append(title);
  if(award)this.dialog.append(paragraph('BRAWO! ZDOBYŁEŚ PIERWSZE WYRÓŻNIENIE!','mission-award-label'));
  this.dialog.append(paragraph(award?'Poznałeś 3 z 13 możliwości GÓRNICZEJ.':this.state.active?`TWOJA MISJA: ${this.state.ids.size}/13`:'Odkryj trzy zawody lub klasy GÓRNICZEJ. Poznaj ich opisy, zobacz dostępne filmy i sprawdź, czego możesz się nauczyć.','mission-description'));
  if(this.state.active)this.dialog.append(paragraph(award?'To dopiero początek! Odkryj wszystkie zawody i klasy, a odblokujesz specjalne wyzwanie z nagrodą!':'Poznaj wszystkie 13 możliwości i odblokuj finałowe wyzwanie!','mission-description'));
  if(!this.state.active){
   const steps=document.createElement('ol');for(const text of ['Podejdź do ściany i otwórz wybraną kartę.','Przeczytaj opis i kliknij „ODKRYTE”.','Poznaj trzy różne możliwości, aby zdobyć wyróżnienie.']){const li=document.createElement('li');li.textContent=text;steps.append(li);}this.dialog.append(steps);
   this.dialog.append(button('ZACZYNAM ODKRYWANIE',()=>{this.state.start();this.refresh();this.close();}));
  }else{
   const list=document.createElement('ul');list.className='mission-discoveries';for(const c of CAREERS.filter(c=>this.state.ids.has(c.id))){const li=document.createElement('li');li.textContent=`${c.tile} · ${SCHOOL_NAMES[c.school]}`;list.append(li);}this.dialog.append(list,button('ODKRYWAM DALEJ!',()=>this.close()));
   this.resetControl();
  }
  this.dialog.append(paragraph(this.state.persistent?'Postęp zapisujemy tylko w tej przeglądarce. Bez konta i danych osobowych.':'Zapis lokalny jest niedostępny. Postęp zachowamy tylko do odświeżenia strony.','mission-privacy'));
  if(!this.opened){this.dialog.showModal();this.onChange(true);}this.dialog.scrollTop=0;close.focus();
 }
 private showUnlock(){
  this.shell('13/13 · CAŁA GÓRNICZA','ODKRYŁEŚ CAŁĄ GÓRNICZĄ!');
  this.dialog.append(paragraph('Poznałeś wszystkie 13 możliwości nauki. Przed Tobą ostatnie wyzwanie!','mission-description'),paragraph('Sprawdź, co zapamiętałeś o GÓRNICZEJ, jej zawodach i rekrutacji.','mission-description'),paragraph('Odpowiedz na 10 pytań i zdobądź specjalne wyróżnienie!','mission-description'),button('ROZPOCZYNAM FINAŁ!',()=>{if(this.state.startQuiz())this.showQuiz();}));
  this.resetControl();this.present();
 }
 private showQuiz(){
  const run=this.state.quiz,q=this.state.question;if(!run||!q||!this.state.unlocked)return;
  this.shell(`PYTANIE ${run.index+1}/10`,'FINAŁ ODKRYWCY');
  const question=paragraph(q.question,'mission-question');question.id='quiz-question';
  const options=document.createElement('div');options.className='mission-answers';options.setAttribute('role','group');options.setAttribute('aria-labelledby','quiz-question');
  const feedback=paragraph('','mission-feedback');feedback.setAttribute('role','status');
  const next=button(run.index===9?'ZOBACZ WYRÓŻNIENIE':'NASTĘPNE PYTANIE',()=>{if(this.state.nextQuestion()){this.refresh();this.show();}});next.hidden=!run.answered;
  const review=button(q.career?'Przeczytaj ponownie kartę':'Wróć do pracowni',()=>{this.close();const career=CAREERS.find(c=>c.id===q.career);if(career)this.onReview(career);},'mission-secondary');review.hidden=run.mistakes<2||run.answered;
  const buttons:HTMLButtonElement[]=[];
  const update=()=>{feedback.textContent=run.answered?'Dobrze! '+q.explanation:run.mistakes?'Spróbuj jeszcze raz. '+q.hint:'';feedback.className='mission-feedback'+(run.answered?' success':'');next.hidden=!run.answered;review.hidden=run.mistakes<2||run.answered;for(const b of buttons)b.disabled=run.answered;};
  run.items[run.index].order.forEach((index,position)=>{const b=button(`${'ABC'[position]}. ${q.answers[index]}`,()=>{this.state.answer(index);update();if(run.answered)next.focus();},'mission-answer');buttons.push(b);options.append(b);});update();
  this.dialog.append(question,options,feedback,review,next,button('Przerwij i wróć do pracowni',()=>this.close(),'mission-reset'));
  if(!q.career){const a=document.createElement('a');a.href=q.id==='P17'?'https://www.zs1.lubin.pl/':'https://www.zs1.lubin.pl/szkoly/rekrutacja/regulamin';a.target='_blank';a.rel='noopener noreferrer';a.textContent='Przypomnij sobie informacje na stronie szkoły ↗';a.className='mission-source';this.dialog.append(a);}
  this.resetControl();this.present();
 }
 private showFinal(){
  this.shell('OSIĄGNĄŁEŚ SUKCES!','ODKRYWCA GÓRNICZEJ — 13/13');this.medal();
  this.dialog.append(paragraph('13/13 ODKRYĆ — QUIZ UKOŃCZONY','mission-award-label'),paragraph('Poznałeś całą GÓRNICZĄ i ukończyłeś finałowe wyzwanie!','mission-description'),paragraph('Gratulujemy! Jesteś ODKRYWCĄ GÓRNICZEJ!','mission-description'));
  const confetti=document.createElement('div');confetti.className='mission-confetti';confetti.setAttribute('aria-hidden','true');for(let i=0;i<22;i++){const piece=document.createElement('i');piece.style.setProperty('--x',`${(i*47)%100}%`);piece.style.setProperty('--delay',`${i%6*.12}s`);piece.style.setProperty('--turn',`${i%2?180:-160}deg`);confetti.append(piece);}this.dialog.append(confetti);
  const status=paragraph('','mission-privacy');status.setAttribute('role','status');
  const save=button('ZAPISZ WYRÓŻNIENIE',()=>{save.disabled=true;status.textContent='Przygotowuję obraz PNG…';void downloadAward().then(()=>{status.textContent='Obraz PNG przekazany do pobrania. Sprawdź folder Pobrane.';}).catch(()=>{status.textContent='Nie udało się zapisać PNG. Spróbuj ponownie w przeglądarce.';}).finally(()=>{save.disabled=false;});});
  this.dialog.append(save,status,button('WRACAM DO PRACOWNI',()=>this.close(),'mission-secondary'));
  if(GIFT_CAMPAIGN.enabled)this.dialog.append(paragraph(GIFT_CAMPAIGN.message,'mission-description'));
  this.dialog.append(button('Powtórz finał — nowy zestaw',()=>{if(this.state.replayQuiz())this.showQuiz();},'mission-reset'));this.resetControl();this.present();
 }
 close(){if(this.opened)this.dialog.close();}
 dispose(){this.close();this.abort.abort();this.launcher.remove();this.dialog.remove();}
}
