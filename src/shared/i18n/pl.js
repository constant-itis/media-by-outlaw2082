export const pl = {
  app: {
    name: "Media by Outlaw2082",
    sidebar: {
      categories: "Kategorie"
    },
    language: {
      label: "Język",
      polish: "Polski",
      english: "English"
    }
  },
  common: {
    close: "Zamknij",
    cancel: "Anuluj",
    continue: "Kontynuuj",
    reset: "Reset",
    selectPlaceholder: "Wybierz..."
  },
  files: {
    sectionTitle: "Pliki",
    inputLabel: "Pliki wejściowe",
    choosePlaceholder: "Kliknij, aby wybrać pliki...",
    selectedCount: "Wybrano plików: {count}"
  },
  output: {
    label: "Folder wyjściowy",
    choosePlaceholder: "Kliknij, aby wybrać folder wyjściowy..."
  },
  help: {
    button: "Pokaż instrukcję tej zakładki",
    modalKicker: "Instrukcja zakładki"
  },
  helpModal: {
    inputLabel: "Wejście",
    outputLabel: "Wyjście",
    scopeTitle: "Zakres działania",
    whenToUseTitle: "Kiedy używać",
    parametersTitle: "Parametry",
    batchProcessingTitle: "Przetwarzanie wielu plików",
    notesAndLimitsTitle: "Wskazówki i ograniczenia",
    notesTitle: "Uwagi",
    tipsTitle: "Wskazówki",
    fieldFallback: "Pole",
    exampleLabel: "Przykład",
    typeLabel: "Typ",
    defaultLabel: "Domyślnie",
    rangeLabel: "Zakres",
    optionsLabel: "Opcje",
    unitLabel: "Jednostka",
    requiredLabel: "Wymagane",
    optionalLabel: "Opcjonalne"
  },
  processing: {
    sectionTitle: "Uruchomienie",
    parametersTitle: "Parametry operacji",
    operationPrefix: "Operacja",
    parametersPrefix: "Parametry operacji",
    startButton: "Rozpocznij przetwarzanie",
    cpuLimitLabel: "CPU limit",
    cpuLimitHelp: "100% oznacza pełną moc. Niższa wartość zmniejsza obciążenie komputera, ale wydłuża przetwarzanie."
  },
  status: {
    label: "Status",
    renameLabel: "Nowa nazwa pliku",
    renamePlaceholder: "Podaj nową nazwę bez rozszerzenia"
  },
  runtime: {
    status: {
      ready: "Gotowe do pracy.",
      readyToStart: "Gotowe do rozpoczęcia.",
      resetReady: "Zresetowano. Gotowe do rozpoczęcia.",
      preparing: "Przygotowywanie zadania...",
      starting: "Uruchamianie przetwarzania...",
      processing: "Przetwarzanie...",
      processingFile: "Przetwarzanie: {fileName}",
      processingFileProgress: "Przetwarzanie pliku {current} z {total}: {fileName}",
      success: "Zakończono pomyślnie.",
      successBadge: "Sukces",
      cancelling: "Anulowanie...",
      cancelled: "Anulowano."
    },
    error: {
      processingFailed: "Wystąpił błąd podczas przetwarzania.",
      processingFailedWithDetails: "Wystąpił błąd podczas przetwarzania: {error}",
      readOrientationFailed: "Nie udało się odczytać parametrów wideo do weryfikacji orientacji."
    },
    files: {
      chooseFile: "Wybierz plik...",
      selectSupportTitle: "Wybierz plik: {fieldLabel}",
      pickFailed: "Nie udało się wybrać plików.",
      pickSupportFailed: "Nie udało się wybrać pliku pomocniczego."
    },
    output: {
      pickFolderFailed: "Nie udało się wybrać folderu."
    },
    conflict: {
      autoNameGenerationFailed: "Nie udało się wygenerować unikalnej nazwy pliku wyjściowego.",
      autoNamePrepareFailed: "Nie udało się przygotować unikalnej nazwy pliku wyjściowego.",
      renamePrompt: "Plik {fileName} już istnieje. Podaj nową nazwę pliku bez rozszerzenia.",
      invalidManualName: "Podaj poprawną nazwę pliku bez niedozwolonych znaków.",
      occupiedName: "Nazwa {fileName} jest już zajęta. Podaj inną.",
      renameQuestion: "Plik {fileName} już istnieje. Czy chcesz zmienić jego nazwę?"
    },
    validation: {
      noOperation: "Wybierz operację.",
      noInputFiles: "Wybierz przynajmniej jeden plik wejściowy.",
      noOutputDir: "Wybierz folder wyjściowy.",
      selectFileForField: "Wybierz plik dla pola: {fieldLabel}.",
      requiredField: "Uzupełnij pole: {fieldLabel}.",
      invalidTimecode: "Pole {fieldLabel} musi mieć format HH:MM:SS.",
      invalidNumber: "Pole {fieldLabel} musi być liczbą.",
      minValue: "Pole {fieldLabel} musi mieć wartość co najmniej {min}.",
      maxValue: "Pole {fieldLabel} musi mieć wartość nie większą niż {max}.",
      audioSpeedRange: "Dla operacji {operation} dozwolony zakres to {min}-{max}.",
      invalidGifFps: "Wybierz poprawną wartość FPS dla animacji.",
      invalidGifResolution: "Wybierz poprawną rozdzielczość animacji.",
      cropRequiredForFile: "Zdjęcie {fileName} wymaga zatwierdzenia kadru.",
      cropRequiredCount: "Nie wszystkie zdjęcia zostały wykadrowane. Pozostało: {count}.",
      digitsOnlyReleaseDate: "W polu Data wydania wpisz tylko cyfry."
    },
    outputName: {
      empty: "Nazwa pliku wyjściowego nie może być pusta.",
      invalidCharacters: "Nazwa pliku wyjściowego zawiera niedozwolone znaki Windows."
    },
    warnings: {
      gifWebp: "WebP zwykle daje mniejszy plik i lepszą jakość niż GIF, ale wysokie FPS i duża rozdzielczość nadal mogą mocno obciążyć komputer.",
      gifVeryHeavy: "Bardzo ciężkie ustawienia: GIF w wysokim FPS i dużej rozdzielczości może zużyć bardzo dużo RAM-u, długo się przetwarzać i utworzyć ogromny plik. Jeśli komputer jest słabszy, aplikacja lub wbudowany moduł przetwarzania mogą działać bardzo wolno.",
      gifHeavy: "Ostrzeżenie: te ustawienia mogą mocno zwiększyć zużycie RAM-u, czas przetwarzania i rozmiar pliku GIF.",
      gifMedium: "Uwaga: wyższy FPS lub większa rozdzielczość zwiększy rozmiar pliku i czas przetwarzania.",
      extractAudioUpscale: "Wybrany bitrate jest wyższy niż bitrate oryginalnego audio. Plik zostanie zapisany z wybranym bitrate, ale nie poprawi to jakości nagrania źródłowego."
    },
    info: {
      trimVideoDurationReadFailed: "{fileName}: nie udało się odczytać długości filmu",
      trimVideoSingleDuration: "Długość filmu: {duration}",
      trimVideoDurationsTitle: "Długości filmów:"
    },
    reports: {
      fileHadNoAudio: "{fileName}: w tym pliku nie było dźwięku.",
      oneFileFailed: "Jeden plik nie został przetworzony z powodu błędu.",
      someFilesFailed: "Niektóre pliki nie zostały przetworzone z powodu błędów.",
      metadataWarnings: "{details}",
      metadataMissingTextFields: "pola tekstowe",
      metadataMissingCover: "okładka",
      metadataMissingCoverRemoval: "usunięcie okładki"
    },
    compatibility: {
      metadataBlockedCompact: "Bez dodania metadanych zostaną skopiowane: {names}.",
      metadataBlockedFull: "Dla tych plików nie da się wykonać wybranych zmian metadanych i zostaną tylko skopiowane bez zmian: {names}.",
      metadataPartialCompact: "Częściowo pominięte metadane: {details}.",
      metadataPartialFull: "Te pliki przyjmą tylko część wybranych metadanych: {details}.",
      metadataPartialItem: "{fileName} (pominięte: {parts})",
      metadataContinueQuestion: "{message} Kontynuować i pominąć te ograniczenia dla wskazanych plików?"
    },
    crop: {
      sourceAspect: "Proporcja źródła: {aspectRatio}.",
      analyzingTitle: "Analizowanie zdjęć",
      analyzingBody: "Wczytano {count} plików. Sprawdzam wymiary, proporcje i formaty.",
      batchLoadedTitle: "Wczytano {count} zdjęć",
      mixedAspects: "Pliki mają różne proporcje.",
      mixedDimensions: "Pliki mają różne wymiary.",
      sharedOutputFormat: "Format wyjściowy będzie wspólny dla całej operacji.",
      cropNotRequiredForRatio: "Kadrowanie nie jest wymagane dla wybranej proporcji.",
      cropNotRequiredTitle: "Kadrowanie nie jest wymagane",
      cropAspectMatches: "Proporcje zdjęcia i wybranego rozmiaru są zgodne.",
      cropReadyTitle: "Kadrowanie gotowe",
      prepareCropTitle: "Przygotuj kadrowanie",
      frameSelectedTitle: "Kadr został wybrany",
      selectFrameTitle: "Wybierz kadr zdjęcia",
      confirmedFrames: "Zatwierdzono kadry: {ready}/{total}.",
      batchPendingSummary: "Do kadrowania: {pending}. Bez kadrowania: {ready}. {action}",
      chooseCommonRatio: "Wybierz wspólną proporcję docelową i otwórz kolejkę.",
      openCropQueue: "Otwórz kolejkę kadrowania.",
      singlePendingSummary: "Do zatwierdzenia: {missing}/{total}. Bez tego przetwarzanie nie ruszy.",
      queueButton: "Kolejka kadrowania",
      changeFrame: "Zmień kadr",
      selectFrame: "Wybierz kadr",
      statusReady: "Nie wymaga",
      statusPending: "Do kadrowania",
      statusCropped: "Wykadrowane",
      statusError: "Błąd",
      queueSummary: "Plików: {total}. Do kadrowania: {pending}. Wykadrowane: {cropped}. Nie wymaga: {ready}.",
      queuePendingMeta: "Pozostało do wykadrowania: {pending}.",
      queueReadyMeta: "Wszystkie zdjęcia są gotowe.",
      cropMissing: "Kadruj brakujące",
      finish: "Zakończ",
      noData: "Brak danych",
      unknown: "Nieznana",
      queueItemMeta: "Źródło: {dimensions} | Proporcja: {aspectRatio}",
      readyToProcess: "Kadrowanie gotowe. Możesz rozpocząć przetwarzanie.",
      modalDescription: "{fileName} - wybierz fragment do proporcji {aspectRatio}.",
      modalMetaWithTarget: "Źródło: {sourceWidth}x{sourceHeight}  |  Wynik: {targetWidth}x{targetHeight}",
      modalMetaWithAspect: "Źródło: {sourceWidth}x{sourceHeight}  |  Proporcja: {aspectRatio}",
      readSelectedFrameFailed: "Nie udało się odczytać wybranego kadru.",
      savedWithRemaining: "Kadr zapisany. Do zatwierdzenia pozostało zdjęć: {remaining}.",
      savedReady: "Kadr zapisany. Możesz uruchomić przetwarzanie.",
      aspectChangeRequiresCrop: "Zmiana proporcji wymaga zatwierdzenia kadru przed przetwarzaniem.",
      aspectChangedReset: "Zmieniono proporcję docelową. Kadry trzeba ustawić ponownie.",
      queueResetAfterFiles: "Wczytano nowe pliki. Kolejka kadrowania została zresetowana."
    },
    metadata: {
      coverSelectedFallback: "Wybrana okładka",
      coverRemove: "Usuń okładkę",
      keepExisting: "Brak zmiany",
      modalError: "{message}",
      fileError: "{fileName}: {message}",
      releaseDateDigitsOnlyForFile: "{fileName}: wpisz tylko cyfry w polu Data wydania.",
      coverRequiredForFile: "{fileName}: wybierz plik okładki albo wyczyść ustawienie.",
      duplicateOutputName: "Dwa pliki mają tę samą nazwę wyjściową.",
      singleOutputNameQuestion: "Czy chcesz zmienić nazwę pliku wyjściowego? Zostaw puste pola metadanych, jeśli mają pozostać jak w oryginale.",
      modalSummary: "Ustaw dane osobno dla każdego pliku. Puste pola zachowują oryginalne wartości.",
      coverMeta: "Okładka: {summary}",
      outputName: "Nazwa pliku wyjściowego",
      artist: "Artysta",
      title: "Tytuł",
      releaseDate: "Data wydania",
      genre: "Gatunek",
      noChangePlaceholder: "Bez zmian",
      chooseCover: "Wybierz okładkę",
      clearSetting: "Wyczyść ustawienie",
      selectCoverDialogTitle: "Wybierz plik: Okładka dla pliku",
      chooseCoverFailed: "Nie udało się wybrać okładki dla pliku.",
      digitsOnly: "Wpisz tylko cyfry."
    },
    misc: {
      speedPrefix: "Prędkość",
      intensityPrefix: "Intensywność",
      brightnessPrefix: "Jasność",
      contrastPrefix: "Kontrast",
      saturationPrefix: "Nasycenie"
    },
    notice: {
      cancel: "Anuluj",
      continue: "Kontynuuj",
      yes: "Tak",
      no: "Nie",
      saveName: "Zapisz nazwę",
      keepName: "Zostaw nazwę",
      saveNameAndContinue: "Zapisz nazwę i kontynuuj",
      close: "Zamknij"
    }
  },
  crop: {
    queue: {
      kicker: "Kadrowanie zdjęć",
      title: "Kolejka kadrowania"
    },
    modal: {
      kicker: "Kadrowanie obrazu",
      title: "Wybierz fragment zdjęcia"
    },
    imageAlt: "Podgląd kadrowanego zdjęcia"
  },
  metadata: {
    kicker: "Podaj metadane",
    title: "Metadane dla plików",
    footerNote: "Nazwa pliku wyjściowego nie zmienia metadanych audio."
  },
  categories: {
    video: "Wideo",
    audio: "Audio",
    image: "Obrazy"
  },
  operations: {
    convert_video: {
      label: "Format i jakość",
      description: "Zmień format, kodek i bitrate wideo. Po wczytaniu plików aplikacja wykrywa bitrate materiału źródłowego, a przy wielu różnych plikach może zachować bitrate osobno dla każdego z nich."
    },
    video_to_gif: {
      label: "Wideo do GIF",
      description: "Tworzy animowany GIF albo WebP z pliku wideo. Dobierz FPS i rozdzielczość świadomie: wyższe wartości dają cięższy plik i większe obciążenie komputera."
    },
    resize_video: {
      label: "Zmiana rozdzielczości",
      description: "Zmienia wideo do wybranego presetu rozdzielczości i zapisuje je w wybranym formacie pliku."
    },
    trim_video: {
      label: "Przytnij wideo",
      description: "Wycina fragment wideo od wskazanego czasu początkowego przez podany czas trwania."
    },
    extract_audio: {
      label: "Wyodrębnij audio",
      description: "Wyodrębnia audio z wideo albo usuwa dźwięk z wideo bez zmieniania obrazu, gdy format wejściowy na to pozwala."
    },
    rotate_video: {
      label: "Obróć wideo",
      description: "Obraca obraz wideo i zapisuje wynik jako MP4."
    },
    grayscale_video: {
      label: "Kolor i styl wideo",
      description: "Dodaje gotowe presety kolorystyczne albo delikatne korekty obrazu wideo.",
      helpText: "Zastosuj gotowy preset kolorystyczny albo drobne korekty obrazu. Domyślnie nie zmienia obrazu."
    },
    add_watermark: {
      label: "Dodaj znak wodny",
      description: "Dodaje wybrany obraz jako znak wodny w narożniku wideo.",
      helpText: "Dodaje obraz jako znak wodny. Możesz ustawić jego wielkość, przezroczystość oraz pozycję w kadrze."
    },
    burn_subtitles: {
      label: "Wklej napisy",
      description: "Wypala napisy bezpośrednio w obraz wideo i zapisuje wynik jako MP4. Obsługiwane są pliki SRT, VTT i ASS.",
      helpText: "Wypala napisy bezpośrednio w obraz wideo i zapisuje wynik jako MP4. Obsługiwane pliki napisów: SRT, VTT i ASS."
    },
    video_speed: {
      label: "Zmień prędkość wideo",
      description: "Zmienia prędkość obrazu i, jeśli plik ma audio, dopasowuje też tempo dźwięku."
    },
    convert_audio: {
      label: "Format i parametry audio",
      description: "Zmień format audio, częstotliwość próbkowania i bitrate, jeśli wybrany format go obsługuje. Możesz też włączyć normalizację głośności i ręcznie podbić poziom."
    },
    trim_audio: {
      label: "Przytnij audio",
      description: "Wycina fragment audio od wskazanego czasu początkowego przez podany czas trwania."
    },
    audio_settings: {
      label: "Ustawienia audio",
      description: "Łączy zmianę kanałów audio, odwrócenie oraz fade in i fade out w jednym przetwarzaniu."
    },
    add_metadata: {
      label: "Podaj metadane",
      description: "Podaje metadane i pozwala nadpisać tylko wskazane pola, zachowując resztę danych z pliku tam, gdzie to możliwe."
    },
    audio_speed: {
      label: "Zmień prędkość audio",
      description: "Zmienia tempo audio w zakresie 0.5-2.0."
    },
    resize_image: {
      label: "Rozmiar i format",
      description: "Zmień rozmiar, proporcje i format obrazu. Przy ręcznym rozmiarze druga wartość jest wyliczana z proporcji."
    },
    rotate_image: {
      label: "Obrót i odbicie",
      description: "Obraca obraz, odbija go poziomo albo pionowo i zapisuje wynik jako PNG."
    },
    grayscale_image: {
      label: "Czarno-białe",
      description: "Zamienia obraz na czarno-biały i pozwala dobrać styl efektu.",
      helpText: "Zamienia obraz na czarno-biały i pozwala dobrać styl efektu."
    },
    sharpness_image: {
      label: "Ostrość",
      description: "Łączy rozmycie i wyostrzenie obrazu w jednym przetwarzaniu."
    }
  },
  fields: {
    width: { label: "Szerokość (px)" },
    height: { label: "Wysokość (px)" },
    videoFormat: { label: "Format docelowy" },
    videoCodec: { label: "Kodek wideo" },
    videoBitrate: { label: "Bitrate wideo" },
    imageAspectRatio: { label: "Proporcje" },
    imageResizePreset: { label: "Rozmiar docelowy" },
    imageCustomWidth: { label: "Szerokość ręczna (px)" },
    imageCustomHeight: { label: "Wysokość ręczna (px)" },
    imageOutputFormat: { label: "Format wyjściowy" },
    resolutionPreset: { label: "Preset rozdzielczości" },
    resizeVideoFormat: { label: "Format wyjściowy" },
    gifFpsPreset: { label: "Klatki na sekundę (FPS)" },
    gifResolutionPreset: { label: "Rozdzielczość GIF/WebP" },
    gifExportWebp: { label: "WebP zamiast GIF" },
    extractAudioAction: { label: "Akcja" },
    extractAudioFormat: { label: "Format audio" },
    extractAudioBitrate: { label: "Bitrate" },
    startTime: { label: "Czas początkowy (HH:MM:SS)" },
    duration: { label: "Czas trwania (HH:MM:SS)" },
    audioFormat: { label: "Format docelowy" },
    normalizeLoudness: { label: "Normalizacja głośności", checkboxLabel: "Włącz normalizację" },
    volumeBoostPercent: { label: "Zwiększ głośność" },
    bitrate: { label: "Bitrate audio" },
    outputSampleRate: { label: "Częstotliwość wyjściowa" },
    coverImage: { label: "Plik obrazu", placeholder: "Wybierz obraz..." },
    metadataArtist: { label: "Artysta", placeholder: "Wpisz artystę..." },
    metadataTitle: { label: "Tytuł", placeholder: "Wpisz tytuł..." },
    metadataReleaseDate: { label: "Data wydania", placeholder: "Np. 2024 albo 2024-05-11..." },
    metadataGenre: { label: "Gatunek", placeholder: "Wpisz gatunek..." },
    removeCover: { label: "Usuń okładkę", checkboxLabel: "Usuń okładkę" },
    removeAllMetadata: { label: "Usuń wszystkie metadane", checkboxLabel: "Usuń wszystkie metadane" },
    watermarkPosition: { label: "Pozycja znaku wodnego" },
    watermarkSize: { label: "Wielkość znaku (%)" },
    watermarkOpacity: { label: "Przezroczystość (%)" },
    watermarkX: { label: "Pozycja X (%)" },
    watermarkY: { label: "Pozycja Y (%)" },
    subtitles: { label: "Plik napisów", placeholder: "Wybierz plik napisów SRT, VTT albo ASS..." },
    rotation: { label: "Obrót" },
    flipHorizontal: { label: "Odbicie poziome", checkboxLabel: "Odbicie poziome" },
    flipVertical: { label: "Odbicie pionowe", checkboxLabel: "Odbicie pionowe" },
    styleMode: { label: "Tryb" },
    styleIntensity: { label: "Intensywność efektu" },
    brightnessAdjust: { label: "Jasność" },
    contrastAdjust: { label: "Kontrast" },
    saturationAdjust: { label: "Nasycenie" },
    blackWhiteMode: { label: "Tryb efektu" },
    blackWhiteIntensity: { label: "Intensywność" },
    blackWhiteContrast: { label: "Kontrast" },
    blackWhiteBrightness: { label: "Jasność" },
    speed: { label: "Prędkość" },
    audioChannels: { label: "Kanały audio" },
    audioChannelMode: { label: "Kanały audio" },
    reverseAudioEnabled: { label: "Odwróć audio", checkboxLabel: "Odwróć audio" },
    fadeInDuration: { label: "Fade in" },
    fadeOutDuration: { label: "Fade out" },
    fadeDuration: { label: "Długość fade (sekundy)" },
    blurStrength: { label: "Siła rozmycia" },
    sharpenAmount: { label: "Wyostrzenie" }
  },
  operationFields: {
    rotate_video: {
      rotation: { label: "Opcje" }
    },
    add_watermark: {
      coverImage: { label: "Plik znaku wodnego", placeholder: "Wybierz obraz znaku wodnego..." }
    },
    add_metadata: {
      coverImage: { label: "Plik okładki", placeholder: "Wybierz obraz okładki" }
    },
    video_speed: {
      speed: { label: "Zmiana prędkości" }
    },
    sharpness_image: {
      blurStrength: { label: "Rozmycie" },
      sharpenAmount: { label: "Wyostrzenie" }
    }
  },
  configValidation: {
    addMetadata: {
      removeAllConflict: "Usuń wszystkie metadane nie może być połączone z nowymi metadanymi ani okładką."
    },
    videoToGif: {
      invalidFps: "Wybierz poprawną wartość FPS dla animacji.",
      invalidResolution: "Wybierz poprawną rozdzielczość animacji."
    },
    trimVideo: {
      invalidStartTime: "Pole Czas początkowy (HH:MM:SS) musi mieć format HH:MM:SS.",
      invalidDuration: "Pole Czas trwania (HH:MM:SS) musi mieć format HH:MM:SS.",
      unknownFileName: "plik",
      durationReadFailed: "Nie udało się odczytać długości filmu.",
      startOutOfRange: "Czas początkowy jest poza zakresem filmu. Film ma {duration}.",
      durationTooLong: "Wybrany czas trwania jest zbyt długi. Film ma tylko {duration}.",
      rangeEndsOutside: "Wybrany zakres kończy się poza długością filmu. Film ma {duration}, a wybrany zakres kończy się na {end}.",
      cannotStartMulti: "Nie można rozpocząć przycinania:\n- {problems}"
    },
    extractAudio: {
      invalidAction: "Wybierz poprawną akcję audio.",
      invalidFormat: "Wybierz poprawny format audio.",
      invalidBitrate: "Wybierz poprawny bitrate audio."
    },
    audioSettings: {
      noChanges: "Nie wybrano żadnej zmiany do zastosowania.",
      missingDurationForFadeOut: "Nie udało się odczytać długości pliku audio potrzebnej do fade out.",
      fadeOutTooLong: "Fade out musi być krótszy niż długość pliku audio ({duration})."
    },
    audioSampleRate: {
      mp3Unsupported: "MP3 nie obsługuje 88,2 kHz ani 96 kHz. Dla MP3 wybierz 44,1 kHz albo 48 kHz.",
      opusUnsupported: "Opus nie obsługuje wybranej częstotliwości próbkowania. Dla Opus wybierz 48 kHz, 24 kHz, 16 kHz, 12 kHz albo 8 kHz.",
      oggUnsupported: "OGG w tej aplikacji nie obsługuje wybranej częstotliwości próbkowania. Dla OGG wybierz maksymalnie 48 kHz.",
      genericUnsupported: "Wybrana częstotliwość próbkowania nie jest obsługiwana dla tego formatu audio."
    }
  },
  options: {
    gifFpsPreset: {
      "8": "8 FPS - bardzo lekki",
      "10": "10 FPS - lekki",
      "12": "12 FPS - standard",
      "15": "15 FPS - płynniejszy",
      "24": "24 FPS - filmowy",
      "25": "25 FPS - PAL / social",
      "30": "30 FPS - płynny",
      "50": "50 FPS - bardzo ciężki",
      "60": "60 FPS - ekstremalnie ciężki"
    },
    gifResolutionPreset: {
      "240p": "240p - bardzo mały plik",
      "360p": "360p - lekki",
      "480p": "480p - standard",
      "720p": "720p - wysoka jakość",
      "1080p": "1080p - bardzo ciężkie",
      original: "Oryginalna rozdzielczość - ekstremalnie ciężkie"
    },
    resolutionPreset: {
      "4k_landscape": "4K poziome",
      fullhd_landscape: "Full HD poziome",
      hd_landscape: "HD poziome",
      "4k_portrait": "4K pionowe",
      fullhd_portrait: "Full HD pionowe",
      hd_portrait: "HD pionowe"
    },
    styleMode: {
      none: "Brak zmian",
      grayscale: "Czarno-białe",
      grayscale_contrast: "Czarno-białe kontrastowe",
      sepia: "Sepia",
      vintage: "Vintage",
      stronger_colors: "Kolory mocniejsze",
      weaker_colors: "Kolory słabsze",
      brighter: "Jaśniejsze",
      darker: "Ciemniejsze",
      higher_contrast: "Większy kontrast",
      warmer: "Cieplejszy obraz",
      cooler: "Chłodniejszy obraz",
      negative: "Negatyw"
    },
    blackWhiteMode: {
      classic: "Klasyczny",
      bright: "Jasny",
      contrast: "Kontrastowy",
      dark: "Ciemny",
      soft: "Miękki"
    },
    extractAudioFormat: {
      original: "Oryginalne audio"
    },
    extractAudioAction: {
      extract: "Wyodrębnij audio",
      remove: "Usuń audio"
    },
    imageResizePreset: {
      manual: "Ręcznie"
    },
    watermarkPosition: {
      "top-left": "Lewy górny róg",
      "top-right": "Prawy górny róg",
      "bottom-left": "Lewy dolny róg",
      "bottom-right": "Prawy dolny róg",
      manual: "Ręcznie suwakiem"
    },
    rotation: {
      none: "Brak",
      cw: "90° w prawo",
      ccw: "90° w lewo",
      "180": "180°",
      mirror: "Odbicie lustrzane"
    },
    audioChannelMode: {
      keep: "Bez zmian",
      mono: "Mono",
      stereo: "Stereo"
    },
    videoBitrate: {
      source: "Jak w pliku źródłowym"
    },
    extractAudioBitrate: {
      source: "Jak w oryginale"
    }
  }
};
