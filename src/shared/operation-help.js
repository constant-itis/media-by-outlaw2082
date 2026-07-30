import {
  DEFAULT_HELP_ENTRY_EN,
  GLOBAL_CPU_LIMIT_HELP_EN,
  HELP_AUTHOR_SIGNATURE_EN,
  OPERATION_HELP_EN
} from "./i18n/operation-help/en.js";

export const HELP_AUTHOR_SIGNATURE = "Autor aplikacji: Outlaw2082";

export const GLOBAL_CPU_LIMIT_HELP = {
  title: "CPU limit",
  text: "CPU limit pozwala ograniczyć użycie procesora podczas przetwarzania. Domyślnie ustawione jest 100%, czyli bez ograniczeń. Można wybrać 90%, 80%, 70%, 60%, 50%, 40%, 30%, 20% albo 10%. Niższe wartości ograniczają użycie procesora i obniżają priorytet procesu, ale mogą wydłużyć czas pracy. To szczególnie przydatne przy masowym przetwarzaniu wielu plików, kiedy chcesz dalej wygodnie korzystać z komputera."
};

export const DEFAULT_HELP_ENTRY = {
  title: "Instrukcja",
  category: "",
  summary: "Instrukcja dla tej zakładki jest jeszcze przygotowywana.",
  whenToUse: [],
  intro: {
    input: "",
    output: ""
  },
  fields: [],
  batchProcessing: {
    supported: true,
    note: "Ta aplikacja obsługuje przetwarzanie wielu plików. Jeżeli wybierzesz kilka plików wejściowych, ustawione parametry zostaną zastosowane do całej kolejki, o ile dana zakładka nie wymaga osobnych ustawień dla każdego pliku."
  },
  cpuLimit: {
    note: ""
  },
  warnings: [],
  tips: []
};

