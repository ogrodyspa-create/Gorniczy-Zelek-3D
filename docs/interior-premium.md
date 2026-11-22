# Wnętrze premium V2 — 2026-11-13

## Zabezpieczenie i odseparowanie

Kopia źródłowa pozostaje bez zmian: ../Gorniczy-Zelek-3D_v2_dron-demo,
gałąź codex/otoczenie-realizm. Nowy worktree: Gorniczy-Zelek-3D_v2_wnetrze-premium,
gałąź codex/wnetrze-premium. Przeniesiono także niezacommitowane pliki,
a nie tylko HEAD aad06e0. Nie wykonano commitów, push ani publikacji.
Archiwum checkpoint-wnetrze-2026-11-13.zip nie zostało nadpisane.
Podgląd: http://127.0.0.1:5193/?otoczenie=1 (z zachowanym otoczeniem).

## Zakres i geometria

Lewa ściana: mural .855 × .20, środek x=-.458, y=.105, z=.075.
Nowa panorama użytkowniczki ma proporcje 3:1. Mapowanie zachowuje skalę
obu osi; przycina jedynie górę i dół, zamiast rozciągać pojazdy. Skaliste
boki oryginalnej panoramy pokrywają końce ekspozycji. Dwie cienkie listwy
emisyjne i górny profil są bez kolizji. Nie dodano tunelu ani łuków.

Ściana zawodów zachowuje istniejące miejsce .459/.137/.18 i rozmiar .59/.138.
Technikum: 3+2+2 kafelki; szkoła branżowa: 2+2+1+1. Jeden wspólny kafelek
MOTORYZACJA + KOLEJE DOLNOŚLĄSKIE. Wycofano osobne zawody wskazane w zleceniu.
Nazwy firm pozostają osobno na planszy KLASY PATRONACKIE; bez logotypów.

Ekspozytor drona to grafitowa kaseta z niewidocznym mocowaniem i wąską
podświetlaną wnęką na tylnej części prawej ściany. Zewnętrzne z panelu
-0.307..-0.173 nie wchodzi w zakres ściany zawodów (-0.115..0.475).
Punkt lądowania przesunięto z x=.420 na .410, zachowując y=.163 i z=-.240.
Pozostawiono algorytm 18-sekundowego lotu i lokalną animację hover.
Przesunięcie daje prześwit między wirnikami a podświetlanym panelem.

Gabloty: te same dwie konstrukcje i półki, bez zmian kolizji. Zastąpiono
12 kulistych brył modelami skały macierzystej ze skupieniami minerałów.
Wszystkie okazy razem mają 2238 trójkątów. Chalkozyn jest ołowianoszary,
bornit brązowo-miedziany z oszczędnym niebieskofioletowym nalotem,
chalkopiryt mosiężnożółty. Są to modele interpretacyjne, nie skany okazów.
Dodano podpisy i delikatne szyby frontowe; użyto istniejącego oświetlenia.
Referencje mineralogiczne:
https://www.mindat.org/min-962.html
https://www.mindat.org/min-727.html
https://dnr.mo.gov/document-search/copper-pub2894
Nie wykorzystano fotografii z tych źródeł jako tekstur.

Stół nakryć: zmiana wyłącznie koloru, metaliczności i szorstkości blatu.
Wymiary, położenie, kolizje i interakcje bez zmian. Brak nowych lamp i
postprocessingu. Otoczenie zewnętrzne skopiowano bez zmian.

## Sprawdzenia

Lint i typecheck PASS. Produkcyjny build Pages PASS (bez publikacji).
12/12 testów PASS: treść zawodów, wymiary minerałów, tor i model drona,
nakrycia, world-travel, kolizje portalu, trampolina, huśtawka, łóżko,
test architektury wydajności. Test CPU nie jest pomiarem FPS przeglądarki.
Pełny verify-physics nie był obchodzony ani zmieniany; wcześniejszy problem
surowej sumy CRLF/LF pliku referencyjnego pozostaje odrębną kwestią.

## Kontrola podglądu — 2026-11-14

