# Demonstracja drona w V2

Praca lokalna na codex/dron-demo, osobnym worktree opartym na develop-dron.
Nie wymaga zmian solvera ani istniejących kolizji i mebli. Start następuje
wyłącznie po naciśnięciu przycisku. Pokaz trwa 18 sekund czasu animacji;
opuszczenie pracowni lub reset odkłada drona na półkę i zatrzymuje pokaz.

Półka przy prawej ścianie nad strefą spawania ma stalowe wsporniki,
grafitowy blat, miedziane obrzeże i listwę emisyjną. Nie dodaje kosztownej
lampy ani osobnego systemu fizyki. Tor biegnie wysoko po prawej stronie,
poza obrysem łóżka, huśtawki i portalu. Nie symuluje kolizji z rzucanym
Żelkiem; nie jest to autonomiczny system unikania przeszkód.

## Model i przygotowanie

Oryginał użytkowniczki pozostaje niezmieniony. Model horizon man:
https://sketchfab.com/3d-models/dron-d2d0be8972a1445da054363e0dd8f58d
Licencja CC BY 4.0: https://creativecommons.org/licenses/by/4.0/
Pełne przypisanie i opis zmian są w interfejsie oraz models/DRONE-CREDITS.txt.

Oryginał zawiera 83 712 trójkątów, 77 siatek, 88 kości, cztery tekstury
1024×1024 i animacje hover, exploded_view, step_by_step. Three r185 nie
obsługuje wymaganej przez niego KHR_materials_pbrSpecularGlossiness.
Skrypt prepare-drone.mjs konwertuje tekstury do przybliżonego PBR metal/rough,
scala identyczne definicje materiałów i zachowuje tylko hover. Nie redukuje
geometrii. Plik zmniejsza się z 10 328 856 do 7 686 888 bajtów.

Animacja hover (8,83 s) zawiera cztery animowane wirniki i globalny ruch
modelu. W runtime globalne ścieżki Center są pomijane: lokalna animacja riggu
pracuje razem z niezależnym, gładkim torem wystawowym. Prędkość miksera
narasta przy rozruchu i opada po lądowaniu. Nie jest animowany nieruchomy
model na półce. Przybliżenie materiału wymaga wizualnej akceptacji.

## Weryfikacja

Test verify-drone.mjs sprawdza start/powrót, obwiednię toru, odczyt rzeczywistego
GLB, animowane granice szkieletu i komplet przypisania. Test odczytu GLB
stosuje zastępcze tekstury, więc nie zastępuje oględzin w WebGPU.
Podgląd WebGPU na komputerze potwierdził renderowanie i pełny cykl lotu.
Nie przeprowadzono pomiaru FPS na różnych kartach ani testu Androida.
Model nadal ma 77 siatek: współdzielony materiał nie oznacza jednego draw call.

Uruchomienie: node node_modules/vite/bin/vite.js --host 127.0.0.1 --port 5189
Test drona: node --experimental-strip-types --test scripts/verify-drone.mjs
Build Pages służy wyłącznie weryfikacji; niczego nie publikuje.

Aktualizacja aranżacji: półka jest teraz w tylnym narożniku przy spawalni, z=-0,240; zakres lotu w z ±0,045. Panel zastąpiono małym przyciskiem Uruchom drona i zwijaną sekcją Autorzy i licencje. Bieżący podgląd na porcie 5190. Układ opisuje workshop-decor.md.

Wariant wnętrza premium 2026-11-13: punkt lądowania x=.410, y=.163, z=-.240;
kaseta z podświetlanym panelem zastępuje wspornikową półkę. Tor lotu zachowuje
przebieg względem punktu startu; szczegóły w docs/interior-premium.md.
