# Media by Outlaw 2082

Media by Outlaw 2082 to desktopowa aplikacja Windows do lokalnego przetwarzania mediów. Używa Electron dla interfejsu oraz FFmpeg/FFprobe do operacji na wideo, audio i obrazach.

## Język

Główna dokumentacja techniczna jest prowadzona po angielsku. Pełna wersja angielska znajduje się w [README.md](README.md).

## Funkcje

### Wideo

- Konwersja formatów i kodeków wideo, zmiana rozmiaru, przycinanie, obrót/odbicie, zmiana prędkości, tworzenie GIF/WebP, usuwanie lub wyodrębnianie audio, znak wodny, korekcja koloru/czarno-biała oraz wypalanie napisów SRT/VTT/ASS.

### Audio

- Konwersja audio, przycinanie nagrań, zmiana prędkości, ustawienia kanałów/fade, wyodrębnianie ścieżek audio oraz edycja obsługiwanych metadanych i okładki.

### Obrazy

- Zmiana rozmiaru i konwersja obrazów, kadrowanie do proporcji, obrót/odbicie, efekty czarno-białe oraz regulacja ostrości i rozmycia.

## Zrzut ekranu

![Główne okno Media by Outlaw 2082](docs/images/media-by-outlaw2082-main-window.png)

## Wymagania

- Windows jest docelową platformą aplikacji.
- Wersja deweloperska wymaga Node.js i npm. Minimalna wersja Node.js nie jest jeszcze deklarowana.
- Wersja portable zawiera FFmpeg i FFprobe, więc użytkownik nie powinien potrzebować systemowej instalacji FFmpeg.

## Przygotowanie środowiska deweloperskiego

```powershell
git clone <repository-url>
cd media-by-outlaw2082
npm ci
npm start
```

## Budowanie

Dostępne są skrypty: `npm start`, `npm run lint`, `npm run test:layout`, `npm run verify:release`, `npm run clean:portable`, `npm run build:portable`, `npm run pack` oraz `npm run dist`.

`BUDUJ_PORTABLE.bat` uruchamia instalację zależności, a następnie `npm run build:portable`. Dla powtarzalnego środowiska deweloperskiego preferuj `npm ci` przed budowaniem. Artefakt portable powstaje w `dist/` i jest kopiowany do `release-portable/`. Artefaktów buildu nie wolno commitować.

## Wydanie portable

Docelowym wydaniem jest pojedynczy portable EXE. Obecna konfiguracja nie podpisuje pliku, więc Windows SmartScreen może wyświetlić ostrzeżenie. Wydania należy publikować jako Release Assets, nigdy w historii Git.

## FFmpeg i licencjonowanie

Aplikacja używa `ffmpeg-static` 5.3.0 dla `ffmpeg.exe` i `ffmpeg-ffprobe-static` 6.1.1 dla `ffprobe.exe`. Zainstalowane binaria raportują FFmpeg/FFprobe 6.1.1 essentials build od [www.gyan.dev](https://www.gyan.dev/ffmpeg/builds/) i konfigurację GPLv3. Szczegóły: [docs/FFMPEG.md](docs/FFMPEG.md).

Kod aplikacji jest GPL-3.0-or-later, a komponenty zewnętrzne zachowują własne licencje. Zobacz [LICENSE](LICENSE) i [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

## Bezpieczeństwo

Polityka zgłaszania podatności: [SECURITY.md](SECURITY.md).

## Współtworzenie

Zgłoszenia błędów i propozycje funkcji są mile widziane. Zobacz [CONTRIBUTING.md](CONTRIBUTING.md).

## Licencja

Projekt jest licencjonowany na GPL-3.0-or-later. Zależności i dołączone binaria zachowują własne licencje.

## Status projektu

Media by Outlaw 2082 v1.0.0 jest ukończoną i działającą aplikacją dla systemu Windows. Wersja portable została przetestowana i jest regularnie używana przez autora.

Zgłoszenia błędów i propozycje nowych funkcji są mile widziane poprzez GitHub Issues. Projekt nie ma obecnie sztywnej publicznej roadmapy, a przesłanie propozycji nie oznacza gwarancji jej realizacji.

## Ikony aplikacji

Pliki ico.png, favicon.svg i build-resources/app-icon.ico są wyłącznymi utworami chronionymi prawem autorskim Outlaw2082. Wszelkie prawa są zastrzeżone, a te zasoby ikon nie są objęte licencją GPL dla kodu źródłowego. Forki muszą zastąpić te ikony własnymi albo uzyskać od Outlaw2082 odrębną zgodę na ich użycie lub redystrybucję.
