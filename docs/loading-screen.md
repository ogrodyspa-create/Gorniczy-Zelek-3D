# Ekran ładowania

Ekran korzysta bezpośrednio z school-emblem.png, tego samego niezmienionego zasobu co serce Żelka. CSS kadruje przezroczysty margines obrazu, bez rozciągania jego proporcji. Logo ładuje się przed silnikiem; brak nowych bibliotek i fontów sieciowych.

Linia jest wskaźnikiem nieokreślonego postępu — nie pokazuje procentów. Szczegółowe etapy startu pozostają w diagnostyce błędów, a widoczny komunikat to „Ładowanie świata 3D…”. Łańcuch startu i obsługa błędów pozostają zachowane. Animacje wyłączają się przy prefers-reduced-motion i zatrzymują po ukryciu ekranu.

Kontrola: lint i typecheck zaliczone; build Vite z bazą GitHub Pages zaliczony (pozostaje ostrzeżenie wielkości istniejącego pakietu Three.js). Podgląd rzeczywistego startu zapisany w release-check/premium-loading.jpg. Zmiany ograniczone do main.ts, loading.css i niniejszej dokumentacji.
