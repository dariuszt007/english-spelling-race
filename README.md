# English Spelling Race 🏁

Gra pisowni angielskiej dla klasy: wyścig po 6-cyfrowym PIN-ie,
nauka samodzielna, 15 gotowych zestawów (459 słówek EN + JP w hiraganie),
czasy i formy zdania, pisanie ze słuchu i wyniki dla nauczyciela.
Interfejs tylko 日本語 / English, z auto-wykrywaniem języka przeglądarki
(inny język niż ja/en → 日本語).

**Link dla uczniów: https://dariuszt007.github.io/english-spelling-race/**

## Jak wgrać na GitHub Pages (krok po kroku)

1. Wejdź na https://github.com i kliknij **+** (prawy górny róg) →
   **New repository**.
2. W polu **Repository name** wpisz dokładnie: `english-spelling-race`
   Zaznacz **Public** i kliknij **Create repository**.
   (Nie zaznaczaj „Add a README file” — README wgrywasz z paczki.)
3. Na stronie nowego repozytorium kliknij **uploading an existing file**
   (albo **Add file → Upload files**).
4. Rozpakuj paczkę `english-spelling-race-github.zip` na komputerze
   i przeciągnij do okna GitHuba **dwie rzeczy naraz**:
   plik `README.md` oraz cały folder `docs/`
   (w środku: `docs/index.html` i `docs/assets/` z manifestem i ikonami).
   Poczekaj, aż pliki się wgrają, i kliknij **Commit changes**.
5. Włącz stronę: w repozytorium kliknij **Settings → Pages**.
   W sekcji **Build and deployment** ustaw:
   - **Source:** Deploy from a branch
   - **Branch:** `main`
   - **Folder:** `/docs`
   i kliknij **Save**.
6. Poczekaj 1–2 minuty. Twój link to:
   **https://dariuszt007.github.io/english-spelling-race/**
   Otwórz go na iPhonie, żeby sprawdzić, czy strona działa.

## Jak wysłać link uczniom

Wyślij uczniom link https://dariuszt007.github.io/english-spelling-race/
(np. przez Classroom / kod QR z tego adresu). Uczeń klika
**レースに参加 / Join Race** i wpisuje 6-cyfrowy PIN wyścigu oraz nickname.
Na iPhonie: **Udostępnij → Dodaj do ekranu głównego** — pojawi się ikonka
z nazwą **Spelling Race** i strona otworzy się jak aplikacja,
bez paska przeglądarki.

## Co jest w paczce

| Plik | Rola |
|---|---|
| `README.md` | Ta instrukcja (widoczna na stronie repozytorium). |
| `docs/index.html` | Cała aplikacja — statyczna strona, bez serwera i bez budowania. |
| `docs/assets/manifest.json` | Manifest aplikacji (nazwa Spelling Race, ikony). |
| `docs/assets/icon-180.png` | Ikona na ekran główny iPhone (180×180). |
| `docs/assets/icon-192.png`, `docs/assets/icon-512.png` | Ikony aplikacji (192×192, 512×512) i favicon. |
| `docs/assets/firebaseConfig.js` | Klucze Firebase. Wersja na GitHub działa tylko w trybie FIREBASE (bez panelu TEST i kont testowych); puste pola = mały napis o braku kluczy na dole strony, po wklejeniu kluczy konta i zestawy zapisują się w Firebase. |

Wszystkie ścieżki w `docs/` są względne, więc strona działa pod adresem
`/english-spelling-race/` na GitHub Pages.
