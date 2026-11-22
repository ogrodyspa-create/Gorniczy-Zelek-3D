# Rejestr źródeł zasobów

Stan: 2026-11-06. Repozytorium jest zapisem wersji roboczej; nie jest potwierdzeniem kompletu praw do wszystkich grafik.

| Zasób | Pochodzenie i warunki |
| --- | --- |
| Jelly Baby, model, solver, scena bazowa | Dostarczony projekt Scott Sun, GPL-3.0-only; LICENSE i oryginalny README zachowane. Źródła modelu w refs, C kernela w scripts/native, generatory w scripts. |
| Drewno, trawa, HDR, oryginalne obrazy i referencje | Przejęte z dostarczonego projektu i istniejącego repo; docs/assets-and-verification.md określa je jako authored. Nie znaleziono osobnego rejestru autorów/licencji grafik. Wymaga potwierdzenia przed publicznym uruchomieniem gry; nie przypisano im wymyślonej licencji CC0. |
| school-emblem.png i logo.png | Grafiki dostarczone/przygotowane podczas prac nad szkolną V2. school-emblem.png pochodzi z przekazanego znaku szkoły, na jego podstawie powstaje relief serca. Uprawnienia do publicznego wykorzystania i redystrybucji znaku wymagają potwierdzenia właściciela. |
| Czako, kask, spawarka i pracownia | Proceduralny kod V2. Czako opracowane z referencji trzy.mp4 użytkowniczki; film nie jest dołączony do tego wydania. Nie pobierano płatnych modeli. |
| Strefa Zagłębia | Proceduralna oprawa stadionu, tekst i kolory; bez oficjalnego herbu i bez deklaracji współpracy. |
| Audio | Synteza Web Audio. Pliki WAV w refs są wejściami referencyjnymi, nie pobieranymi przez grę nagraniami; ich osobne pochodzenie wymaga uzupełnienia. |
| Biblioteki | Three.js MIT, delaunator ISC, robust-predicates Unlicense; pełne teksty w THIRD_PARTY_NOTICES.md. |
| dron-demo.glb | „dron”, horizon man, [model Sketchfab](https://sketchfab.com/3d-models/dron-d2d0be8972a1445da054363e0dd8f58d), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Konwersja spec/gloss do metal/rough, deduplikacja materiałów, zachowane hover i geometria; skala i tor wystawowy w runtime. Szczegóły: docs/drone-demo.md i public/models/DRONE-CREDITS.txt. Bez deklaracji patronatu autora. |

GPL kodu nie jest zezwoleniem na używanie znaków towarowych ani dowodem praw do każdej grafiki. Dalsze potwierdzenia należy dodać do rejestru wraz ze źródłem i zakresem zgody. Nie dołączać referencyjnych filmów ani innych materiałów użytkowniczki spoza V2 bez osobnego polecenia.

Mural V2: public/models/copper-mine-mural.png — grafika dostarczona przez użytkowniczkę 2026-11-08, użyta zgodnie z poleceniem jako mural. Bez zmian pliku, bez pobierania zdjęć KGHM. Autorstwo/licencja zewnętrzna nie została wskazana; nie przypisano CC0. Szyb i plansze zawodów: własna geometria/kod Canvas tej wersji. Szczegóły: docs/workshop-decor.md.

Panorama otoczenia i Cybertarcza (2026-11-13): własny proceduralny kod Canvas/Three.js w panorama.ts i exterior.ts, bez pobieranych fotografii, znaków klubowych lub modeli zewnętrznych. Stylizowana panorama inspirowana Zagłębiem Miedziowym; opis odniesienia architektonicznego i ograniczeń w docs/exterior-demo.md. Kod podlega licencji projektu.

Korekta otoczenia 2026-11-13: copper-belt-landscape.png oraz exterior-earth.png są grafikami wygenerowanymi dla tego projektu, nie fotografiami Lubina/KGHM. Pierwsza jest artystyczną interpretacją krajobrazu regionu, druga teksturą gruntu. Nie zawierają pobranych zdjęć, herbów ani oficjalnych znaków. Źródła użyte wyłącznie do analizy cech regionu i ograniczenia panoramy opisano w docs/exterior-demo.md. Zastępują wcześniejszą rysunkową panoramę Canvas.

Wnętrze premium: public/models/copper-mine-wide.png to dostarczony przez użytkowniczkę plik „Panorama kopalni miedzi z ładowarką.png”, skopiowany bez zmiany pikseli. Kadrowanie odbywa się w mapowaniu materiału. Brak podanej licencji zewnętrznej; nie przypisano CC0. Minerały są własną geometrią proceduralną, inspirowaną opisami mineralogicznymi wskazanymi w docs/interior-premium.md; bez pobranych modeli i fotografii. Referencyjna wizualizacja aranżacji nie jest teksturą w grze.

QR generator: Kazuhiko Arase, MIT, https://github.com/kazuhikoarase/qrcode-generator . Local source src/vendor/qrcode.mjs; license src/vendor/qrcode-LICENSE.txt. Download 2026-11-20; SHA256 EA91D7118A5395289170DA848B7C6758B996163BFBCCF312591AB65A4911B7C0. No external QR service.
