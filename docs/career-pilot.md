> Dokument historyczny pilotażu trzech kart. Aktualny opis pełnej ściany: [career-wall.md](career-wall.md).

# Pilotaż interaktywnej ściany zawodów

Kopia Gorniczy-Zelek-3D_v2_pilot-zawody, gałąź codex/pilot-zawody. Przeniesiono
bieżące pliki z codex/wnetrze-premium, także niezacommitowane. Źródłowa kopia
pozostaje bez zmian. Lokalny podgląd: http://127.0.0.1:5194/?otoczenie=1.

Treść, identyfikatory kafelków, ikony i youtube: src/worlds/main/mining/career-content.ts.
Trzy pozycje TECHNIKUM: INFORMATYK, MECHATRONIK, GÓRNIK. Wszystkie youtube są puste.
Adres musi być HTTPS do youtube.com/watch, /shorts, /embed lub youtu.be z identyfikatorem
11-znakowym. Normalizacja usuwa śledzące parametry. Nie potwierdza istnienia filmu.
Przycisk i QR korzystają z tego samego znormalizowanego adresu. Brak iframe, analityki,
ciasteczek i żądań do YouTube przed świadomym otwarciem filmu w nowej karcie.
QR ma 4 moduły marginesu, korekcję M i 208px w interfejsie.

CareerPilot jest jednym Facility. Korzysta z istniejącego wyboru minimum odległości,
nie dodaje własnego nasłuchiwania E. Bierze współrzędne istniejących napisów TECHNIKUM.
Dystans liczony na podłodze, maksymalnie .16, tylko od wewnętrznej strony ściany.
Najbliższy aktywny sprzęt zachowuje pierwszeństwo zgodnie z dotychczasową architekturą.
Kliknięcie wymaga bliskości kafelka; ruch myszy >6px nie otwiera karty. Kliknięcie przez
Żelka nie przechwytuje jego chwytania. Pozostałe kafelki są nieaktywne.

Natywny dialog modalny zapewnia izolację wskaźnika i fokusu. Przechwyt klawiszy działa
wyłącznie podczas otwarcia. Otwarcie/zamknięcie czyści istniejący stan klawiszy i chwytu.
Pętla symulacji podczas karty jest wstrzymana; solver i kolizje pozostają bez zmian.

QR: lokalna kopia qrcode-generator, Kazuhiko Arase, MIT.
Źródło: https://github.com/kazuhikoarase/qrcode-generator
Plik: js/dist/qrcode.mjs, pobrany 2026-11-20. Licencja: src/vendor/qrcode-LICENSE.txt.
Oryginalny plik vendora nie jest przepisywany ani lintowany regułami aplikacji.
## Wyniki weryfikacji — 2026-11-21

- Lint i typecheck: PASS.
- Build z bazą /Gorniczy-Zelek-3D/: PASS; pozostaje ostrzeżenie o wielkości istniejącego pakietu Three.js.
- 10 testów: 5 pilotażu, 3 wnętrza, 1 podróży między światami, 1 wyposażenia — PASS.
- Rzeczywisty podgląd WebGPU: podejście do ściany, komunikat, E dla wszystkich trzech kart,
  kliknięcie Mechatronika, zamknięcie X/Escape, blokada ruchu podczas karty oraz powrót
  do sterowania i zmiana czaka na kask — sprawdzone. Konsola bez błędów.
- Nie wykonywano pełnej ręcznej powtórki wszystkich portali i urządzeń.
- Zrzuty: release-check/pilot-przy-scianie.jpg, pilot-informatyk.jpg,
  pilot-mechatronik.jpg, pilot-gornik.jpg.
- QR: sprawdzono generowanie i strukturę macierzy; skanowanie telefonem i otwarcie
  docelowego filmu wymagają rzeczywistych adresów, których jeszcze nie podano.
- Bez publikacji, push i commitów. Pliki istniejącej ściany, dekoracji, warsztatu,
  drona, jego lotu, panoramy, Cybertarczy i sterowania są zgodne z kopią źródłową.

