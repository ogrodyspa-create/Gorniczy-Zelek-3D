export type Career={id:string;tile:string;school:'technikum'|'branzowa';kind:'zawod'|'klasa';title:string;description:string;learning:string;icon:string;website:string;youtube:string;extraWebsite?:string};
const tech='https://www.zs1.lubin.pl/szkoly/technikum/';
const branch='https://www.zs1.lubin.pl/szkoly/branzowa-szkola-i-stopnia/';
export const SCHOOL_NAMES={technikum:'Technikum',branzowa:'Branżowa Szkoła I stopnia'};
export const ICONS:Record<string,string>={
 computer:'M5 7h30v21H5z M12 35h16 M20 28v7 M10 12h20 M10 17h8',
 robot:'M10 13h20v20H10z M20 5v8 M16 5h8 M5 20h5 M30 20h5 M15 20h1 M24 20h1 M15 27h10',
 mine:'M5 29h30 M9 29v-9a11 11 0 0 1 22 0v9 M17 9v12h6V9 M16 34h8',
 electric:'M23 4L9 23h11l-3 13 15-20H21z',
 tool:'M25 6a9 9 0 0 0-10 12L5 29a4 4 0 0 0 6 6l11-11A9 9 0 0 0 34 14l-7 6-6-6z',
 weld:'M8 7h24v17L20 35 8 24z M12 12h16v9H12z M32 29l4 4 M33 24h5',
 cnc:'M5 6h30v29H5z M10 11h14v8H10z M29 11v2 M29 17v2 M10 29h20 M20 19v6',
 class:'M7 8h26v22H7z M11 14h18 M11 20h10 M13 35l7-5 7 5',
 transport:'M9 5h22v25H9z M13 10h14v10H13z M14 25h1 M25 25h1 M14 30l-5 6 M26 30l5 6 M12 34h16',
};
// Sources checked 2026-11-21. Empty youtube means no verified, specific film.
export const CAREERS:readonly Career[]=[
 {id:'tech-informatyk',tile:'INFORMATYK',school:'technikum',kind:'zawod',title:'TECHNIK INFORMATYK',description:'Poznaj świat komputerów, sieci i nowoczesnych technologii informatycznych.',learning:'Konfiguracja komputerów i sieci, tworzenie stron internetowych oraz baz danych.',icon:'computer',website:tech+'technik-informatyk',youtube:''},
 {id:'tech-mechatronik',tile:'MECHATRONIK',school:'technikum',kind:'zawod',title:'TECHNIK MECHATRONIK',description:'Połącz mechanikę, elektronikę i automatykę. Odkryj, jak współpracują nowoczesne maszyny.',learning:'Montaż i diagnostyka urządzeń, czujniki, pneumatyka oraz programowanie sterowników PLC.',icon:'robot',website:tech+'technik-mechatronik',youtube:'https://www.youtube.com/watch?v=IC-MsKjjKKE'},
 {id:'tech-robotyk',tile:'ROBOTYK',school:'technikum',kind:'zawod',title:'TECHNIK ROBOTYK',description:'Odkryj, jak roboty przemysłowe wykonują zadania i współpracują na linii produkcyjnej.',learning:'Montaż, uruchamianie i programowanie robotów oraz obsługa systemów robotyki.',icon:'robot',website:tech+'technik-robotyk',youtube:''},
 {id:'tech-mechanik',tile:'MECHANIK',school:'technikum',kind:'zawod',title:'TECHNIK MECHANIK',description:'Od rysunku technicznego do gotowej części — poznaj świat maszyn i produkcji.',learning:'Obróbka materiałów, pomiary, dokumentacja techniczna i organizacja procesów produkcji.',icon:'tool',website:tech+'technik-mechanik',youtube:'https://www.youtube.com/watch?v=XY96CzWEY1E'},
 {id:'tech-elektryk',tile:'ELEKTRYK',school:'technikum',kind:'zawod',title:'TECHNIK ELEKTRYK',description:'Dowiedz się, jak energia zasila budynki i przemysł oraz jak bezpiecznie korzystać z instalacji.',learning:'Montaż i eksploatacja instalacji, pomiary, diagnostyka oraz dokumentacja elektryczna.',icon:'electric',website:tech+'technik-elektryk',youtube:'https://www.youtube.com/watch?v=woKoXcupPF8'},
 {id:'tech-spawalnik',tile:'SPAWALNIK',school:'technikum',kind:'zawod',title:'TECHNIK SPAWALNICTWA',description:'Poznaj technologie łączenia metali i tworzenia trwałych konstrukcji.',learning:'Wykonywanie i naprawa elementów maszyn, organizacja prac spawalniczych i zasady bezpieczeństwa.',icon:'weld',website:tech+'technik-spawalnictwa',youtube:''},
 {id:'tech-gornik',tile:'GÓRNIK',school:'technikum',kind:'zawod',title:'TECHNIK GÓRNIK',description:'Poznaj nowoczesne górnictwo miedzi i organizację pracy podziemnego zakładu.',learning:'Eksploatacja kopalin innych niż węgiel kamienny, maszyny, miernictwo i bezpieczeństwo wydobycia.',icon:'mine',website:tech+'technik-gornictwa-podziemnego',youtube:'https://www.youtube.com/watch?v=DMUhZT88DR0'},
 {id:'branzowa-elektryk',tile:'ELEKTRYK',school:'branzowa',kind:'zawod',title:'ELEKTRYK',description:'Zdobądź praktyczne umiejętności pracy przy instalacjach i urządzeniach elektrycznych.',learning:'Montaż, konserwacja i naprawa typowych instalacji oraz bezpieczne wykonywanie pomiarów.',icon:'electric',website:branch+'elektryk',youtube:''},
 {id:'branzowa-gornik',tile:'GÓRNIK',school:'branzowa',kind:'zawod',title:'GÓRNIK',description:'Poznaj praktyczną stronę pracy pod ziemią i technologie wydobywania kopalin innych niż węgiel kamienny.',learning:'Roboty wydobywcze, obsługa urządzeń, zabezpieczanie wyrobisk i rozpoznawanie zagrożeń.',icon:'mine',website:branch+'gornik-eksploatacji-podziemnej',youtube:''},
 {id:'branzowa-slusarz',tile:'ŚLUSARZ',school:'branzowa',kind:'zawod',title:'ŚLUSARZ',description:'Naucz się nadawać metalowym elementom właściwy kształt i przywracać sprawność urządzeniom.',learning:'Obróbka ręczna i maszynowa, czytanie rysunków oraz wykonywanie i naprawa części.',icon:'tool',website:branch+'slusarz',youtube:''},
 {id:'branzowa-cnc',tile:'OPERATOR CNC',school:'branzowa',kind:'zawod',title:'OPERATOR CNC',description:'Poznaj zawód operatora obrabiarek skrawających — od tokarki po maszynę sterowaną komputerowo.',learning:'Obsługa obrabiarek, podstawy programowania CNC, dobór narzędzi i pomiary wykonanych części.',icon:'cnc',website:branch+'operator-obrabiarek-skrawajacych',youtube:'https://www.youtube.com/watch?v=XY96CzWEY1E'},
 {id:'branzowa-wielozawodowa',tile:'KLASA WIELOZAWODOWA',school:'branzowa',kind:'klasa',title:'KLASA WIELOZAWODOWA',description:'Jedna klasa, różne zainteresowania. Wybór konkretnego zawodu wiąże się z organizacją praktycznej nauki u pracodawcy.',learning:'Przedmioty ogólne i teoria zawodowa oraz umiejętności wybranego zawodu zdobywane u pracodawcy.',icon:'class',website:branch+'oddzial-wielozawodowy',youtube:''},
 {id:'branzowa-motoryzacja-koleje',tile:'MOTORYZACJA + KOLEJE DOLNOŚLĄSKIE',school:'branzowa',kind:'klasa',title:'MOTORYZACJA + KOLEJE DOLNOŚLĄSKIE',description:'Wspólny oddział dla pasjonatów pojazdów, z możliwościami praktycznej nauki we współpracy z partnerami motoryzacyjnymi i kolejowymi.',learning:'Zależnie od wybranego zawodu: obsługa i naprawa pojazdów albo praca przy ich instalacjach i urządzeniach.',icon:'transport',website:branch+'wielozawodowa-branza-motoryzacyjna',extraWebsite:branch+'wielozawodowa-koleje-dolnoslaskie',youtube:''},
];
export function youtubeVideo(raw:string):string|null{
 try{const u=new URL(raw);if(u.protocol!=='https:'||u.username||u.password||u.port)return null;
 let id:string|null=null;if(u.hostname==='youtu.be')id=u.pathname.slice(1);
 if(['youtube.com','www.youtube.com','m.youtube.com'].includes(u.hostname)){if(u.pathname==='/watch')id=u.searchParams.get('v');else id=/^\/(?:shorts|embed)\/([^/]+)$/.exec(u.pathname)?.[1]??null;}
 return id&&/^[\w-]{11}$/.test(id)?`https://www.youtube.com/watch?v=${id}`:null;}catch{return null;}
}
export function schoolURL(raw:string):string|null{try{const u=new URL(raw);return u.protocol==='https:'&&u.hostname==='www.zs1.lubin.pl'&&!u.username&&!u.password&&!u.port?u.href:null;}catch{return null;}}
export function qrDestination(c:Career){return youtubeVideo(c.youtube)??schoolURL(c.website);}
export function careerDistance(x:number,z:number,tx:number,tz:number){if(x>tx+.02)return Infinity;const d=Math.hypot(x-tx,z-tz);return d<=.16?d:Infinity;}