export const OPERATION_HELP = {
  convert_video: {
    title: "Format i jakość",
    category: "video",
    summary: "Ta zakładka służy do zmiany formatu, kodeka i bitrate wideo. To podstawowe miejsce do przygotowania filmu pod odtwarzacz, telefon, stronę internetową albo archiwum.",
    whenToUse: [
      "Gdy chcesz przekonwertować film do innego formatu.",
      "Gdy plik jest zbyt duży i chcesz świadomie dobrać jakość przez bitrate.",
      "Gdy potrzebujesz bardziej uniwersalnego formatu, najczęściej MP4 z kodekiem H.264."
    ],
    intro: {
      input: "Pliki wideo, np. MP4, MOV, MKV, WEBM albo AVI.",
      output: "Plik wideo w wybranym formacie docelowym."
    },
    fields: [
      {
        key: "videoFormat",
        label: "Format docelowy",
        type: "select",
        defaultValue: "MP4",
        options: ["MP4", "MKV", "WEBM", "MOV", "AVI"],
        range: null,
        unit: null,
        required: true,
        explanation: "Wybiera kontener pliku wyjściowego, czyli rodzaj pliku widoczny po rozszerzeniu.",
        practicalExample: "MP4 jest zwykle najbezpieczniejszym wyborem do telefonów, Windowsa i publikacji w internecie.",
        warnings: []
      },
      {
        key: "videoCodec",
        label: "Kodek wideo",
        type: "select",
        defaultValue: "H.264",
        options: ["H.264", "H.265", "VP9", "VP8", "MPEG-4"],
        range: null,
        unit: null,
        required: true,
        explanation: "Kodek określa sposób kompresji obrazu. Dostępne opcje zależą od wybranego formatu pliku.",
        practicalExample: "H.264 jest najczęściej dobrym wyborem, gdy zależy Ci na zgodności z wieloma urządzeniami.",
        warnings: ["Nie każdy kodek jest dostępny dla każdego formatu."]
      },
      {
        key: "videoBitrate",
        label: "Bitrate wideo",
        type: "select",
        defaultValue: "8M",
        options: ["1M", "1.5M", "2M", "2.5M", "3M", "4M", "5M", "6M", "7.5M", "8M", "10M", "12M", "16M", "20M", "24M", "30M", "35M", "40M", "45M", "50M", "60M", "80M", "100M", "120M"],
        range: null,
        unit: "Mb/s",
        required: true,
        explanation: "Bitrate wpływa na ilość danych przeznaczoną na obraz. Wyższy bitrate zwykle daje lepszą jakość i większy plik, niższy bitrate zmniejsza plik, ale może pogorszyć obraz.",
        practicalExample: "Dla Full HD dobrym punktem startowym jest 8M, a dla 4K zwykle warto wybrać wyższą wartość.",
        warnings: ["Zbyt niski bitrate może powodować bloki, smużenie i utratę detali."]
      }
    ],
    batchProcessing: {
      supported: true,
      note: "Przy wielu plikach wybrane ustawienia formatu, kodeka i jakości zostaną zastosowane do każdego filmu z kolejki."
    },
    cpuLimit: {
      note: "Konwersja wideo potrafi mocno obciążać komputer, więc CPU limit ma tu duży sens przy dłuższych filmach lub wielu plikach."
    },
    warnings: ["Zmiana kodeka lub bitrate zwykle oznacza ponowne kodowanie, więc wynik może różnić się jakością od oryginału."],
    tips: ["Jeżeli nie wiesz, od czego zacząć, wybierz MP4, H.264 i bitrate dopasowany do rozdzielczości filmu."]
  },

  video_to_gif: {
    title: "Wideo do GIF",
    category: "video",
    summary: "Ta zakładka tworzy animowany GIF albo WebP z pliku wideo. Najważniejsze decyzje to płynność animacji i jej rozmiar.",
    whenToUse: [
      "Gdy chcesz zrobić krótką animację do wysłania lub publikacji.",
      "Gdy nie potrzebujesz dźwięku, tylko zapętlony obraz.",
      "Gdy chcesz przygotować lżejszy WebP zamiast klasycznego GIF-a."
    ],
    intro: {
      input: "Pliki wideo, np. MP4, MOV, MKV, WEBM albo AVI.",
      output: "Animowany GIF albo animowany WebP, zależnie od przełącznika."
    },
    fields: [
      {
        key: "gifFpsPreset",
        label: "Klatki na sekundę (FPS)",
        type: "select",
        defaultValue: "12 FPS",
        options: ["8", "10", "12", "15", "24", "25", "30", "50", "60"],
        range: null,
        unit: "FPS",
        required: true,
        explanation: "Określa, ile klatek animacji ma przypadać na sekundę. Im więcej klatek, tym płynniejszy ruch.",
        practicalExample: "12 FPS zwykle wystarcza do krótkich animacji i daje rozsądny rozmiar pliku.",
        warnings: ["Wysoki FPS może mocno zwiększyć rozmiar pliku oraz użycie RAM i CPU."]
      },
      {
        key: "gifResolutionPreset",
        label: "Rozdzielczość GIF/WebP",
        type: "select",
        defaultValue: "480p",
        options: ["240p", "360p", "480p", "720p", "1080p", "original"],
        range: null,
        unit: null,
        required: true,
        explanation: "Ustawia rozdzielczość wynikowej animacji. Niższa rozdzielczość daje mniejszy plik.",
        practicalExample: "480p jest dobrym kompromisem między czytelnością a wagą pliku.",
        warnings: ["Opcja original może tworzyć bardzo duże animacje."]
      },
      {
        key: "gifExportWebp",
        label: "WebP zamiast GIF",
        type: "toggle",
        defaultValue: "Wyłączone",
        options: ["Wyłączone", "Włączone"],
        range: null,
        unit: null,
        required: false,
        explanation: "Przełącza wynik z GIF na animowany WebP. WebP często daje mniejszy plik przy podobnym wyglądzie.",
        practicalExample: "Włącz WebP, jeśli animacja ma trafić na stronę internetową i zależy Ci na mniejszym pliku.",
        warnings: ["GIF bywa wygodniejszy do prostego udostępniania, bo jest szerzej kojarzony i obsługiwany."]
      }
    ],
    batchProcessing: {
      supported: true,
      note: "Przy wielu filmach aplikacja przygotuje animację dla każdego pliku, używając tych samych ustawień FPS, rozdzielczości i formatu."
    },
    cpuLimit: {
      note: "Tworzenie animacji z wysokim FPS lub dużą rozdzielczością może mocno obciążyć komputer, więc niższy limit CPU bywa pomocny przy większej kolejce."
    },
    warnings: ["GIF nie przenosi dźwięku i przy dłuższych fragmentach może bardzo szybko urosnąć do dużych rozmiarów."],
    tips: ["Do internetu zwykle lepiej zacząć od 480p i 12 lub 15 FPS, a dopiero potem podnosić jakość."]
  },

  resize_video: {
    title: "Zmiana rozdzielczości",
    category: "video",
    summary: "Ta zakładka zmienia rozmiar filmu do wybranego presetu i zapisuje go w wybranym formacie. Przydaje się do przygotowania wersji poziomej, pionowej, HD, Full HD albo 4K.",
    whenToUse: [
      "Gdy film ma być dopasowany do konkretnej platformy lub ekranu.",
      "Gdy chcesz zmniejszyć rozdzielczość, żeby ograniczyć rozmiar pliku.",
      "Gdy potrzebujesz wersji pionowej albo poziomej w standardowym rozmiarze."
    ],
    intro: {
      input: "Pliki wideo.",
      output: "Plik wideo w wybranej rozdzielczości i formacie."
    },
    fields: [
      {
        key: "resolutionPreset",
        label: "Preset rozdzielczości",
        type: "select",
        defaultValue: "Full HD poziome",
        options: ["4K poziome", "Full HD poziome", "HD poziome", "4K pionowe", "Full HD pionowe", "HD pionowe"],
        range: null,
        unit: "px",
        required: true,
        explanation: "Wybiera docelową rozdzielczość i orientację. Aplikacja dopasowuje obraz do ramki zgodnie z obecną logiką, bez prostego rozciągania go na siłę.",
        practicalExample: "Full HD pionowe sprawdzi się przy materiałach na telefon, a Full HD poziome przy klasycznym filmie.",
        warnings: ["Zmiana orientacji może wymagać dodania przestrzeni w kadrze albo dopasowania obrazu do ramki."]
      },
      {
        key: "resizeVideoFormat",
        label: "Format wyjściowy",
        type: "select",
        defaultValue: "MP4",
        options: ["MP4", "MOV", "MKV", "AVI", "WEBM"],
        range: null,
        unit: null,
        required: true,
        explanation: "Określa format pliku wynikowego po zmianie rozdzielczości.",
        practicalExample: "MP4 jest zwykle najwygodniejszy, jeśli plik ma działać na wielu urządzeniach.",
        warnings: []
      }
    ],
    batchProcessing: {
      supported: true,
      note: "Przy wielu filmach ten sam preset rozdzielczości i format wyjściowy zostaną zastosowane do całej kolejki."
    },
    cpuLimit: {
      note: "Zmiana rozdzielczości wymaga przeliczenia obrazu, więc przy wielu filmach niższy CPU limit może pomóc utrzymać responsywność komputera."
    },
    warnings: ["Powiększanie małego filmu do dużej rozdzielczości nie doda prawdziwych detali, tylko rozciągnie materiał do większego rozmiaru."],
    tips: ["Jeżeli zależy Ci na mniejszym pliku, zwykle lepiej zmniejszyć rozdzielczość niż przesadnie obniżać jakość."]
  },

  trim_video: {
    title: "Przytnij wideo",
    category: "video",
    summary: "Ta zakładka wycina fragment filmu od wskazanego momentu przez podany czas trwania.",
    whenToUse: [
      "Gdy chcesz zostawić tylko konkretny fragment filmu.",
      "Gdy potrzebujesz krótkiego klipu z dłuższego nagrania.",
      "Gdy chcesz usunąć początek lub końcówkę materiału."
    ],
    intro: {
      input: "Pliki wideo.",
      output: "Plik MP4 zawierający wybrany fragment."
    },
    fields: [
      {
        key: "startTime",
        label: "Czas początkowy",
        type: "text",
        defaultValue: "00:00:00",
        options: null,
        range: null,
        unit: "HH:MM:SS",
        required: true,
        explanation: "Określa moment, od którego zaczyna się wycinany fragment.",
        practicalExample: "Wpisz 00:01:30, aby zacząć wycinek od 1 minuty i 30 sekund.",
        warnings: ["Format musi mieć postać HH:MM:SS."]
      },
      {
        key: "duration",
        label: "Czas trwania",
        type: "text",
        defaultValue: "00:00:00",
        options: null,
        range: null,
        unit: "HH:MM:SS",
        required: true,
        explanation: "Określa długość wycinanego fragmentu. To nie jest czas końcowy, tylko czas trwania wycinka.",
        practicalExample: "Jeśli start to 00:01:30, a czas trwania to 00:00:20, wynik będzie miał około 20 sekund.",
        warnings: ["Wartość 00:00:00 nie daje sensownego fragmentu do wycięcia."]
      }
    ],
    batchProcessing: {
      supported: true,
      note: "Przy wielu filmach ten sam czas startu i ta sama długość fragmentu zostaną użyte dla każdego pliku."
    },
    cpuLimit: {
      note: "Przycinanie zwykle jest lżejsze niż pełna konwersja, ale przy wielu długich plikach CPU limit nadal może być przydatny."
    },
    warnings: ["Upewnij się, że wskazany fragment istnieje w każdym pliku, zwłaszcza przy przetwarzaniu wielu filmów naraz."],
    tips: ["Najpierw sprawdź czas startu w odtwarzaczu, a potem wpisz go w formacie HH:MM:SS."]
  },

  extract_audio: {
    title: "Wyodrębnij audio",
    category: "video",
    summary: "Ta zakładka pozwala wyciągnąć dźwięk z filmu albo usunąć audio z pliku wideo.",
    whenToUse: [
      "Gdy chcesz zapisać sam dźwięk z filmu.",
      "Gdy potrzebujesz wersji filmu bez dźwięku.",
      "Gdy chcesz przekonwertować ścieżkę audio do wygodniejszego formatu."
    ],
    intro: {
      input: "Pliki wideo z audio albo bez audio.",
      output: "Plik audio w wybranym formacie albo plik MP4 bez dźwięku, zależnie od akcji."
    },
    fields: [
      {
        key: "extractAudioAction",
        label: "Akcja",
        type: "select",
        defaultValue: "Wyodrębnij audio",
        options: ["Wyodrębnij audio", "Usuń audio"],
        range: null,
        unit: null,
        required: true,
        explanation: "Wybiera, czy aplikacja ma zapisać sam dźwięk, czy przygotować film bez ścieżki audio.",
        practicalExample: "Wybierz Usuń audio, gdy chcesz opublikować film bez dźwięku.",
        warnings: []
      },
      {
        key: "extractAudioFormat",
        label: "Format audio",
        type: "select",
        defaultValue: "Oryginalne audio",
        options: ["original", "mp3", "aac", "opus", "ogg"],
        range: null,
        unit: null,
        required: true,
        explanation: "Określa format zapisywanego dźwięku. Original próbuje zachować oryginalne audio, jeśli jest to możliwe.",
        practicalExample: "MP3 albo AAC są zwykle najbardziej uniwersalne do codziennego użycia.",
        warnings: ["Opus i OGG mogą dawać dobrą kompresję, ale nie zawsze są tak wygodne na każdym urządzeniu."]
      },
      {
        key: "extractAudioBitrate",
        label: "Bitrate",
        type: "select",
        defaultValue: "192k",
        options: ["Opcje zależne od formatu"],
        range: null,
        unit: "kb/s",
        required: true,
        explanation: "Pojawia się tylko wtedy, gdy wybierzesz konkretny format audio zamiast original. Wyższy bitrate zwykle daje lepszą jakość i większy plik.",
        practicalExample: "192k jest rozsądnym wyborem do mowy i wielu nagrań, a 256k lub 320k warto rozważyć dla muzyki.",
        warnings: ["To pole nie jest potrzebne przy zachowaniu oryginalnego audio."]
      }
    ],
    batchProcessing: {
      supported: true,
      note: "Przy wielu filmach ta sama akcja i te same ustawienia audio zostaną zastosowane do każdego pliku z kolejki."
    },
    cpuLimit: {
      note: "Wyodrębnianie oryginalnego audio bywa lekkie, ale konwersja do innego formatu może już obciążać procesor przy większej liczbie plików."
    },
    warnings: ["Jeśli film nie ma ścieżki audio, operacja wyodrębniania nie będzie miała czego zapisać."],
    tips: ["Wybierz original, gdy zależy Ci na szybkim wyciągnięciu dźwięku bez świadomej zmiany formatu."]
  },

  rotate_video: {
    title: "Obróć wideo",
    category: "video",
    summary: "Ta zakładka poprawia orientację filmu albo tworzy lustrzane odbicie obrazu.",
    whenToUse: [
      "Gdy film został nagrany telefonem w złej orientacji.",
      "Gdy chcesz obrócić materiał o 90 lub 180 stopni.",
      "Gdy potrzebujesz odbicia lustrzanego obrazu."
    ],
    intro: {
      input: "Pliki wideo.",
      output: "Plik MP4 z obróconym lub odbitym obrazem."
    },
    fields: [
      {
        key: "rotation",
        label: "Opcje",
        type: "select",
        defaultValue: "Brak",
        options: ["Brak", "90° w prawo", "90° w lewo", "180°", "Odbicie lustrzane"],
        range: null,
        unit: null,
        required: true,
        explanation: "Wybiera sposób zmiany orientacji obrazu.",
        practicalExample: "Jeśli film leży bokiem, wybierz 90° w prawo albo 90° w lewo, zależnie od kierunku korekty.",
        warnings: []
      }
    ],
    batchProcessing: {
      supported: true,
      note: "Przy wielu filmach ta sama opcja obrotu zostanie zastosowana do wszystkich plików."
    },
    cpuLimit: {
      note: "Obrót wideo wymaga ponownego zapisania obrazu, więc przy wielu plikach CPU limit może pomóc ograniczyć obciążenie komputera."
    },
    warnings: ["Przed masowym przetwarzaniem upewnij się, że wszystkie filmy wymagają tej samej korekty."],
    tips: ["Opcja Brak jest przydatna jako bezpieczny punkt startowy, jeśli chcesz tylko sprawdzić układ parametrów."]
  },

  grayscale_video: {
    title: "Kolor i styl wideo",
    category: "video",
    summary: "Ta zakładka pozwala nałożyć preset kolorystyczny albo wykonać ręczne korekty jasności, kontrastu i nasycenia.",
    whenToUse: [
      "Gdy chcesz szybko nadać filmowi określony klimat.",
      "Gdy materiał jest zbyt ciemny, zbyt płaski albo ma za słabe kolory.",
      "Gdy chcesz przygotować czarno-białą, cieplejszą lub chłodniejszą wersję filmu."
    ],
    intro: {
      input: "Pliki wideo.",
      output: "Plik MP4 z zastosowanym stylem lub korektą kolorów."
    },
    fields: [
      {
        key: "styleMode",
        label: "Tryb",
        type: "select",
        defaultValue: "Brak zmian",
        options: ["Brak zmian", "Czarno-białe", "Czarno-białe kontrastowe", "Sepia", "Vintage", "Kolory mocniejsze", "Kolory słabsze", "Jaśniejsze", "Ciemniejsze", "Większy kontrast", "Cieplejszy obraz", "Chłodniejszy obraz", "Negatyw"],
        range: null,
        unit: null,
        required: true,
        explanation: "Wybiera gotowy styl obrazu. Brak zmian zostawia preset wyłączony, ale ręczne korekty nadal mogą działać.",
        practicalExample: "Sepia lub Vintage pasują do materiałów stylizowanych, a Cieplejszy obraz może pomóc przy chłodnym oświetleniu.",
        warnings: []
      },
      {
        key: "styleIntensity",
        label: "Intensywność efektu",
        type: "range",
        defaultValue: "100%",
        options: null,
        range: { min: 0, max: 100, step: 1 },
        unit: "%",
        required: true,
        explanation: "Określa, jak mocno działa wybrany preset.",
        practicalExample: "Jeśli efekt wygląda zbyt mocno, zmniejsz intensywność do 40-70%.",
        warnings: []
      },
      {
        key: "brightnessAdjust",
        label: "Jasność",
        type: "range",
        defaultValue: "0%",
        options: null,
        range: { min: -50, max: 50, step: 1 },
        unit: "%",
        required: true,
        explanation: "Dodatkowo rozjaśnia lub przyciemnia obraz. 0% oznacza brak dodatkowej korekty.",
        practicalExample: "Użyj dodatniej wartości, gdy film jest zbyt ciemny.",
        warnings: ["Zbyt duża jasność może wypalić jasne fragmenty obrazu."]
      },
      {
        key: "contrastAdjust",
        label: "Kontrast",
        type: "range",
        defaultValue: "0%",
        options: null,
        range: { min: -50, max: 100, step: 1 },
        unit: "%",
        required: true,
        explanation: "Zwiększa lub zmniejsza różnicę między jasnymi i ciemnymi partiami obrazu. 0% oznacza brak dodatkowej korekty.",
        practicalExample: "Lekki plus pomaga, gdy obraz wygląda płasko.",
        warnings: ["Zbyt wysoki kontrast może ukryć detale w cieniach i światłach."]
      },
      {
        key: "saturationAdjust",
        label: "Nasycenie",
        type: "range",
        defaultValue: "0%",
        options: null,
        range: { min: -100, max: 100, step: 1 },
        unit: "%",
        required: true,
        explanation: "Reguluje intensywność kolorów. 0% oznacza brak dodatkowej korekty.",
        practicalExample: "Ujemna wartość uspokaja kolory, dodatnia wzmacnia je.",
        warnings: ["Bardzo wysokie nasycenie może wyglądać nienaturalnie."]
      }
    ],
    batchProcessing: {
      supported: true,
      note: "Przy wielu filmach ten sam styl i te same korekty zostaną zastosowane do każdego pliku."
    },
    cpuLimit: {
      note: "Filtry obrazu wymagają przeliczania klatek, więc CPU limit jest przydatny przy długich filmach i wielu plikach."
    },
    warnings: ["Presety i ręczne korekty sumują się, więc mocne ustawienia mogą szybko dać przesadzony efekt."],
    tips: ["Najpierw ustaw preset, potem delikatnie dopracuj jasność, kontrast i nasycenie."]
  },

  add_watermark: {
    title: "Dodaj znak wodny",
    category: "video",
    summary: "Ta zakładka nakłada wybrany obraz jako znak wodny na film. Możesz sterować jego rozmiarem, przezroczystością i pozycją.",
    whenToUse: [
      "Gdy chcesz dodać logo, podpis lub oznaczenie autora do filmu.",
      "Gdy przygotowujesz materiały do publikacji i chcesz ograniczyć ryzyko nieautoryzowanego użycia.",
      "Gdy potrzebujesz tej samej grafiki na wielu filmach."
    ],
    intro: {
      input: "Plik wideo oraz dodatkowy plik obrazu znaku wodnego.",
      output: "Plik MP4 z nałożonym znakiem wodnym."
    },
    fields: [
      {
        key: "coverImage",
        label: "Plik znaku wodnego",
        type: "file",
        defaultValue: "Brak pliku",
        options: ["image/*"],
        range: null,
        unit: null,
        required: true,
        explanation: "Wybiera obraz, który zostanie nałożony na film jako znak wodny.",
        practicalExample: "Najlepiej użyć logo w PNG, zwłaszcza jeśli ma przezroczyste tło.",
        warnings: ["Bez wybranego obrazu znak wodny nie zostanie dodany."]
      },
      {
        key: "watermarkPosition",
        label: "Pozycja znaku wodnego",
        type: "select",
        defaultValue: "Prawy górny róg",
        options: ["Lewy górny róg", "Prawy górny róg", "Lewy dolny róg", "Prawy dolny róg", "Ręcznie suwakiem"],
        range: null,
        unit: null,
        required: true,
        explanation: "Wybiera miejsce, w którym znak wodny pojawi się w kadrze.",
        practicalExample: "Prawy górny róg często dobrze sprawdza się dla logo, jeśli nie zasłania ważnych elementów filmu.",
        warnings: []
      },
      {
        key: "watermarkSize",
        label: "Wielkość znaku",
        type: "range",
        defaultValue: "18%",
        options: null,
        range: { min: 1, max: 100, step: 1 },
        unit: "%",
        required: true,
        explanation: "Określa rozmiar znaku wodnego względem filmu. Obraz zachowuje proporcje, a użytkownik steruje skalą.",
        practicalExample: "Dla logo zwykle warto zacząć od 10-20%.",
        warnings: ["Zbyt duży znak wodny może zasłonić treść filmu."]
      },
      {
        key: "watermarkOpacity",
        label: "Przezroczystość",
        type: "range",
        defaultValue: "90%",
        options: null,
        range: { min: 0, max: 100, step: 1 },
        unit: "%",
        required: true,
        explanation: "Steruje widocznością znaku wodnego. Niższa wartość oznacza bardziej przezroczysty znak.",
        practicalExample: "60-80% może wyglądać subtelniej niż pełna widoczność.",
        warnings: ["0% sprawi, że znak wodny będzie niewidoczny."]
      },
      {
        key: "watermarkX",
        label: "Pozycja X",
        type: "range",
        defaultValue: "100%",
        options: null,
        range: { min: 0, max: 100, step: 1 },
        unit: "%",
        required: true,
        explanation: "Ustawia pozycję poziomą, gdy wybierzesz tryb ręczny.",
        practicalExample: "100% przesuwa znak w stronę prawej krawędzi.",
        warnings: ["Pole jest widoczne tylko dla pozycji ręcznej."]
      },
      {
        key: "watermarkY",
        label: "Pozycja Y",
        type: "range",
        defaultValue: "0%",
        options: null,
        range: { min: 0, max: 100, step: 1 },
        unit: "%",
        required: true,
        explanation: "Ustawia pozycję pionową, gdy wybierzesz tryb ręczny.",
        practicalExample: "0% oznacza okolice góry kadru, a większe wartości przesuwają znak niżej.",
        warnings: ["Pole jest widoczne tylko dla pozycji ręcznej."]
      }
    ],
    batchProcessing: {
      supported: true,
      note: "Przy wielu filmach ten sam wybrany znak wodny, rozmiar, przezroczystość i pozycja zostaną użyte dla całej kolejki."
    },
    cpuLimit: {
      note: "Nakładanie znaku wodnego wymaga przeliczenia obrazu, więc CPU limit ma sens szczególnie przy dłuższych filmach."
    },
    warnings: ["Sprawdź, czy znak wodny nie zasłania napisów, twarzy lub ważnych elementów kadru."],
    tips: ["Jeśli znak wodny ma być elegancki, zwykle lepiej użyć mniejszego rozmiaru i lekkiej przezroczystości."]
  },

  burn_subtitles: {
    title: "Wklej napisy",
    category: "video",
    summary: "Ta zakładka wypala napisy bezpośrednio w obraz filmu. Po przetworzeniu napisy są częścią obrazu, a nie osobną ścieżką do włączenia lub wyłączenia.",
    whenToUse: [
      "Gdy chcesz mieć pewność, że napisy będą widoczne w każdym odtwarzaczu.",
      "Gdy publikujesz film w miejscu, które nie obsługuje osobnych plików napisów.",
      "Gdy chcesz przygotować gotową wersję filmu z napisami na stałe."
    ],
    intro: {
      input: "Plik wideo oraz plik napisów SRT, VTT albo ASS.",
      output: "Plik MP4 z napisami wklejonymi w obraz."
    },
    fields: [
      {
        key: "subtitles",
        label: "Plik napisów",
        type: "file",
        defaultValue: "Brak pliku",
        options: [".srt", ".vtt", ".ass"],
        range: null,
        unit: null,
        required: true,
        explanation: "Wybiera plik napisów, który zostanie wypalony w obrazie filmu.",
        practicalExample: "Wybierz plik SRT z tym samym materiałem czasowym co film.",
        warnings: ["Jeżeli czasy w pliku napisów nie pasują do filmu, napisy będą pojawiać się w złych momentach."]
      }
    ],
    batchProcessing: {
      supported: true,
      note: "Przy wielu filmach aplikacja użyje wybranego pliku napisów zgodnie z obecną logiką zakładki. Najlepiej stosować to wtedy, gdy jeden plik napisów rzeczywiście pasuje do przetwarzanych filmów."
    },
    cpuLimit: {
      note: "Wypalanie napisów wymaga ponownego zapisania obrazu, więc CPU limit może być pomocny przy dłuższych materiałach."
    },
    warnings: ["Po wypaleniu napisów nie da się ich wyłączyć w odtwarzaczu, bo stają się częścią obrazu."],
    tips: ["Przed masowym przetwarzaniem sprawdź na jednym pliku, czy napisy mają właściwy timing i wygląd."]
  },

  video_speed: {
    title: "Zmień prędkość wideo",
    category: "video",
    summary: "Ta zakładka przyspiesza albo spowalnia film. Jeśli film ma audio, aplikacja dopasowuje także tempo dźwięku.",
    whenToUse: [
      "Gdy chcesz zrobić szybszą wersję nagrania.",
      "Gdy potrzebujesz spowolnić materiał, aby łatwiej zobaczyć szczegóły.",
      "Gdy chcesz przygotować efekt przyspieszenia lub zwolnienia bez ręcznego montażu."
    ],
    intro: {
      input: "Pliki wideo.",
      output: "Plik MP4 ze zmienioną prędkością obrazu i dopasowanym dźwiękiem, jeśli audio jest obecne."
    },
    fields: [
      {
        key: "speed",
        label: "Zmiana prędkości",
        type: "range",
        defaultValue: "0%",
        options: null,
        range: { min: -100, max: 100, step: 1 },
        unit: "%",
        required: true,
        explanation: "Steruje zmianą prędkości względem oryginału. 0% oznacza brak zmiany, wartości ujemne spowalniają, a dodatnie przyspieszają.",
        practicalExample: "+50% przygotuje wyraźnie szybszy materiał, a wartości na minusie dadzą wolniejszy ruch.",
        warnings: ["Skrajne wartości mogą dawać mniej naturalny ruch lub dźwięk."]
      }
    ],
    batchProcessing: {
      supported: true,
      note: "Przy wielu filmach ta sama zmiana prędkości zostanie zastosowana do każdego pliku."
    },
    cpuLimit: {
      note: "Zmiana prędkości wymaga przeliczenia obrazu i czasem audio, więc CPU limit przydaje się przy wielu lub długich filmach."
    },
    warnings: ["Nie traktuj skrajnego spowolnienia jako zatrzymania filmu. To po prostu najwolniejszy zakres przewidziany w aplikacji."],
    tips: ["Do naturalnie wyglądających zmian zwykle lepiej zaczynać od mniejszych wartości, np. -25% albo +25%."]
  },

  convert_audio: {
    title: "Format i parametry audio",
    category: "audio",
    summary: "Ta zakładka zmienia format audio oraz podstawowe parametry dźwięku, takie jak głośność, częstotliwość próbkowania i bitrate.",
    whenToUse: [
      "Gdy chcesz przekonwertować audio do MP3, WAV, FLAC, AAC, M4A, Opus, OGG albo AIFF.",
      "Gdy plik jest za duży i chcesz dobrać format lub bitrate.",
      "Gdy chcesz wyrównać głośność albo lekko podbić poziom nagrania."
    ],
    intro: {
      input: "Pliki audio, np. MP3, WAV, FLAC, OGG, Opus, AAC, M4A, AIFF albo WMA.",
      output: "Plik audio w wybranym formacie."
    },
    fields: [
      {
        key: "audioFormat",
        label: "Format docelowy",
        type: "select",
        defaultValue: "MP3",
        options: ["MP3", "WAV", "FLAC", "OGG Vorbis", "Opus", "AAC", "M4A", "AIFF"],
        range: null,
        unit: null,
        required: true,
        explanation: "Wybiera format pliku wynikowego. Różne formaty mają różną zgodność, jakość i rozmiar.",
        practicalExample: "MP3 jest dobry do codziennego użycia, a WAV lub FLAC częściej wybiera się do pracy z audio lub archiwizacji.",
        warnings: ["Opus i OGG są dobre do kompresji, ale kompatybilność zależy od programu lub urządzenia."]
      },
      {
        key: "normalizeLoudness",
        label: "Normalizacja głośności",
        type: "checkbox",
        defaultValue: "Wyłączone",
        options: ["Wyłączone", "Włączone"],
        range: null,
        unit: null,
        required: false,
        explanation: "Próbuje wyrównać odbieraną głośność nagrania do bardziej przewidywalnego poziomu.",
        practicalExample: "Włącz normalizację, gdy pliki z różnych źródeł mają bardzo różną głośność.",
        warnings: ["Normalizacja zmienia poziom nagrania, więc warto odsłuchać wynik przy ważnych materiałach."]
      },
      {
        key: "volumeBoostPercent",
        label: "Zwiększ głośność",
        type: "range",
        defaultValue: "0%",
        options: null,
        range: { min: 0, max: 200, step: 5 },
        unit: "%",
        required: true,
        explanation: "Dodatkowo podbija głośność. 0% oznacza brak ręcznego zwiększenia.",
        practicalExample: "Użyj niewielkiego podbicia, gdy nagranie jest za ciche mimo poprawnego odtwarzania.",
        warnings: ["Zbyt duże podbicie może powodować przesterowanie, czyli nieprzyjemne zniekształcenia."]
      },
      {
        key: "outputSampleRate",
        label: "Częstotliwość wyjściowa",
        type: "select",
        defaultValue: "44100 Hz dla MP3",
        options: ["96000", "88200", "64000", "48000", "44100", "32000", "24000", "22050", "16000", "12000", "11025", "8000"],
        range: null,
        unit: "Hz",
        required: true,
        explanation: "Określa częstotliwość próbkowania, czyli ile razy na sekundę zapisywany jest sygnał audio. Aplikacja waliduje dostępność zależnie od formatu.",
        practicalExample: "44,1 kHz jest typowe dla muzyki, a 48 kHz często spotyka się w materiałach wideo.",
        warnings: ["Nie każdy format obsługuje każdą częstotliwość."]
      },
      {
        key: "bitrate",
        label: "Bitrate audio",
        type: "select",
        defaultValue: "320k",
        options: ["96k", "128k", "160k", "192k", "256k", "320k"],
        range: null,
        unit: "kb/s",
        required: true,
        explanation: "Wpływa na rozmiar i jakość pliku w formatach stratnych. Wyższy bitrate zwykle daje lepszy dźwięk i większy plik.",
        practicalExample: "192k bywa wystarczające do mowy, a 256k lub 320k częściej wybiera się do muzyki.",
        warnings: ["Bitrate nie ma takiego samego znaczenia dla każdego formatu."]
      }
    ],
    batchProcessing: {
      supported: true,
      note: "Przy wielu plikach audio te same ustawienia formatu i parametrów zostaną zastosowane do całej kolejki."
    },
    cpuLimit: {
      note: "Konwersja audio zwykle jest lżejsza niż wideo, ale przy dużej liczbie plików CPU limit nadal pomaga spokojnie pracować na komputerze."
    },
    warnings: ["Nie podbijaj głośności na ślepo przy ważnych nagraniach, bo można łatwo doprowadzić do zniekształceń."],
    tips: ["Do codziennego użycia najprościej zacząć od MP3 lub M4A, a do większej kontroli nad jakością wybrać WAV albo FLAC."]
  },

  trim_audio: {
    title: "Przytnij audio",
    category: "audio",
    summary: "Ta zakładka wycina fragment pliku audio od wskazanego czasu startu przez określoną długość.",
    whenToUse: [
      "Gdy chcesz zostawić tylko wybrany fragment nagrania.",
      "Gdy przygotowujesz krótki wycinek rozmowy, muzyki albo efektu dźwiękowego.",
      "Gdy chcesz usunąć ciszę z początku lub końca pliku."
    ],
    intro: {
      input: "Pliki audio.",
      output: "Plik MP3 z wybranym fragmentem audio."
    },
    fields: [
      {
        key: "startTime",
        label: "Czas początkowy",
        type: "text",
        defaultValue: "00:00:00",
        options: null,
        range: null,
        unit: "HH:MM:SS",
        required: true,
        explanation: "Moment, od którego zaczyna się wycinany fragment.",
        practicalExample: "00:02:10 zacznie wycinek od 2 minut i 10 sekund.",
        warnings: ["Format musi mieć postać HH:MM:SS."]
      },
      {
        key: "duration",
        label: "Czas trwania",
        type: "text",
        defaultValue: "00:00:00",
        options: null,
        range: null,
        unit: "HH:MM:SS",
        required: true,
        explanation: "Długość fragmentu do zapisania. To nie jest czas końcowy.",
        practicalExample: "Czas trwania 00:00:30 zapisze około 30 sekund audio.",
        warnings: ["Przy wielu plikach upewnij się, że każdy z nich jest wystarczająco długi."]
      }
    ],
    batchProcessing: {
      supported: true,
      note: "Przy wielu plikach ten sam czas startu i ta sama długość zostaną użyte dla każdego nagrania."
    },
    cpuLimit: {
      note: "Przycinanie audio jest zwykle dość lekkie, ale CPU limit może być przydatny przy dużych kolejkach."
    },
    warnings: ["Czas trwania oznacza długość fragmentu, nie godzinę zakończenia."],
    tips: ["Przed wpisaniem czasu warto odsłuchać nagranie i zanotować dokładny moment startu."]
  },

  audio_settings: {
    title: "Ustawienia audio",
    category: "audio",
    summary: "Ta zakładka łączy kilka prostych operacji audio: zmianę kanałów, odwrócenie nagrania oraz fade in i fade out.",
    whenToUse: [
      "Gdy chcesz zamienić audio na mono albo stereo.",
      "Gdy potrzebujesz odwrócić nagranie od końca do początku.",
      "Gdy chcesz dodać łagodne wejście lub wyciszenie na końcu."
    ],
    intro: {
      input: "Pliki audio.",
      output: "Plik MP3 z wybranymi ustawieniami audio."
    },
    fields: [
      {
        key: "audioChannelMode",
        label: "Kanały audio",
        type: "select",
        defaultValue: "Bez zmian",
        options: ["Bez zmian", "Mono", "Stereo"],
        range: null,
        unit: null,
        required: true,
        explanation: "Określa, czy układ kanałów ma zostać zachowany, zmieniony na mono albo stereo.",
        practicalExample: "Mono sprawdzi się przy mowie, jeśli chcesz uprościć plik i uniknąć różnic między kanałami.",
        warnings: []
      },
      {
        key: "reverseAudioEnabled",
        label: "Odwróć audio",
        type: "checkbox",
        defaultValue: "Wyłączone",
        options: ["Wyłączone", "Włączone"],
        range: null,
        unit: null,
        required: false,
        explanation: "Odtwarza nagranie od końca do początku.",
        practicalExample: "Przydatne do efektów kreatywnych i eksperymentów dźwiękowych.",
        warnings: ["Odwrócone audio zwykle nie nadaje się do normalnego odsłuchu mowy."]
      },
      {
        key: "fadeInDuration",
        label: "Fade in",
        type: "range",
        defaultValue: "0 s",
        options: null,
        range: { min: 0, max: 30, step: 0.1 },
        unit: "s",
        required: true,
        explanation: "Dodaje stopniowe narastanie głośności na początku nagrania.",
        practicalExample: "1-2 sekundy fade in pomagają uniknąć nagłego wejścia dźwięku.",
        warnings: []
      },
      {
        key: "fadeOutDuration",
        label: "Fade out",
        type: "range",
        defaultValue: "0 s",
        options: null,
        range: { min: 0, max: 30, step: 0.1 },
        unit: "s",
        required: true,
        explanation: "Dodaje stopniowe wyciszenie na końcu nagrania.",
        practicalExample: "Kilka sekund fade out dobrze sprawdza się przy muzyce lub nagraniach bez naturalnego zakończenia.",
        warnings: []
      }
    ],
    batchProcessing: {
      supported: true,
      note: "Przy wielu plikach te same ustawienia kanałów, odwrócenia i fade zostaną zastosowane do każdego nagrania."
    },
    cpuLimit: {
      note: "Te operacje są zwykle umiarkowanie lekkie, ale przy dużej liczbie plików niższy CPU limit może pomóc utrzymać płynną pracę komputera."
    },
    warnings: ["Aplikacja może wymagać, żeby wybrać przynajmniej jedną realną zmianę zamiast uruchamiać pustą operację."],
    tips: ["Kilka ustawień można połączyć w jednym przebiegu, np. stereo na mono oraz fade out."]
  },

  add_metadata: {
    title: "Podaj metadane",
    category: "audio",
    summary: "Ta zakładka pozwala uzupełnić lub usunąć metadane audio, takie jak artysta, tytuł, data, gatunek i okładka.",
    whenToUse: [
      "Gdy chcesz uporządkować bibliotekę muzyki lub nagrań.",
      "Gdy pliki nie mają tytułów, artystów albo okładek.",
      "Gdy chcesz usunąć okładkę albo wszystkie metadane z pliku."
    ],
    intro: {
      input: "Pliki audio oraz opcjonalny obraz okładki.",
      output: "Plik audio z uzupełnionymi, zmienionymi albo usuniętymi metadanymi."
    },
    fields: [
      {
        key: "coverImage",
        label: "Plik okładki",
        type: "file",
        defaultValue: "Brak pliku",
        options: ["image/*"],
        range: null,
        unit: null,
        required: false,
        explanation: "Wybiera obraz, który ma zostać zapisany jako okładka pliku audio.",
        practicalExample: "Wybierz wspólną okładkę albumu dla kilku utworów z tej samej płyty.",
        warnings: ["Nie każdy format i odtwarzacz obsługuje okładki w ten sam sposób."]
      },
      {
        key: "metadataArtist",
        label: "Artysta",
        type: "text",
        defaultValue: "Puste",
        options: null,
        range: null,
        unit: null,
        required: false,
        explanation: "Nazwa wykonawcy, autora albo źródła nagrania.",
        practicalExample: "Wpisz nazwę zespołu, podcastera albo autora nagrania.",
        warnings: []
      },
      {
        key: "metadataTitle",
        label: "Tytuł",
        type: "text",
        defaultValue: "Puste",
        options: null,
        range: null,
        unit: null,
        required: false,
        explanation: "Tytuł utworu lub nagrania.",
        practicalExample: "Dla pojedynczego pliku wpisz właściwy tytuł nagrania.",
        warnings: ["Przy wielu plikach ten sam tytuł rzadko ma sens dla wszystkich utworów."]
      },
      {
        key: "metadataReleaseDate",
        label: "Data wydania",
        type: "text",
        defaultValue: "Puste",
        options: null,
        range: null,
        unit: null,
        required: false,
        explanation: "Data albo rok wydania zapisywany w metadanych.",
        practicalExample: "Możesz wpisać np. 2024 albo 2024-05-11, zależnie od tego, jak chcesz porządkować pliki.",
        warnings: ["Nie każdy format zapisuje datę dokładnie w ten sam sposób."]
      },
      {
        key: "metadataGenre",
        label: "Gatunek",
        type: "text",
        defaultValue: "Puste",
        options: null,
        range: null,
        unit: null,
        required: false,
        explanation: "Gatunek muzyczny albo kategoria nagrania.",
        practicalExample: "Wpisz Podcast, Rock, Audiobook albo własną kategorię.",
        warnings: []
      },
      {
        key: "removeCover",
        label: "Usuń okładkę",
        type: "checkbox",
        defaultValue: "Wyłączone",
        options: ["Wyłączone", "Włączone"],
        range: null,
        unit: null,
        required: false,
        explanation: "Usuwa okładkę z pliku, jeśli format i plik ją posiadają.",
        practicalExample: "Użyj tego, gdy plik ma złą albo niepotrzebną grafikę.",
        warnings: ["Nie włączaj tego razem z dodawaniem nowej okładki, jeśli Twoim celem jest jej zachowanie."]
      },
      {
        key: "removeAllMetadata",
        label: "Usuń wszystkie metadane",
        type: "checkbox",
        defaultValue: "Wyłączone",
        options: ["Wyłączone", "Włączone"],
        range: null,
        unit: null,
        required: false,
        explanation: "Czyści metadane z pliku, czyli informacje opisowe zapisane wewnątrz audio.",
        practicalExample: "Przydatne, gdy chcesz usunąć stare lub błędne opisy przed udostępnieniem pliku.",
        warnings: ["Może usunąć informacje potrzebne do porządkowania biblioteki, np. artystę, album, tytuł lub datę."]
      }
    ],
    batchProcessing: {
      supported: true,
      note: "Przy wielu plikach aplikacja otwiera osobny modal do metadanych i okładek. To ważne, bo wspólna okładka może pasować do całego albumu, ale tytuły utworów zwykle powinny być ustawiane osobno."
    },
    cpuLimit: {
      note: "Zmiana metadanych zwykle nie jest bardzo ciężka, ale przy wielu plikach niższy CPU limit może ograniczyć chwilowe obciążenie komputera."
    },
    warnings: ["Usunięcie wszystkich metadanych jest trudne do cofnięcia bez oryginalnych danych, więc używaj tej opcji świadomie."],
    tips: ["Przy albumach ustaw wspólnego artystę i okładkę, ale tytuły najlepiej dopracować osobno dla każdego pliku."]
  },

  audio_speed: {
    title: "Zmień prędkość audio",
    category: "audio",
    summary: "Ta zakładka zmienia tempo odtwarzania audio. Wolniejsze tempo wydłuża plik, a szybsze tempo go skraca.",
    whenToUse: [
      "Gdy chcesz spowolnić nagranie do odsłuchu lub analizy.",
      "Gdy chcesz przyspieszyć mowę, podcast albo notatkę głosową.",
      "Gdy potrzebujesz dopasować długość audio do innego materiału."
    ],
    intro: {
      input: "Pliki audio.",
      output: "Plik MP3 ze zmienionym tempem audio."
    },
    fields: [
      {
        key: "speed",
        label: "Prędkość",
        type: "range",
        defaultValue: "0%",
        options: null,
        range: { min: -50, max: 100, step: 1 },
        unit: "%",
        required: true,
        explanation: "Zmienia tempo względem oryginału. 0% oznacza brak zmiany, wartości ujemne spowalniają, a dodatnie przyspieszają.",
        practicalExample: "-25% daje wolniejsze audio, a +50% szybsze odtwarzanie.",
        warnings: ["Skrajne wartości mogą brzmieć nienaturalnie, szczególnie przy muzyce i głosie."]
      }
    ],
    batchProcessing: {
      supported: true,
      note: "Przy wielu plikach ta sama zmiana tempa zostanie zastosowana do każdego nagrania."
    },
    cpuLimit: {
      note: "Zmiana tempa audio jest umiarkowanie lekka, ale przy wielu długich nagraniach CPU limit może poprawić komfort pracy."
    },
    warnings: ["Szybsze tempo skraca plik, wolniejsze tempo go wydłuża. To normalne zachowanie tej operacji."],
    tips: ["Do mowy zwykle warto zaczynać od niewielkich zmian, żeby zachować naturalne brzmienie."]
  },

  resize_image: {
    title: "Rozmiar i format",
    category: "image",
    summary: "Ta zakładka zmienia proporcje, rozmiar i format obrazu. Przy niedopasowaniu proporcji aplikacja może poprosić o wybór kadru.",
    whenToUse: [
      "Gdy chcesz przygotować zdjęcie pod social media, stronę albo miniaturę.",
      "Gdy potrzebujesz zmienić format obrazu.",
      "Gdy kilka zdjęć ma mieć ten sam rozmiar i proporcje."
    ],
    intro: {
      input: "Pliki obrazów, np. PNG, JPG, JPEG, WebP, BMP, GIF, TIFF.",
      output: "Obraz w wybranym rozmiarze i formacie."
    },
    fields: [
      {
        key: "imageAspectRatio",
        label: "Proporcje",
        type: "select",
        defaultValue: "1:1",
        options: ["1:1", "16:9", "9:16", "4:3", "3:4", "3:2", "2:3", "5:4", "4:5", "21:9", "9:21", "2:1", "1:2", "18:9", "9:18", "19.5:9", "9:19.5", "20:9", "9:20", "5:7", "7:5"],
        range: null,
        unit: null,
        required: true,
        explanation: "Wybiera docelowe proporcje obrazu, czyli relację szerokości do wysokości.",
        practicalExample: "1:1 sprawdzi się do kwadratowych miniatur, a 9:16 do pionowych materiałów na telefon.",
        warnings: ["Zmiana proporcji może wymagać kadrowania."]
      },
      {
        key: "imageResizePreset",
        label: "Rozmiar docelowy",
        type: "select",
        defaultValue: "1080x1080",
        options: ["Presety zależne od proporcji", "Ręcznie"],
        range: null,
        unit: "px",
        required: true,
        explanation: "Wybiera gotowy rozmiar pasujący do wybranych proporcji albo tryb ręczny.",
        practicalExample: "Dla proporcji 1:1 możesz wybrać np. 1080x1080 do uniwersalnej grafiki.",
        warnings: []
      },
      {
        key: "imageCustomWidth",
        label: "Szerokość ręczna",
        type: "number",
        defaultValue: "1920",
        options: null,
        range: { min: 1, max: 8192 },
        unit: "px",
        required: true,
        explanation: "Pozwala wpisać własną szerokość w trybie ręcznym.",
        practicalExample: "Wpisz 1200, jeśli potrzebujesz grafiki o szerokości 1200 pikseli.",
        warnings: ["Pole jest używane tylko przy ręcznym rozmiarze."]
      },
      {
        key: "imageCustomHeight",
        label: "Wysokość ręczna",
        type: "number",
        defaultValue: "1080",
        options: null,
        range: { min: 1, max: 8192 },
        unit: "px",
        required: true,
        explanation: "Pozwala wpisać własną wysokość w trybie ręcznym.",
        practicalExample: "Wpisz 630, jeśli przygotowujesz obraz 1200x630.",
        warnings: ["Pole jest używane tylko przy ręcznym rozmiarze."]
      },
      {
        key: "imageOutputFormat",
        label: "Format wyjściowy",
        type: "select",
        defaultValue: "PNG",
        options: ["JPG", "PNG", "WebP", "BMP", "TIFF"],
        range: null,
        unit: null,
        required: true,
        explanation: "Wybiera format zapisywanego obrazu.",
        practicalExample: "JPG jest dobry do zdjęć, PNG do jakości i przezroczystości, a WebP do internetu.",
        warnings: ["BMP i TIFF są bardziej specjalistyczne i mogą tworzyć większe pliki."]
      }
    ],
    batchProcessing: {
      supported: true,
      note: "Przy wielu obrazach te same proporcje, rozmiar i format zostaną użyte dla całej kolejki. Jeśli obrazy wymagają kadrowania, aplikacja może pokazać kolejkę kadrowania."
    },
    cpuLimit: {
      note: "Zmiana rozmiaru obrazów jest zwykle szybka, ale przy dużych zdjęciach lub wielu plikach CPU limit może ograniczyć obciążenie."
    },
    warnings: ["Kadrowanie może usunąć fragmenty obrazu, więc warto zatwierdzić kadr świadomie."],
    tips: ["Do internetu często dobrym wyborem jest WebP albo JPG, a do grafik z przezroczystością PNG."]
  },

  rotate_image: {
    title: "Obrót i odbicie",
    category: "image",
    summary: "Ta zakładka obraca obraz i pozwala odbić go poziomo albo pionowo.",
    whenToUse: [
      "Gdy zdjęcie ma złą orientację.",
      "Gdy potrzebujesz obrócić grafikę o 90 lub 180 stopni.",
      "Gdy chcesz stworzyć odbicie poziome albo pionowe."
    ],
    intro: {
      input: "Pliki obrazów.",
      output: "Plik PNG z obróconym lub odbitym obrazem."
    },
    fields: [
      {
        key: "rotation",
        label: "Obrót",
        type: "select",
        defaultValue: "Brak",
        options: ["Brak", "90° w prawo", "90° w lewo", "180°"],
        range: null,
        unit: null,
        required: true,
        explanation: "Wybiera obrót obrazu.",
        practicalExample: "Użyj 90° w prawo, jeśli zdjęcie jest przechylone w lewo.",
        warnings: []
      },
      {
        key: "flipHorizontal",
        label: "Odbicie poziome",
        type: "checkbox",
        defaultValue: "Wyłączone",
        options: ["Wyłączone", "Włączone"],
        range: null,
        unit: null,
        required: false,
        explanation: "Odbija obraz jak w lustrze w osi poziomej.",
        practicalExample: "Przydatne, gdy chcesz odwrócić kierunek patrzenia lub układ kadru.",
        warnings: []
      },
      {
        key: "flipVertical",
        label: "Odbicie pionowe",
        type: "checkbox",
        defaultValue: "Wyłączone",
        options: ["Wyłączone", "Włączone"],
        range: null,
        unit: null,
        required: false,
        explanation: "Odwraca obraz górą do dołu.",
        practicalExample: "Użyj, gdy obraz został zapisany do góry nogami lub chcesz uzyskać efekt lustrzany w pionie.",
        warnings: []
      }
    ],
    batchProcessing: {
      supported: true,
      note: "Przy wielu obrazach ten sam obrót i te same odbicia zostaną zastosowane do wszystkich plików."
    },
    cpuLimit: {
      note: "Ta operacja jest zwykle lekka, ale przy bardzo dużych obrazach lub wielu plikach CPU limit nadal może pomóc."
    },
    warnings: ["Przy masowym przetwarzaniu upewnij się, że wszystkie obrazy wymagają tego samego obrotu."],
    tips: ["Możesz łączyć obrót i odbicia, jeśli taki efekt jest potrzebny."]
  },

  grayscale_image: {
    title: "Czarno-białe",
    category: "image",
    summary: "Ta zakładka zamienia obraz na czarno-biały i pozwala dobrać charakter efektu oraz dodatkowe korekty.",
    whenToUse: [
      "Gdy chcesz przygotować czarno-białą wersję zdjęcia.",
      "Gdy obraz ma mieć mocniejszy, łagodniejszy albo ciemniejszy styl.",
      "Gdy chcesz szybko wyrównać kontrast i jasność po konwersji."
    ],
    intro: {
      input: "Pliki obrazów.",
      output: "Plik PNG z efektem czarno-białym."
    },
    fields: [
      {
        key: "blackWhiteMode",
        label: "Tryb efektu",
        type: "select",
        defaultValue: "Klasyczny",
        options: ["Klasyczny", "Jasny", "Kontrastowy", "Ciemny", "Miękki"],
        range: null,
        unit: null,
        required: true,
        explanation: "Wybiera charakter czarno-białej konwersji.",
        practicalExample: "Kontrastowy sprawdzi się przy mocnym efekcie, a Miękki przy łagodniejszym wyglądzie.",
        warnings: []
      },
      {
        key: "blackWhiteIntensity",
        label: "Intensywność",
        type: "range",
        defaultValue: "100%",
        options: null,
        range: { min: 0, max: 100, step: 1 },
        unit: "%",
        required: true,
        explanation: "Określa siłę efektu czarno-białego.",
        practicalExample: "100% daje pełny efekt, niższe wartości zostawiają więcej pierwotnego charakteru obrazu.",
        warnings: []
      },
      {
        key: "blackWhiteContrast",
        label: "Kontrast",
        type: "range",
        defaultValue: "0%",
        options: null,
        range: { min: -100, max: 100, step: 1 },
        unit: "%",
        required: true,
        explanation: "Dodatkowo zwiększa lub zmniejsza kontrast po zastosowaniu efektu.",
        practicalExample: "Dodaj trochę kontrastu, gdy czarno-biały obraz wygląda zbyt płasko.",
        warnings: ["Zbyt wysoki kontrast może ukryć szczegóły."]
      },
      {
        key: "blackWhiteBrightness",
        label: "Jasność",
        type: "range",
        defaultValue: "0%",
        options: null,
        range: { min: -100, max: 100, step: 1 },
        unit: "%",
        required: true,
        explanation: "Dodatkowo rozjaśnia lub przyciemnia wynik.",
        practicalExample: "Użyj dodatniej wartości, jeśli zdjęcie po konwersji jest za ciemne.",
        warnings: ["Zbyt duża jasność może wypalić jasne obszary."]
      }
    ],
    batchProcessing: {
      supported: true,
      note: "Przy wielu obrazach ten sam tryb i te same korekty zostaną zastosowane do całej kolejki."
    },
    cpuLimit: {
      note: "Przy wielu dużych zdjęciach CPU limit może pomóc ograniczyć obciążenie, choć pojedyncze obrazy zwykle przetwarzają się szybko."
    },
    warnings: ["Mocne korekty jasności i kontrastu mogą szybko zmienić charakter zdjęcia."],
    tips: ["Najpierw wybierz tryb efektu, a dopiero potem dopracuj intensywność, kontrast i jasność."]
  },

  sharpness_image: {
    title: "Ostrość",
    category: "image",
    summary: "Ta zakładka pozwala wyostrzyć obraz albo go rozmyć. Obie regulacje warto stosować świadomie, bo wpływają na detale i krawędzie.",
    whenToUse: [
      "Gdy zdjęcie wygląda zbyt miękko i chcesz podbić detale.",
      "Gdy chcesz zmiękczyć obraz przez rozmycie.",
      "Gdy przygotowujesz prostą korektę ostrości bez otwierania edytora graficznego."
    ],
    intro: {
      input: "Pliki obrazów.",
      output: "Plik PNG z wyostrzeniem, rozmyciem albo kombinacją obu efektów."
    },
    fields: [
      {
        key: "sharpenAmount",
        label: "Wyostrzenie",
        type: "range",
        defaultValue: "0%",
        options: null,
        range: { min: 0, max: 100, step: 1 },
        unit: "%",
        required: true,
        explanation: "Podbija krawędzie i detale, przez co obraz może wyglądać ostrzej.",
        practicalExample: "Użyj niewielkiej wartości, jeśli zdjęcie jest lekko miękkie.",
        warnings: ["Zbyt mocne wyostrzenie może tworzyć nienaturalne obwódki i szum."]
      },
      {
        key: "blurStrength",
        label: "Rozmycie",
        type: "range",
        defaultValue: "0%",
        options: null,
        range: { min: 0, max: 100, step: 1 },
        unit: "%",
        required: true,
        explanation: "Zmiękcza obraz i zmniejsza widoczność detali.",
        practicalExample: "Użyj rozmycia, jeśli chcesz złagodzić obraz albo uzyskać bardziej miękki efekt.",
        warnings: ["Duże rozmycie szybko usuwa szczegóły z obrazu."]
      }
    ],
    batchProcessing: {
      supported: true,
      note: "Przy wielu obrazach te same wartości wyostrzenia i rozmycia zostaną zastosowane do wszystkich plików."
    },
    cpuLimit: {
      note: "Filtry ostrości i rozmycia są zwykle szybkie dla pojedynczych obrazów, ale CPU limit może się przydać przy większej kolejce."
    },
    warnings: ["Używanie mocnego wyostrzenia i mocnego rozmycia jednocześnie może dać mniej przewidywalny efekt."],
    tips: ["Najczęściej lepiej wybrać jeden główny kierunek: albo wyostrzenie, albo rozmycie."]
  }
};

