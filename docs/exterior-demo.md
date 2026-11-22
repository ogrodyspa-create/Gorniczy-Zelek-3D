# Otoczenie V2 — korekta realizmu, 2026-11-13

Gałąź lokalna: codex/otoczenie-realizm. Bez commitów, push i publikacji.
Punkt kontrolny sprzed korekty: ../checkpoint-otoczenie-przed-korekta-2026-11-13/.
Wcześniejsze archiwum samego wnętrza pozostaje bez zmian.
Podgląd: http://127.0.0.1:5190/?otoczenie=1

## Panorama i referencje

Poprzednie trzy rysunkowe półcylindry obejmowały tylko 180 stopni za pracownią.
Nowe tło jest otwartą od góry i dołu powierzchnią cylindryczną 360 stopni,
radius 8, bez kolizji i bez zmiany obszaru gry. Mapa krajobrazu ma cztery
naprzemiennie odbite segmenty; to kompromis pamięci, widoczny jako powtórzenie
krajobrazu przy pełnym obrocie. Dolna krawędź zanika w terenie. Materiał tła
nie korzysta z gęstej mgły sceny; mgła i oświetlenie pracowni są nietknięte.

Grafika wygenerowana specjalnie do projektu na podstawie cech krajobrazu
regionu: mieszkalne bloki, dojrzałe drzewa, hale i wieże wyciągowe. Nie jest
fotografią konkretnego miejsca, planem miasta ani dokładną rekonstrukcją kopalni.
Nie dodano niezweryfikowanych zabytków. Nie kopiowano cudzych zdjęć do gry.
Referencje analityczne:
- https://kghm.com/en/our-business/mining-and-enrichment/lubin
- https://www.lubin.pl/kamery/
- https://www.radiowroclaw.pl/articles/view/107556/To-najwiekszy-dolnoslaski-koncern-KGHM-obchodzi-60-urodziny

## Podłoże

Osobna płaska powierzchnia wizualna z wycięciem na pracownię:
x od -0,47 do 0,47; z od -0,365 do 0,515. Wnętrze nadal renderuje oryginalne
drewno. Zewnętrzna mapa przedstawia przygaszoną trawę, ziemię i drobny żwir.
Nie dodano kolizji, wysokości terenu ani ograniczeń chodzenia. Zachowano
odbiornik cienia Żelka i kaustyki przez istniejący CausticReceivers.
Materiał jest szorstki, bez lakieru drewna. Granica materiału znajduje się pod
istniejącą obwódką pracowni, a nie na osobnym prostokątnym placu.

## Cybertarcza

Położenie, promień aktywacji i trzy plansze prezentacji pozostają bez zmian.
Tarcza ma niewielką grubość, dwie świetlne krawędzie, obwody w różnych
płaszczyznach, animowane punkty i trzy obracające się łuki. Mały stalowy
projektor i tabliczka u podstawy zastępują duże napisy. Bez nowych lamp,
cieni i dodatkowego postprocessingu; przybliżenie wzmacnia emisję wizualną.

## Weryfikacja i ograniczenia

Lint, typecheck, test wycięcia podłoża, testy zbliżenia Cybertarczy, toru i
modelu drona oraz round-trip world-travel są uruchamiane dla tej wersji.
Wyniki kontroli przeglądarkowej i zrzuty są uzupełniane po uruchomieniu WebGPU.
Nie zmieniono oryginalnego solvera. Wcześniejszy pełny verify-physics ma
znany problem porównania surowego SHA256 referencji CRLF z manifestem LF;
nie obchodzono go w tym zadaniu.

Dwie nowe mapy mają łącznie około 16 MiB pamięci RGBA z mipmapami (bez
pozostałych zasobów gry). Nie ma animowanego Canvas ani generacji tekstur w
pętli. Dodatkowa warstwa gruntu zwiększa koszt wypełniania pikseli; nie należy
utożsamiać małej liczby trójkątów z gwarancją identycznego FPS na każdym GPU.

Wyniki korekty: lint PASS, typecheck PASS, build:pages PASS, 7/7 testów PASS.
Próba w przeglądarce: zwykły dystans kamery (bez oddalania zoomem), wyjście
przez próg przez przeciągnięcie, chód po ziemi, cień Żelka, obrót kamery na
przeciwną stronę, podejście do tarczy, otwarcie prezentacji i powrót — sprawdzone.
Przy pełnym obrocie nie ma pustej połowy horyzontu. Nowa panorama nie jest
fotografią Lubina i powtarza segmenty w lustrzanym układzie.
Sumy plików src/physics, drone.ts, drone-flight.ts, decor.ts, workshop.ts,
travel.ts, table.ts i input.ts są identyczne z punktem kontrolnym.
Nie wykonano ilościowego porównania FPS na docelowym GPU; nie deklarujemy
na tej podstawie braku jakiegokolwiek wpływu na wydajność.

Końcowy podgląd po poprawieniu kolejności rysowania: tarcza pozostaje cała
na tle horyzontu także z większej odległości. Konsola: brak błędów.
Zrzuty: release-check/korekta-przed-pracownia.jpg,
korekta-po-obrocie.jpg, korekta-cybertarcza.jpg, korekta-z-dystansu.jpg.
Pierwsze trzy wykonano bez oddalania zoomem, ostatni pokazuje szerszy widok.
Lista zmienionych plików względem punktu kontrolnego:
release-check/korekta-zmienione-pliki.txt.
