# Architektura EMPYREAN Motorsport Lab

## P0 · Biuro projektu 2D

**Decyzja architektoniczna 001.** Biuro 2D należy do fundamentu EMPYREAN (P0) i wspiera zespoły przez wszystkie [etapy P0–P8](index.html). Służy do planowania, odbioru pracy i prognozowania terminów. Działa lokalnie na komputerze prowadzącego projekt. Użytkownik FLUX lub VORTEX może korzystać z kreatora niezależnie od dostępności biura, usług AI i GPU.

**Status.** Istnieje lokalny prototyp 0.1 dla pilotażu BMW E46. Repozytorium przechowuje opis decyzji, widok referencyjny i plan startowy. Prototyp jest dostarczany w oddzielnym pakiecie lokalnym. Bieżące dane prowadzącego są zapisywane w przeglądarce. Integracje z przyszłymi modułami i automatyzacja raportowania należą do planu rozwoju.

![Biuro EMPYREAN z pokojami zespołów Produkt, Platforma, Geometria i Jakość](docs/biuro/biuro-2d.png)

### Granice odpowiedzialności

| Obszar | Odpowiedzialność | Powiązanie z biurem |
| --- | --- | --- |
| Biuro 2D · P0 | Karty pracy, zależności, czas, blokady, dowody odbioru, raporty i prognozy | Właściciel zmienia stan kart. Pokoje odzwierciedlają ten stan. |
| Git i testy | Wersje kodu i powtarzalne wyniki kontroli | Identyfikator zmiany i wynik testu mogą stanowić dowód na karcie. |
| NEXUS · P1 | Docelowy rejestr pojazdów, miejsc, części i rewizji | Docelowo karta pracy wskazuje identyfikator części i jej rewizję. |
| ECHO Lite i CODEX · P1 | Pochodzenie pomiarów oraz dokumentacja części | Odbiór wymaga wykazania, jakiej rewizji dotyczy pomiar i karta części. |
| FLUX i VORTEX · P2 | Generowanie geometrii i plików do druku | Istniejące kreatory dostarczają przykłady do testów. Ich dalsza integracja należy do P2. |

Biuro odpowiada na pytanie, które zadania odebrano. NEXUS ma wskazywać, jaką wersję części zaprojektowano. Odbiór zadania programistycznego nie potwierdza dopasowania fizycznego ani bezpieczeństwa części.

### Przepływ danych w prototypie

```mermaid
flowchart LR
    W["Właściciel projektu"] -->|wybór i odbiór zadań| B["Biuro 2D"]
    B <-->|stan 16 kart| D["Pamięć przeglądarki"]
    B <-->|eksport i import| J["Lokalna kopia JSON"]
    B -->|eksport| R["Raport Markdown"]
    B <-->|opcjonalne HTTP na 127.0.0.1| S["Serwer lokalny"]
    G["Lokalny Git i nvidia-smi"] -->|odczyt| S
    S <-->|raport na żądanie i sugestia| O["Ollama"]
    W <-->|ręcznie wybrany kontekst i wynik| A["ChatGPT, Codex i Claude Code"]
```

Widok 2D i lista zadań korzystają z tych samych kart. Kliknięcie pokoju otwiera listę zespołu. Animacja sygnalizuje wpisany stan. Uruchomienie biura nie uruchamia agentów ani nie nadaje im prawa do zmiany kodu lub publikacji.

### Zespoły i odbiór

Cztery zespoły to cztery zakresy odpowiedzialności, które na początku może prowadzić jedna osoba wspierana przez AI.

| Pokój | Prowadzenie i narzędzia | Wynik do odbioru |
| --- | --- | --- |
| Produkt | Właściciel i ChatGPT | Zakres pilotażu, kryteria, demonstracja i decyzja o wydaniu |
| Platforma | Codex, przegląd przez Claude Code | Format NEXUS, zapis i odczyt rewizji, karta części CODEX |
| Geometria | Claude Code, przegląd przez Codex, pomiary właściciela | Wzorzec FLUX, źródło wymiarów, porównanie rewizji i model 3D |
| Jakość | Właściciel, niezależny recenzent AI, skrypty i Ollama | Wyniki testów, blokady, ryzyka oraz rekomendacja kolejnego kroku |

CODEX jest modułem dokumentacji EMPYREAN. Codex jest narzędziem programistycznym.

1. Właściciel wybiera kartę po odbiorze wszystkich jej poprzedników. Limit pilotażu wynosi dwa zadania jednocześnie w stanie **W toku**.
2. Wykonawca otrzymuje zakres i kryterium odbioru. Zmiany kodu powstają na osobnych gałęziach. Niezależny recenzent sprawdza różnice i wyniki testów.
3. Zwykła ścieżka to **W planie → W toku → Do odbioru → Gotowe**. Przy blokadzie zapisuje się przyczynę i kolejny krok. Status **Gotowe** wymaga ręcznego odbioru oraz dowodu, np. identyfikatora zmiany i wyniku próby.
4. Właściciel podejmuje decyzję o wydaniu oddzielnie. Commit, sugestia modelu ani ruch postaci w biurze nie zamykają zadania.

### Kontrakt lokalny i ochrona danych

