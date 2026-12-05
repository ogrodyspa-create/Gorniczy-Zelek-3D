# Odkrywca Górniczej

Dobrowolna misja korzysta z istniejących 13 identyfikatorów Career. Samo otwarcie karty nie zalicza odkrycia. Przycisk w karcie zapisuje unikatowy identyfikator, trzeci pokazuje wyróżnienie jeden raz w danym przebiegu; dalsze odkrycia zwiększają licznik do 13. Elektryk i Górnik mają różne identyfikatory dla obu typów szkół.

DiscoveryState nie zależy od DOM. Klucz localStorage gornicza.discovery.v1 zawiera wyłącznie wersję formatu, flagę rozpoczęcia i listę identyfikatorów. Nie ma nazwisk, czasów, historii oglądania ani żądań sieciowych. Uszkodzony zapis jest bezpiecznie odrzucany; brak dostępu do storage pozwala grać w pamięci. Reset wymaga potwierdzenia w oknie misji i usuwa tylko ten klucz.

DiscoveryMission zarządza małym przyciskiem, segmentami postępu, instrukcją i wyróżnieniem. CareerCard otrzymuje jedynie opcjonalną dekorację na końcu treści. CareerPilot agreguje stan obu okien; runtime czyści wejścia i wstrzymuje grę tak samo jak wcześniej przy karcie. Zamykanie przez X/Escape przywraca sterowanie. Brak zmian shaderów, geometrii, kolizji i solvera; brak pracy misji w pętli renderowania, nowych zależności lub usług. Medal jest dekoracją CSS, nie przeróbką znaku szkoły. Animacja respektuje prefers-reduced-motion.

## Weryfikacja istniejących kart przed implementacją

22 listopada 2026: 7 dotychczasowych testów kart PASS (13 kart, typy szkół, treści, linki, QR, zamykanie, mapowanie istniejących kafli i wybór E). Wszystkie 14 podstron szkoły zwróciło HTTP 200. Cztery unikatowe filmy potwierdzone przez YouTube oEmbed; dedykowane linki nadal obecne na podstronach szkoły. Nie zmieniano adresów ani treści. Nie jest to potwierdzenie odtwarzania całych nagrań lub skanowania fizycznym telefonem.

## Testy misji

scripts/verify-discovery-mission.mjs sprawdza wszystkie 13 odkryć, blokadę duplikatów, jednorazową nagrodę, kontynuację, odtworzenie z zapisu, osobne ID obu szkół, zły format danych, blokadę storage, rzeczywisty komponent DOM, Escape oraz potwierdzenie/anulowanie resetu.

## Wyniki kontroli końcowej

Lint i typecheck: PASS. Build Vite z bazą /Gorniczy-Zelek-3D/: PASS. Zestaw regresyjny misji, kart zawodów, wnętrza, podróży i wyposażenia: 15/15 PASS. Pozostaje dotychczasowe ostrzeżenie o rozmiarze pakietu Three.js.

W rzeczywistej grze sprawdzono rozpoczęcie, odkrycia 1/3 i 2/3, wyróżnienie przy trzecim, czwarte odkrycie bez kolejnego wyróżnienia, ponowne otwarcie odkrytej karty, QR, Escape i blokadę ruchu podczas karty. Ręczna ścieżka obejmowała cztery kafelki szkoły branżowej; automatyczna wszystkie 13. Zrzuty: release-check/mission-start.jpg, mission-1.jpg, mission-2.jpg, mission-award.jpg, mission-complete.jpg. Nie wykonywano pomiaru FPS ani skanowania QR fizycznym telefonem.

23 listopada 2026: po ponownym uruchomieniu serwera i gry przeglądarka odtworzyła 3/3 oraz 4/13. Reset wykonany przez okno misji i osobne potwierdzenie przywrócił instrukcję rozpoczęcia. Konsola nowej sesji bez błędów. Podgląd pozostawiony na ekranie rozpoczęcia, z wyzerowanym postępem testowym. Serwer Vite uruchomiony na 127.0.0.1:5194 poza piaskownicą po zgodzie; bez zmiany kodu, zapory i publikacji.

Dalsze etapy 3/13 → 13/13 → quiz → PNG opisuje discovery-finale.md. Format zapisu rozszerzono do version:2 z migracją dotychczasowych odkryć.