export function getLocalizedHelpAuthorSignature(language = "pl") {
  return normalizeHelpLanguage(language) === "en"
    ? HELP_AUTHOR_SIGNATURE_EN
    : HELP_AUTHOR_SIGNATURE;
}

export function getLocalizedGlobalCpuLimitHelp(language = "pl") {
  return normalizeHelpLanguage(language) === "en"
    ? mergeHelpValue(GLOBAL_CPU_LIMIT_HELP, GLOBAL_CPU_LIMIT_HELP_EN)
    : GLOBAL_CPU_LIMIT_HELP;
}

export function getLocalizedDefaultHelpEntry(language = "pl") {
  return normalizeHelpLanguage(language) === "en"
    ? mergeHelpValue(DEFAULT_HELP_ENTRY, DEFAULT_HELP_ENTRY_EN)
    : DEFAULT_HELP_ENTRY;
}

export function getLocalizedOperationHelp(operationId, language = "pl") {
  const baseEntry = OPERATION_HELP[operationId] || null;
  if (!baseEntry) {
    return null;
  }

  if (normalizeHelpLanguage(language) !== "en") {
    return baseEntry;
  }

  return mergeHelpValue(baseEntry, OPERATION_HELP_EN[operationId] || {});
}

function normalizeHelpLanguage(language) {
  return language === "en" ? "en" : "pl";
}

function mergeHelpValue(baseValue, overrideValue) {
  if (overrideValue === undefined) {
    return baseValue;
  }

  if (Array.isArray(baseValue)) {
    return Array.isArray(overrideValue) ? overrideValue : baseValue;
  }

  if (isPlainObject(baseValue) && isPlainObject(overrideValue)) {
    const merged = { ...baseValue };
    Object.keys(overrideValue).forEach((key) => {
      merged[key] = mergeHelpValue(baseValue[key], overrideValue[key]);
    });
    return merged;
  }

  return overrideValue;
}

function isPlainObject(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}