- **Tryb plikowy.** `Biuro.html` działa bez serwera. Stan trafia do `localStorage` pod kluczem `EMPYREAN-E46-v1`. Kopia JSON zawiera wersję, tygodniową dostępność i 16 wierszy w kolejności E01–E16. Wiersz zawiera status, notatkę, datę ostatniej edycji i opcjonalnie łączny przepracowany czas. Zmiana kolejności wymaga migracji, ponieważ wersja 1 wiąże karty z pozycjami.
- **Tryb rozszerzony.** `biuro.py` (Python 3.10+) nasłuchuje wyłącznie na `127.0.0.1:8765`. Plik i serwer mają oddzielne zapisy. Przejście między nimi wymaga eksportu i importu kopii JSON. Import zastępuje cały stan.
- **Odczyt stacji.** `GET /api/status` odczytuje użycie pamięci GPU przez `nvidia-smi`, lokalne modele Ollamy i do ośmiu commitów z wybranego klonu Git. Brak usługi pozostawia dostęp do kart i raportu.
- **Rekomendacja.** `POST /api/report` przyjmuje pole `text` i zwraca `answer` lub `error`. Dopiero po wyborze tej funkcji raport z notatkami trafia do `127.0.0.1:11434/api/chat`. Na stacji referencyjnej z RTX 5060 Ti 16 GB punktem startowym jest jeden lokalny model `qwen3:8b` z kontekstem 8192 tokenów. Wydajność trzeba zmierzyć na sprzęcie docelowym.
- **Granica chmury.** Użytkownik sam przekazuje wybrany kontekst do ChatGPT, Codex lub Claude Code. Raporty, kopie stanu, klucze, dane zamówień i prywatne pomiary pozostają poza publicznym repozytorium. Kopia JSON jest niezaszyfrowana.

### Raport i prognoza

Raport pokazuje stan na dzień odczytu, odebrane karty z dowodami, zadania do sprawdzenia, prace w toku, blokady i następny krok. Kolejne raporty można zachowywać lokalnie jako pliki Markdown.

- **Postęp** to liczba odebranych kart podzielona przez liczbę kart pilotażu. Początkowe 0/16 odnosi się do nowego zakresu prac.
- **Prognoza bazowa** dzieli sumę dolnych i górnych szacunków pozostałych kart przez dostępne godziny tygodniowo. Oba wyniki zaokrągla w górę do pełnego tygodnia. Otwarte karty liczą się w całości. Oczekiwanie na usunięcie blokad wymaga oddzielnej oceny.
- **Prognoza według tempa** pojawia się po odbiorze co najmniej czterech kart z dodatnim czasem pracy. Współczynnik to suma przepracowanych godzin podzielona przez sumę środków przedziałów tych samych kart. Biuro mnoży przez niego pozostałe godziny przed przeliczeniem na tygodnie. Obie prognozy są scenariuszami.

### Pierwsze zastosowanie · wlot BMW E46

[Plan pilotażu E01–E16](docs/biuro/pilot-e46.csv) zawiera zakres każdej karty, zespół, poprzedników, kryterium odbioru i szacunek godzin. To statyczny plan startowy. Pierwsze wydanie łączy P0, wybrane funkcje P1 oraz jeden przypadek FLUX z P2.

| Karty | Wynik | Szacunek |
| --- | --- | ---: |
| E01–E04 | Wzorzec lewej lampy, zgodność danych FLUX i schemat NEXUS v1 | 16–24 h |
| E05–E08 | Projekt lokalny, historia rewizji, pomiar i test odtworzenia | 20–30 h |
| E09–E12 | Import z FLUX, porównanie A/B, karta CODEX i paczka do przymiarki | 28–42 h |
| E13–E16 | Próba użytkownika, testy przeglądarek i odbiór wydania | 16–24 h |

Łącznie **80–120 godzin**, czyli **8–12 tygodni przy 10 godzinach tygodniowo**. Wycena dotyczy wyłącznie pilotażu. Warunek odbioru to odtworzenie właściwej rewizji przez inną osobę z paczki zawierającej manifest, projekt, kartę części i model STL lub 3MF.

W [bazowej wersji FLUX](https://github.com/anonimov94/EMPYREAN/blob/9b3e8ef909472c554992b32d0459a16356e3650f/flux/index.html#L4437) pole `p` zapisuje zmiany względem wartości domyślnych. Do odtworzenia projektu trzeba zachować także wersję generatora, dane miejsca i ustawienia bazowe. [Prawa lampa](flux/miejsca/lista.json) jest odbiciem lewej bez osobnego skanu. Nie dziedziczy weryfikacji dopasowania.

### Kolejne wersje biura

1. Powiązać karty ze stałymi identyfikatorami, zmianami Git i wynikami CI. Zapewnić migrację starszych kopii.
2. Dodać lokalny dziennik zdarzeń w SQLite, raporty okresowe, historię prognoz i koszty usług AI.
3. Połączyć zdarzenia z ruchem postaci, kolejką prac agentów i powiadomieniami o decyzjach. Udany test może skierować kartę do odbioru. Ostateczne zatwierdzenie pozostaje po stronie właściciela.