Uruchomiono lokalny podgląd na porcie 5193. Sprawdzono ruch WASD,
zdjęcie czaka, czytelność tablicy zawodów i podpisów okazów, proporcje muralu.
Dwa pokazy drona zakończyły się powrotem na półkę. Zaobserwowano rozruch,
start pionowy i przelot; interfejs potwierdził zakończenie. Konsola: brak
zarejestrowanych błędów. Nie wykonano pomiaru FPS ani pełnego ręcznego
przejścia przez wszystkie portale w tej kontroli.

Zrzuty w release-check/: wnetrze.jpg, mural.jpg, zawody.jpg, mineraly.jpg,
dron-polka.jpg, dron-start.jpg, dron-lot.jpg, dron-przelot.jpg, dron-powrot.jpg.
Gabloty nadal prezentują lekkie, kanciaste modele interpretacyjne; nie są
fotorealistycznymi skanami. Ocena estetyczna należy do użytkowniczki.

Ponownie PASS: lint, typecheck, 5 testów wnętrza/drona i produkcyjny build
z bazą /Gorniczy-Zelek-3D/. npm.cmd nie jest dostępne w PATH tej sesji,
więc uruchomiono bezpośrednio te same lokalne narzędzia przez node.
Porównanie sum potwierdziło brak zmian otoczenia, sterowania i world-travel.
Bez commitów, push i publikacji.
## Korekta proporcji ścian — 2026-11-14

Obie ściany boczne: wysokość .252 zamiast .210 (+20%), środek y=.126.
Główna ściana pozostaje .310. Górne grafitowe belki .023 × .012 × .89
oraz miedziana linia na y=.238 spinają ekspozycje bez dodawania dachu.
Istniejące kolizje ścian dostosowano wyłącznie do nowej wysokości.
Mural .855 × .218, środek y=.119: dolna krawędź .010, górna .228;
proporcjonalne mapowanie z pionowym kadrowaniem pozostaje bez deformacji.
Tablica zawodów .59 × .154, środek y=.145, z zachowanymi nazwami i układem.
Większy nagłówek i pas ponad tablicą zapewniają odstęp od belki.
Kaseta drona ma wyższy panel, miedziane zwieńczenie i cienką dolną okładzinę.
Półka, punkt lądowania, animacja i lot pozostają na swoich współrzędnych.
Kopie trzech plików sprzed korekty: release-check/przed-podniesieniem-scian/.

Kontrola korekty: lint, typecheck, build i testy wnętrza/drona PASS. Podgląd bez błędów konsoli; zapisano cztery zrzuty sciany-*.jpg w release-check. Nie zmieniono układu mebli ani mechaniki; bez publikacji i commitów.
## Ściana zawodów: mozaika i typografia

career-exhibition.ts zastępuje jednolitą planszę przestrzennymi panelami.
Układ TECHNIKUM 3+2+2, BRANŻOWA 2+2+1+1 pozostaje źródłem danych CAREER_ROWS.
Materiały czterech grup ram i paneli są scalone geometrycznie, bez nowych lamp.
Każdy napis korzysta z CanvasTexture o proporcjach swojej płaszczyzny.
Wysokość geometrii uwzględnia zaokrąglenie wymiaru canvasa do pełnych pikseli,
więc światowa skala piksela w X i Y jest identyczna. Arial/sans-serif, pomiar
measureText i proporcjonalne zmniejszenie fontu; fillText bez maxWidth.
Dłuższe etykiety mają dwie linie. Test regresyjny sprawdza izotropię mapowania.
Poprzednia wersja używała stałego canvasa 1536x160 z różnymi proporcjami
płaszczyzn; powodowało to deformację liter niezależną od perspektywy kamery.

Przed pilną korektą ściany wykonano już nadproże muralu i poprawę gablot
w ramach wcześniejszego zlecenia. Po pilnym poleceniu nie zmieniano muralu,
drona ani otoczenia. Dalsze prace dotyczą wyłącznie ściany zawodów.
Lint, typecheck, build Pages i 6 testów wnętrza/drona: PASS.
