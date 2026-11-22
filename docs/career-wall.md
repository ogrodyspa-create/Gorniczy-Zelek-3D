# Pełna ściana zawodów — V2

Stan sprawdzenia źródeł: 2026-11-21. Wszystkie 14 podstron: HTTP 200. Cztery różne filmy: YouTube oEmbed HTTP 200 i tytuły zgodne z zawodami ZS1. Nie oznacza to pełnego testu odtwarzania w każdej przeglądarce.

| Kafelek / szkoła | Strona szkoły | Film | QR |
|---|---|---|---|
| INFORMATYK — Technikum | [Strona](https://www.zs1.lubin.pl/szkoly/technikum/technik-informatyk) | Nie znaleziono zweryfikowanego filmu dla tej pozycji | [Strona szkoły](https://www.zs1.lubin.pl/szkoly/technikum/technik-informatyk) |
| MECHATRONIK — Technikum | [Strona](https://www.zs1.lubin.pl/szkoly/technikum/technik-mechatronik) | [Film](https://www.youtube.com/watch?v=IC-MsKjjKKE) | [Film](https://www.youtube.com/watch?v=IC-MsKjjKKE) |
| ROBOTYK — Technikum | [Strona](https://www.zs1.lubin.pl/szkoly/technikum/technik-robotyk) | Nie znaleziono zweryfikowanego filmu dla tej pozycji | [Strona szkoły](https://www.zs1.lubin.pl/szkoly/technikum/technik-robotyk) |
| MECHANIK — Technikum | [Strona](https://www.zs1.lubin.pl/szkoly/technikum/technik-mechanik) | [Film](https://www.youtube.com/watch?v=XY96CzWEY1E) | [Film](https://www.youtube.com/watch?v=XY96CzWEY1E) |
| ELEKTRYK — Technikum | [Strona](https://www.zs1.lubin.pl/szkoly/technikum/technik-elektryk) | [Film](https://www.youtube.com/watch?v=woKoXcupPF8) | [Film](https://www.youtube.com/watch?v=woKoXcupPF8) |
| SPAWALNIK — Technikum | [Strona](https://www.zs1.lubin.pl/szkoly/technikum/technik-spawalnictwa) | Nie znaleziono zweryfikowanego filmu dla tej pozycji | [Strona szkoły](https://www.zs1.lubin.pl/szkoly/technikum/technik-spawalnictwa) |
| GÓRNIK — Technikum | [Strona](https://www.zs1.lubin.pl/szkoly/technikum/technik-gornictwa-podziemnego) | [Film](https://www.youtube.com/watch?v=DMUhZT88DR0) | [Film](https://www.youtube.com/watch?v=DMUhZT88DR0) |
| ELEKTRYK — Branżowa Szkoła I stopnia | [Strona](https://www.zs1.lubin.pl/szkoly/branzowa-szkola-i-stopnia/elektryk) | Nie znaleziono zweryfikowanego filmu dla tej pozycji | [Strona szkoły](https://www.zs1.lubin.pl/szkoly/branzowa-szkola-i-stopnia/elektryk) |
| GÓRNIK — Branżowa Szkoła I stopnia | [Strona](https://www.zs1.lubin.pl/szkoly/branzowa-szkola-i-stopnia/gornik-eksploatacji-podziemnej) | Nie znaleziono zweryfikowanego filmu dla tej pozycji | [Strona szkoły](https://www.zs1.lubin.pl/szkoly/branzowa-szkola-i-stopnia/gornik-eksploatacji-podziemnej) |
| ŚLUSARZ — Branżowa Szkoła I stopnia | [Strona](https://www.zs1.lubin.pl/szkoly/branzowa-szkola-i-stopnia/slusarz) | Nie znaleziono zweryfikowanego filmu dla tej pozycji | [Strona szkoły](https://www.zs1.lubin.pl/szkoly/branzowa-szkola-i-stopnia/slusarz) |
| OPERATOR CNC — Branżowa Szkoła I stopnia | [Strona](https://www.zs1.lubin.pl/szkoly/branzowa-szkola-i-stopnia/operator-obrabiarek-skrawajacych) | [Film](https://www.youtube.com/watch?v=XY96CzWEY1E) | [Film](https://www.youtube.com/watch?v=XY96CzWEY1E) |
| KLASA WIELOZAWODOWA — Branżowa Szkoła I stopnia | [Strona](https://www.zs1.lubin.pl/szkoly/branzowa-szkola-i-stopnia/oddzial-wielozawodowy) | Nie znaleziono zweryfikowanego filmu dla tej pozycji | [Strona szkoły](https://www.zs1.lubin.pl/szkoly/branzowa-szkola-i-stopnia/oddzial-wielozawodowy) |
| MOTORYZACJA + KOLEJE DOLNOŚLĄSKIE — Branżowa Szkoła I stopnia | [Strona](https://www.zs1.lubin.pl/szkoly/branzowa-szkola-i-stopnia/wielozawodowa-branza-motoryzacyjna) · [Koleje Dolnośląskie](https://www.zs1.lubin.pl/szkoly/branzowa-szkola-i-stopnia/wielozawodowa-koleje-dolnoslaskie) | Nie znaleziono zweryfikowanego filmu dla tej pozycji | [Strona szkoły](https://www.zs1.lubin.pl/szkoly/branzowa-szkola-i-stopnia/wielozawodowa-branza-motoryzacyjna) |

## Źródła i granice weryfikacji

Link I3qGLSGW6PY występuje w globalnym nagłówku wszystkich stron. Nie przypisano go jako filmu konkretnego zawodu. Informatyk nie miał adresu filmu w zapisanym pilotażu; obecna oficjalna podstrona również nie zawiera dedykowanego odnośnika. Nie zastąpiono go przypadkowym materiałem.

Motoryzacja i Koleje Dolnośląskie pozostają jednym kafelkiem i jedną kartą klasy zgodnie z poleceniem. Szkoła opisuje obszary na dwóch podstronach; karta zawiera oba odnośniki. QR prowadzi do pierwszej strony (motoryzacja). Nie potwierdzamy otwarcia oddziału w kolejnym roku ani gwarancji praktyk.

## Obsługa i architektura

Podejdź do ściany. E wybiera najbliższy cel; aby rozróżnić kafelki umieszczone jeden nad drugim, wskaż kafelek kursorem i naciśnij E albo kliknij. Nadal wymagane jest podejście Żelka. Wspólny manager rozstrzyga odległość względem wyposażenia. Podczas karty gra pozostaje wstrzymana, X/Escape zamyka i przywraca sterowanie.

Dane, ikony, opisy, typ szkoły, typ karty i wszystkie adresy: src/worlds/main/mining/career-content.ts. Mapowanie istniejących płaszczyzn według kolumny szkoły i tekstu: career-targets.ts. Bez zmian geometrii/kolizji. Jeden komponent CareerCard; QR powstaje lokalnie dopiero po kliknięciu, z marginesem 4 modułów. Bez iframe i żądań do zewnętrznych usług podczas otwierania kart.

Kopia pilotażu sprzed rozszerzenia: release-check/career-before-full/. Praca nadal na codex/pilot-zawody, bez commitów, push i publikacji.

## Wyniki kontroli — 21 listopada 2026

W rzeczywistym podglądzie WebGPU otwarto wszystkie 13 kart i sprawdzono tytuły, szkołę oraz zamykanie Escape. Sprawdzono także E, zamknięcie X, blokadę ruchu podczas karty i powrót sterowania. Przetestowano rozwijanie QR strony szkoły i filmu. Konsola podglądu nie zawierała błędów w końcowej kontroli.

12 testów automatycznych: PASS. Lint, typecheck oraz build Vite z bazą /Gorniczy-Zelek-3D/: PASS. Linki 14 podstron szkoły odpowiedziały HTTP 200; cztery unikalne filmy potwierdzono przez metadane YouTube. Nie potwierdzono pełnego odtwarzania filmów ani skanowania QR fizycznym telefonem.

Zrzuty rzeczywistej gry zapisano w release-check: full-sciana.jpg, full-informatyk.jpg, full-mechatronik.jpg, full-gornik.jpg, full-branzowa-elektryk.jpg, full-wielozawodowa.jpg, full-motoryzacja-koleje.jpg, full-qr.jpg.

