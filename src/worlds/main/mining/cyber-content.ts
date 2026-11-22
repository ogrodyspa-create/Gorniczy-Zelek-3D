export const CYBER_POSITION={x:.90,z:.80};
export const CYBER_RANGE=.32;
export const CYBER_LESSONS=[
  {title:'Dane: zanim udostępnisz',text:'Używaj różnych haseł i włącz uwierzytelnianie wieloskładnikowe. Nie przekazuj nikomu kodów logowania. Udostępniaj tylko dane potrzebne do konkretnego zadania.'},
  {title:'Sieć: zatrzymaj podejrzaną wiadomość',text:'Presja czasu i prośba o hasło to sygnały ostrzegawcze. Sprawdź pełny adres nadawcy i domenę. Potwierdź prośbę znanym kanałem; podejrzany link zgłoś nauczycielowi lub administratorowi.'},
  {title:'Przemysł: bezpieczeństwo ludzi',text:'Komputery sterują także maszynami. Nie podłączaj nieznanych nośników, nie zmieniaj ustawień sterowników i nie testuj cudzych sieci bez zgody. Nietypowe działanie zgłoś osobie odpowiedzialnej.'},
];
export function cyberProximity(x:number,z:number){return Math.max(0,1-Math.hypot(x-CYBER_POSITION.x,z-CYBER_POSITION.z)/CYBER_RANGE);}
