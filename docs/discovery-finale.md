# Finał misji Odkrywca Górniczej

## Kontrola banku — 23 listopada 2026

Zachowano dosłownie 20 pytań, odpowiedzi, klucz, podpowiedzi i wyjaśnienia użytkowniczki. Nie stwierdzono błędu w kluczu. P01–P15 porównano z opisami 14 podstron oferty szkoły (wspólny kafelek transportowy korzysta z dwóch stron). P16 odpowiada regionalnej działalności KGHM; P17 pozostaje opisem marki szkoły. P18–P20 są zgodne z §1 i §4 aktualnie opublikowanego regulaminu 2026/2027. Treści nie zawierają terminów rekrutacji, które wymagałyby corocznej aktualizacji. Przed użyciem w następnej kampanii należy ponownie sprawdzić ofertę.

Źródła:
- https://www.zs1.lubin.pl/
- https://www.zs1.lubin.pl/szkoly/rekrutacja/regulamin
- https://www.zs1.lubin.pl/szkoly/branzowa-szkola-i-stopnia/oddzial-wielozawodowy
- https://www.zs1.lubin.pl/szkoly/branzowa-szkola-i-stopnia/wielozawodowa-koleje-dolnoslaskie
- https://www.zs1.lubin.pl/szkoly/technikum/technik-spawalnictwa
- Pozostałe adresy przypisane do istniejących kart: career-content.ts; lokalny materiał kontrolny: release-check/school-links.json.

## Etapy i zapis

Pierwsze wyróżnienie przy 3 odkryciach nie kończy misji. Od tej chwili HUD pokazuje X/13. Trzynaste odkrycie wyświetla zaproszenie do finału; samo otwarcie zaproszenia nie losuje zestawu. Dopiero przycisk rozpoczęcia tworzy zestaw 10 różnych pytań: 4 Technikum, 4 Branżowa, 2 szkoła/rekrutacja. Fisher–Yates tasuje pytania i odpowiedzi, klucz pozostaje związany z indeksem oryginalnej odpowiedzi, nie literą na ekranie.

Ten sam klucz localStorage gornicza.discovery.v1 przechowuje format version:2. Starszy format version:1 jest odczytywany bez utraty odkryć. Zapis zawiera ID odkryć, aktywność misji oraz zestaw, kolejność odpowiedzi, pozycję quizu, zaliczenie bieżącego pytania i licznik błędów bieżącego pytania ograniczony do 2. Brak danych osobowych, historii odpowiedzi, czasu, analityki lub transmisji. Niepoprawny zapis quizu jest odrzucany bez utraty odkryć. Samo zamknięcie okna nie zeruje postępu. Reset usuwa odkrycia i finał po potwierdzeniu. Powtórzenie ukończonego finału losuje nowy zestaw bez usuwania 13 odkryć.

Błąd nie zalicza pytania; pokazuje tylko podpowiedź. Po drugim błędzie można otworzyć właściwą istniejącą kartę, a następnie wrócić do tego samego pytania. Dla pytań ogólnych dostępny jest odnośnik do szkoły/regulaminu. Poprawna odpowiedź odsłania wyjaśnienie i przycisk następnego pytania. Ostatni przycisk otwiera finał po 10 poprawnych odpowiedziach.

## Wyróżnienie

Medal i jednorazowe 22 elementy konfetti korzystają z CSS; ograniczony ruch wyłącza animacje. PNG 1080×1440 jest generowany na żądanie przez Canvas 2D, bez sieci, danych ucznia i zmiany szkolnego logo. To lokalne wyróżnienie edukacyjne, nie weryfikowalny certyfikat ani dowód uprawniający automatycznie do nagrody. Komunikat akcji upominkowej jest przygotowany w discovery-award.ts, lecz GIFT_CAMPAIGN.enabled pozostaje false do zatwierdzenia przez szkołę.

Nie zmieniono kafelków, ich geometrii, oferty, fizyki, portali ani sceny. Dodano jedynie callback ponownego otwarcia karty; blokada sterowania nadal korzysta ze wspólnego stanu istniejących okien.

## Weryfikacja automatyczna

17/17 testów regresyjnych PASS (misja, 13 kart, geometria ekspozycji, podróże przez portale i wyposażenie). Testy misji obejmują migrację formatu v1, blokadę finału przed 13/13, 200 losowań 4+4+2, unikatowość pytań, wszystkie permutacje odpowiedzi, błąd bez zaliczenia i bez wyjaśnienia, poprawę, zapis przed i po poprawnej odpowiedzi, 10/10, ponowienie quizu bez resetu odkryć oraz reset z potwierdzeniem. Lint i typecheck PASS. Build Vite dla /Gorniczy-Zelek-3D/ PASS, 153 moduły; dotychczasowe ostrzeżenie o rozmiarze Three.js pozostaje. Brak nowych zależności.
