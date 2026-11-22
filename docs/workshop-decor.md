# Aranżacja ścian V2

Wariant lokalny codex/dron-demo. Dekoracje są niezależną grupą w worlds.home;
znikają razem z pracownią podczas przechodzenia przez portal. Żaden element
nie rejestruje kolizji ani nie zmienia kamery, wymiarów pokoju lub mebli.

Prawa ściana: plansza zawodów 0,59 × 0,138, środek (0,459; 0,137; 0,18).
Canvas 2560 × 600 zachowuje polskie znaki i dokładny układ 7+8 zawodów.
To jedna tekstura zamiast kilkunastu świateł i osobnych materiałów. Nagłówki
nie są powtarzane w kafelkach. Odbiór tekstu zależy od kąta oglądania ściany.

Półka drona przesunięta do tylnego narożnika: punkt startu
(0,420; 0,163; -0,240). Jej przednia krawędź w osi z kończy się na -0,169,
a plansza zawodów zaczyna na -0,115. Pozostaje odstęp 0,054.
Amplituda lotu w z wynosi 0,045, aby cała obwiednia mieściła się przed
tylną ścianą. Spawalnia i gabloty znajdują się niżej niż dron. Pokaz nie
jest autonomicznym systemem omijania poruszającego się Żelka.

Oznaczenia patronackie są na tylnej ścianie po prawej stronie szyldu szkoły:
0,174 × 0,078, środek (0,322; 0,211; -0,318). Nazwy podano zgodnie
z poleceniem użytkowniczki; nie dołączono oficjalnych logotypów.

Mural: dostarczony przez użytkowniczkę „Podziemna głębia kopalni miedzi.png”,
skopiowany bez zmian do public/models/copper-mine-mural.png. Proporcje
1672:941 zachowane na płaskiej powierzchni 0,332 × 0,187 po lewej stronie.
Nie jest to dokumentacyjna fotografia konkretnego wyrobiska ani tunel 3D.
Miedziany detal obramowania nie zmienia fizycznej ściany. Oryginał pozostaje
w Downloads. Nie skopiowano fotografii z internetu do aplikacji.

Materiały odniesienia: oficjalny opis ZG Lubin
https://kghm.com/en/our-business/mining-and-enrichment/lubin
(eksploatacja komorowo-filarowa, zmienna miąższość pokładu), galeria
https://media.kghm.com/en/photos (podgaleria górnictwa niedostępna dla
narzędzia), wyszukanie zdjęć wyrobisk KGHM z ładowarkami. Ostateczna
kompozycja wynika z późniejszego polecenia użycia dostarczonej grafiki.
Nie przypisano jej licencji fotografii KGHM ani nie zadeklarowano nowego autorstwa.

Szyb to lekka, autorska dekoracyjna konstrukcja kratownicowa poza pokojem,
z podporami, pomostem i kołami linowymi. Nie odwzorowuje konkretnego szybu
1:1. Nie dodaje mapy, fizyki ani świateł. Sylwetka korzysta z perspektywy
i istniejącej mgły sceny.

Zmiany: decor.ts, drone.ts, drone-flight.ts, runtime.ts, style.css,
verify-drone.mjs, zasób muralu i dokumentacja źródeł. Mobilny WebGPU
w pierwotnym worktree nie jest częścią tej zmiany.

Aktualizacja 2026-11-13 w odseparowanej kopii wnętrza: aktualny układ kafelków,
szeroki mural i dane w docs/interior-premium.md zastępują wcześniejsze wymiary
oraz listę branżowych zawodów z tego dokumentu.
