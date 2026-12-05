// User-supplied bank, transcribed verbatim; source review: docs/discovery-finale.md.
export type Question={id:string;topic:string;group:"technikum"|"branzowa"|"szkola";question:string;answers:string[];correct:number;hint:string;explanation:string;career:string|null};
export const QUESTIONS:readonly Question[]=[
  {
    "id": "P01",
    "topic": "Technik mechatronik",
    "group": "technikum",
    "question": "Który zestaw umiejętności najlepiej opisuje zawód technika mechatronika?",
    "answers": [
      "Łączenie mechaniki, elektroniki i automatyki.",
      "Projektowanie części maszyn, ich obróbka i montaż.",
      "Konfigurowanie sieci komputerowych i administrowanie serwerami."
    ],
    "correct": 0,
    "hint": "Pomyśl o urządzeniach, w których elementy mechaniczne współpracują z układami elektronicznymi i sterowaniem.",
    "explanation": "Mechatronika łączy mechanikę, elektronikę i automatykę w działające urządzenia i systemy.",
    "career": "tech-mechatronik"
  },
  {
    "id": "P02",
    "topic": "Technik robotyk",
    "group": "technikum",
    "question": "Chcesz pracować przy robotach przemysłowych i zautomatyzowanych stanowiskach produkcyjnych. Który zawód w Technikum GÓRNICZEJ najbardziej odpowiada tym zainteresowaniom?",
    "answers": [
      "Technik mechanik.",
      "Technik robotyk.",
      "Technik elektryk."
    ],
    "correct": 1,
    "hint": "Poszukaj zawodu, którego głównym obszarem są roboty przemysłowe.",
    "explanation": "Technik robotyk poznaje budowę, obsługę i programowanie robotów przemysłowych.",
    "career": "tech-robotyk"
  },
  {
    "id": "P03",
    "topic": "Technik informatyk",
    "group": "technikum",
    "question": "Który zestaw zadań najlepiej pasuje do zawodu technika informatyka?",
    "answers": [
      "Montaż układów automatyki i sterowanie robotami.",
      "Instalowanie i konserwacja urządzeń elektrycznych.",
      "Konfigurowanie sieci, obsługa systemów i rozwiązywanie problemów komputerowych."
    ],
    "correct": 2,
    "hint": "Zastanów się, który zestaw dotyczy przede wszystkim komputerów i infrastruktury informatycznej.",
    "explanation": "Informatyk zajmuje się między innymi systemami komputerowymi, sieciami i oprogramowaniem.",
    "career": "tech-informatyk"
  },
  {
    "id": "P04",
    "topic": "Technik mechanik",
    "group": "technikum",
    "question": "Które działania są najbardziej charakterystyczne dla technika mechanika?",
    "answers": [
      "Projektowanie, wytwarzanie i kontrolowanie części oraz urządzeń mechanicznych.",
      "Projektowanie i administrowanie sieciami komputerowymi.",
      "Montowanie instalacji elektrycznych w budynkach."
    ],
    "correct": 0,
    "hint": "Pomyśl o konstrukcji maszyn oraz sposobach wytwarzania ich części.",
    "explanation": "Technik mechanik poznaje budowę maszyn, procesy wytwarzania i kontrolę elementów mechanicznych.",
    "career": "tech-mechanik"
  },
  {
    "id": "P05",
    "topic": "Technik spawalnictwa",
    "group": "technikum",
    "question": "Czego przede wszystkim dotyczy kształcenie w zawodzie technik spawalnictwa?",
    "answers": [
      "Programowania układów sterowania robotami przemysłowymi.",
      "Doboru metod łączenia materiałów i oceny jakości wykonanych połączeń.",
      "Projektowania i obsługi sieci komputerowych."
    ],
    "correct": 1,
    "hint": "Zwróć uwagę na technologie trwałego łączenia elementów.",
    "explanation": "Technik spawalnictwa poznaje technologie spawania i inne metody łączenia materiałów oraz kontrolę jakości połączeń.",
    "career": "tech-spawalnik"
  },
  {
    "id": "P06",
    "topic": "Technik elektryk",
    "group": "technikum",
    "question": "Który obszar nauki jest najbardziej charakterystyczny dla technika elektryka?",
    "answers": [
      "Budowa i obsługa robotów przemysłowych.",
      "Projektowanie podzespołów mechanicznych.",
      "Instalacje, urządzenia i pomiary elektryczne."
    ],
    "correct": 2,
    "hint": "Pomyśl o energii elektrycznej oraz urządzeniach, które ją wykorzystują.",
    "explanation": "Technik elektryk zdobywa wiedzę o instalacjach, urządzeniach i pomiarach elektrycznych.",
    "career": "tech-elektryk"
  },
  {
    "id": "P07",
    "topic": "Technik podziemnej eksploatacji kopalin",
    "group": "technikum",
    "question": "GÓRNICZA działa w Zagłębiu Miedziowym. Z wydobyciem której kopaliny szczególnie związany jest ten region?",
    "answers": [
      "Rud miedzi.",
      "Węgla kamiennego.",
      "Soli kamiennej."
    ],
    "correct": 0,
    "hint": "Nazwa regionu i charakterystyczny metal w identyfikacji naszej szkoły są wskazówką.",
    "explanation": "Lubin leży w Zagłębiu Miedziowym, gdzie ważną gałęzią przemysłu jest górnictwo rud miedzi.",
    "career": "tech-gornik"
  },
  {
    "id": "P08",
    "topic": "Elektryk",
    "group": "branzowa",
    "question": "Interesujesz się elektryką. W których typach szkół GÓRNICZEJ znajdziesz kształcenie związane z tą dziedziną?",
    "answers": [
      "Tylko w Technikum.",
      "W Technikum oraz Branżowej Szkole I stopnia.",
      "Tylko w Branżowej Szkole I stopnia."
    ],
    "correct": 1,
    "hint": "Porównaj kafelki „Technik elektryk” i „Elektryk”.",
    "explanation": "GÓRNICZA prezentuje kształcenie elektryczne w obu typach szkół, w odpowiednio różnych zawodach.",
    "career": "branzowa-elektryk"
  },
  {
    "id": "P09",
    "topic": "Górnik w Branżowej Szkole I stopnia",
    "group": "branzowa",
    "question": "Interesuje Cię praca w kopalni, ale chcesz wybrać Branżową Szkołę I stopnia zamiast Technikum. Który zawód powinieneś sprawdzić?",
    "answers": [
      "Operator obrabiarek skrawających.",
      "Górnik podziemnej eksploatacji kopalin innych niż węgiel kamienny.",
      "Technik podziemnej eksploatacji kopalin innych niż węgiel kamienny."
    ],
    "correct": 1,
    "hint": "Dwa zawody są związane z górnictwem, ale należą do różnych typów szkół.",
    "explanation": "W Branżowej Szkole I stopnia możesz poznawać zawód górnika podziemnej eksploatacji kopalin innych niż węgiel kamienny.",
    "career": "branzowa-gornik"
  },
  {
    "id": "P10",
    "topic": "Ślusarz",
    "group": "branzowa",
    "question": "Lubisz pracować z metalem, dopasowywać elementy, wykonywać i montować części. Który zawód w Branżowej Szkole I stopnia warto poznać?",
    "answers": [
      "Operator obrabiarek skrawających.",
      "Ślusarz.",
      "Elektryk."
    ],
    "correct": 1,
    "hint": "Chodzi przede wszystkim o ręczne i mechaniczne wykonywanie, dopasowywanie oraz montaż elementów metalowych.",
    "explanation": "Ślusarz wykonuje, obrabia, montuje i naprawia elementy oraz konstrukcje metalowe.",
    "career": "branzowa-slusarz"
  },
  {
    "id": "P11",
    "topic": "Operator obrabiarek skrawających",
    "group": "branzowa",
    "question": "Który zawód jest najbardziej bezpośrednio związany z obsługą obrabiarek skrawających, także sterowanych numerycznie?",
    "answers": [
      "Operator obrabiarek skrawających.",
      "Ślusarz.",
      "Elektryk."
    ],
    "correct": 0,
    "hint": "Pomyśl o maszynach, które nadają metalowym elementom wymagany kształt.",
    "explanation": "Operator obrabiarek skrawających zajmuje się wykonywaniem części na obrabiarkach, w tym maszynach CNC.",
    "career": "branzowa-cnc"
  },
  {
    "id": "P12",
    "topic": "Klasa wielozawodowa",
    "group": "branzowa",
    "question": "Jedna osoba interesuje się zawodem fryzjera, a druga cukiernika. Co oferuje im klasa wielozawodowa GÓRNICZEJ?",
    "answers": [
      "Muszą wybrać ten sam zawód, żeby uczyć się w jednej klasie.",
      "Mogą kształcić się w różnych zawodach w ramach oddziału wielozawodowego.",
      "Muszą wybrać Technikum, ponieważ Branżowa Szkoła nie prowadzi takich zawodów."
    ],
    "correct": 1,
    "hint": "Zwróć uwagę na słowo „wielozawodowa”.",
    "explanation": "W oddziale wielozawodowym uczniowie mogą przygotowywać się do różnych zawodów, na przykład fryzjera, cukiernika lub stolarza.",
    "career": "branzowa-wielozawodowa"
  },
  {
    "id": "P13",
    "topic": "Nauka zawodu u pracodawcy",
    "group": "branzowa",
    "question": "Co jest szczególnie ważne przy wyborze nauki w klasie wielozawodowej?",
    "answers": [
      "Wybranie przedmiotów rozszerzonych na maturze.",
      "Zadeklarowanie specjalizacji dopiero po zakończeniu szkoły.",
      "Ustalenie praktycznej nauki zawodu u pracodawcy i dopełnienie wymaganych formalności."
    ],
    "correct": 2,
    "hint": "Zastanów się, gdzie uczeń będzie zdobywać praktyczne umiejętności w wybranym zawodzie.",
    "explanation": "W klasie wielozawodowej ważną częścią nauki jest kształcenie praktyczne u pracodawcy.",
    "career": "branzowa-wielozawodowa"
  },
  {
    "id": "P14",
    "topic": "Branża motoryzacyjna",
    "group": "branzowa",
    "question": "Interesujesz się serwisowaniem i naprawą samochodów. Którą część oferty Branżowej Szkoły I stopnia warto sprawdzić?",
    "answers": [
      "Kształcenie wielozawodowe związane z branżą motoryzacyjną.",
      "Kształcenie wielozawodowe związane z Kolejami Dolnośląskimi.",
      "Kształcenie w zawodzie operator obrabiarek skrawających."
    ],
    "correct": 0,
    "hint": "Zwróć uwagę, która oferta współpracuje z branżą samochodową.",
    "explanation": "W ofercie GÓRNICZEJ znajduje się kształcenie wielozawodowe związane z motoryzacją.",
    "career": "branzowa-motoryzacja-koleje"
  },
  {
    "id": "P15",
    "topic": "Koleje Dolnośląskie",
    "group": "branzowa",
    "question": "Który zawód jest związany z ofertą przygotowaną we współpracy z Kolejami Dolnośląskimi?",
    "answers": [
      "Mechanik pojazdów samochodowych.",
      "Mechanik pojazdów kolejowych.",
      "Operator obrabiarek skrawających."
    ],
    "correct": 1,
    "hint": "Pomyśl o pojazdach wykorzystywanych w transporcie szynowym.",
    "explanation": "Oferta związana z Kolejami Dolnośląskimi obejmuje między innymi przygotowanie do pracy przy pojazdach kolejowych.",
    "career": "branzowa-motoryzacja-koleje"
  },
  {
    "id": "P16",
    "topic": "Partnerzy szkoły",
    "group": "szkola",
    "question": "Która firma jest szczególnie związana z górnictwem miedzi w regionie lubińskim?",
    "answers": [
      "Koleje Dolnośląskie.",
      "Przedsiębiorstwa branży motoryzacyjnej.",
      "KGHM Polska Miedź."
    ],
    "correct": 2,
    "hint": "Zastanów się, która z wymienionych firm działa w branży wydobycia i przetwarzania rud miedzi.",
    "explanation": "KGHM Polska Miedź jest jednym z najważniejszych przedsiębiorstw górniczo-hutniczych Zagłębia Miedziowego.",
    "career": "tech-gornik"
  },
  {
    "id": "P17",
    "topic": "Poznaj GÓRNICZĄ",
    "group": "szkola",
    "question": "Czym jest nazwa „GÓRNICZA” w materiałach promujących naszą szkołę?",
    "answers": [
      "Nowym, odrębnym typem szkoły ponadpodstawowej.",
      "Marką nawiązującą do tradycji i tożsamości Zespołu Szkół nr 1 w Lubinie.",
      "Oficjalną nazwą jednego zawodu nauczanego w Technikum."
    ],
    "correct": 1,
    "hint": "GÓRNICZA łączy tradycję szkoły z jej współczesną ofertą.",
    "explanation": "Oficjalna nazwa to Zespół Szkół nr 1 w Lubinie, natomiast GÓRNICZA jest marką promującą szkołę i jej tradycje.",
    "career": null
  },
  {
    "id": "P18",
    "topic": "Wybór szkoły",
    "group": "szkola",
    "question": "W elektronicznym wniosku rekrutacyjnym ustawiasz wybrane szkoły i oddziały w kolejności. Co powinno znaleźć się na pierwszym miejscu?",
    "answers": [
      "Oddział, na którym najbardziej Ci zależy.",
      "Oddział, do którego spodziewasz się najłatwiej dostać.",
      "Oddział, którego nazwa jest pierwsza w kolejności alfabetycznej."
    ],
    "correct": 0,
    "hint": "Kolejność powinna odzwierciedlać Twoje rzeczywiste preferencje.",
    "explanation": "Na pierwszym miejscu należy umieścić najbardziej pożądany oddział, zgodnie z zasadami systemu naboru.",
    "career": null
  },
  {
    "id": "P19",
    "topic": "Zakwalifikowanie do szkoły",
    "group": "szkola",
    "question": "Znalazłeś swoje nazwisko na liście kandydatów zakwalifikowanych. Co to oznacza?",
    "answers": [
      "Zostałeś już ostatecznie przyjęty i nie musisz wykonywać żadnych działań.",
      "Znajdujesz się na liście rezerwowej i musisz rozpocząć rekrutację od początku.",
      "Możesz potwierdzić wolę nauki i dopełnić wymaganych formalności w terminie."
    ],
    "correct": 2,
    "hint": "Zakwalifikowanie i ostateczne przyjęcie nie są tym samym etapem.",
    "explanation": "Po zakwalifikowaniu trzeba potwierdzić wolę nauki i dostarczyć wymagane dokumenty zgodnie z harmonogramem.",
    "career": null
  },
  {
    "id": "P20",
    "topic": "Badania przy nauce zawodu",
    "group": "szkola",
    "question": "Dlaczego kandydat do kształcenia w zawodzie może otrzymać skierowanie na badania medycyny pracy?",
    "answers": [
      "Aby lekarz ocenił, czy nie ma przeciwwskazań zdrowotnych do nauki wybranego zawodu.",
      "Aby uzyskać dodatkowe punkty w postępowaniu rekrutacyjnym.",
      "Aby zastąpić badaniami wyniki egzaminu ósmoklasisty."
    ],
    "correct": 0,
    "hint": "Zwróć uwagę, że różne zawody mogą wiązać się z różnymi warunkami pracy.",
    "explanation": "Badania służą ocenie, czy stan zdrowia pozwala na praktyczną naukę danego zawodu.",
    "career": null
  }
];
