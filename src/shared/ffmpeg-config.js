import { normalizeLanguage, tForLanguage } from "./i18n/index.js";

export const CATEGORY_META = {
  video: { label: "Wideo" },
  audio: { label: "Audio" },
  image: { label: "Obrazy" },
};

export const FFMPEG_GLOBAL_ARGS = ["-y", "-hide_banner", "-nostdin"];

function translateConfigValidation(context, key, params, fallback) {
  return tForLanguage(normalizeLanguage(context?.language), key, params, fallback);
}

export const IMAGE_ASPECT_RATIO_OPTIONS = [
  { value: "1:1", label: "1:1" },
  { value: "16:9", label: "16:9" },
  { value: "9:16", label: "9:16" },
  { value: "4:3", label: "4:3" },
  { value: "3:4", label: "3:4" },
  { value: "3:2", label: "3:2" },
  { value: "2:3", label: "2:3" },
  { value: "5:4", label: "5:4" },
  { value: "4:5", label: "4:5" },
  { value: "21:9", label: "21:9" },
  { value: "9:21", label: "9:21" },
  { value: "2:1", label: "2:1" },
  { value: "1:2", label: "1:2" },
  { value: "18:9", label: "18:9" },
  { value: "9:18", label: "9:18" },
  { value: "19.5:9", label: "19.5:9" },
  { value: "9:19.5", label: "9:19.5" },
  { value: "20:9", label: "20:9" },
  { value: "9:20", label: "9:20" },
  { value: "5:7", label: "5:7" },
  { value: "7:5", label: "7:5" }
];

export const IMAGE_INPUT_ASPECT_RATIO_CANDIDATES = [
  { key: "1:1", width: 1, height: 1 },
  { key: "4:3", width: 4, height: 3 },
  { key: "3:4", width: 3, height: 4 },
  { key: "3:2", width: 3, height: 2 },
  { key: "2:3", width: 2, height: 3 },
  { key: "5:4", width: 5, height: 4 },
  { key: "4:5", width: 4, height: 5 },
  { key: "16:9", width: 16, height: 9 },
  { key: "9:16", width: 9, height: 16 },
  { key: "21:9", width: 21, height: 9 },
  { key: "9:21", width: 9, height: 21 },
  { key: "2:1", width: 2, height: 1 },
  { key: "1:2", width: 1, height: 2 },
  { key: "18:9", width: 18, height: 9 },
  { key: "9:18", width: 9, height: 18 },
  { key: "19.5:9", width: 19.5, height: 9 },
  { key: "9:19.5", width: 9, height: 19.5 },
  { key: "20:9", width: 20, height: 9 },
  { key: "9:20", width: 9, height: 20 },
  { key: "5:7", width: 5, height: 7 },
  { key: "7:5", width: 7, height: 5 }
];

export const VIDEO_BITRATE_OPTIONS = [
  { value: "1M", label: "1 Mb/s" },
  { value: "1.5M", label: "1.5 Mb/s (SD)" },
  { value: "2M", label: "2 Mb/s" },
  { value: "2.5M", label: "2.5 Mb/s" },
  { value: "3M", label: "3 Mb/s" },
  { value: "4M", label: "4 Mb/s (HD)" },
  { value: "5M", label: "5 Mb/s" },
  { value: "6M", label: "6 Mb/s (Full HD)" },
  { value: "7.5M", label: "7.5 Mb/s" },
  { value: "8M", label: "8 Mb/s" },
  { value: "10M", label: "10 Mb/s" },
  { value: "12M", label: "12 Mb/s" },
  { value: "16M", label: "16 Mb/s (2K)" },
  { value: "20M", label: "20 Mb/s" },
  { value: "24M", label: "24 Mb/s (4K)" },
  { value: "30M", label: "30 Mb/s" },
  { value: "35M", label: "35 Mb/s" },
  { value: "40M", label: "40 Mb/s" },
  { value: "45M", label: "45 Mb/s" },
  { value: "50M", label: "50 Mb/s" },
  { value: "60M", label: "60 Mb/s" },
  { value: "80M", label: "80 Mb/s (8K)" },
  { value: "100M", label: "100 Mb/s" },
  { value: "120M", label: "120 Mb/s" }
];

export const GIF_FPS_OPTIONS = [
  { value: "8", label: "8 FPS - bardzo lekki" },
  { value: "10", label: "10 FPS - lekki" },
  { value: "12", label: "12 FPS - standard" },
  { value: "15", label: "15 FPS - płynniejszy" },
  { value: "24", label: "24 FPS - filmowy" },
  { value: "25", label: "25 FPS - PAL / social" },
  { value: "30", label: "30 FPS - płynny" },
  { value: "50", label: "50 FPS - bardzo ciężki" },
  { value: "60", label: "60 FPS - ekstremalnie ciężki" }
];

export const GIF_RESOLUTION_OPTIONS = [
  { value: "240p", label: "240p - bardzo mały plik" },
  { value: "360p", label: "360p - lekki" },
  { value: "480p", label: "480p - standard" },
  { value: "720p", label: "720p - wysoka jakość" },
  { value: "1080p", label: "1080p - bardzo ciężkie" },
  { value: "original", label: "Oryginalna rozdzielczość - ekstremalnie ciężkie" }
];

export const VIDEO_RESOLUTION_PRESETS = {
  "4k_landscape": {
    label: "4K poziome",
    width: 3840,
    height: 2160
  },
  "fullhd_landscape": {
    label: "Full HD poziome",
    width: 1920,
    height: 1080
  },
  "hd_landscape": {
    label: "HD poziome",
    width: 1280,
    height: 720
  },
  "4k_portrait": {
    label: "4K pionowe",
    width: 2160,
    height: 3840
  },
  "fullhd_portrait": {
    label: "Full HD pionowe",
    width: 1080,
    height: 1920
  },
  "hd_portrait": {
    label: "HD pionowe",
    width: 720,
    height: 1280
  }
};

export const RESIZE_VIDEO_RESOLUTION_OPTIONS = Object.entries(VIDEO_RESOLUTION_PRESETS).map(([value, preset]) => ({
  value,
  label: preset.label
}));

export const RESIZE_VIDEO_FORMAT_OPTIONS = [
  { value: "mp4", label: "MP4" },
  { value: "mov", label: "MOV" },
  { value: "mkv", label: "MKV" },
  { value: "avi", label: "AVI" },
  { value: "webm", label: "WEBM" }
];

export const VIDEO_STYLE_MODE_OPTIONS = [
  { value: "none", label: "Brak zmian" },
  { value: "grayscale", label: "Czarno-białe" },
  { value: "grayscale_contrast", label: "Czarno-białe kontrastowe" },
  { value: "sepia", label: "Sepia" },
  { value: "vintage", label: "Vintage" },
  { value: "stronger_colors", label: "Kolory mocniejsze" },
  { value: "weaker_colors", label: "Kolory słabsze" },
  { value: "brighter", label: "Jaśniejsze" },
  { value: "darker", label: "Ciemniejsze" },
  { value: "higher_contrast", label: "Większy kontrast" },
  { value: "warmer", label: "Cieplejszy obraz" },
  { value: "cooler", label: "Chłodniejszy obraz" },
  { value: "negative", label: "Negatyw" }
];

export const BLACK_WHITE_EFFECT_MODE_OPTIONS = [
  { value: "classic", label: "Klasyczny" },
  { value: "bright", label: "Jasny" },
  { value: "contrast", label: "Kontrastowy" },
  { value: "dark", label: "Ciemny" },
  { value: "soft", label: "Miękki" }
];

export const EXTRACT_AUDIO_FORMAT_OPTIONS = [
  { value: "original", label: "Oryginalne audio" },
  { value: "mp3", label: "MP3" },
  { value: "aac", label: "AAC" },
  { value: "opus", label: "Opus" },
  { value: "ogg", label: "OGG" }
];

export const EXTRACT_AUDIO_ACTION_OPTIONS = [
  { value: "extract", label: "Wyodrębnij audio" },
  { value: "remove", label: "Usuń audio" }
];

export const EXTRACT_AUDIO_BITRATE_OPTIONS = {
  mp3: [
    { value: "64k", label: "64 kb/s" },
    { value: "96k", label: "96 kb/s" },
    { value: "128k", label: "128 kb/s" },
    { value: "192k", label: "192 kb/s" },
    { value: "256k", label: "256 kb/s" },
    { value: "320k", label: "320 kb/s" }
  ],
  aac: [
    { value: "64k", label: "64 kb/s" },
    { value: "96k", label: "96 kb/s" },
    { value: "128k", label: "128 kb/s" },
    { value: "192k", label: "192 kb/s" },
    { value: "256k", label: "256 kb/s" },
    { value: "320k", label: "320 kb/s" }
  ],
  opus: [
    { value: "32k", label: "32 kb/s" },
    { value: "64k", label: "64 kb/s" },
    { value: "96k", label: "96 kb/s" },
    { value: "128k", label: "128 kb/s" },
    { value: "160k", label: "160 kb/s" },
    { value: "192k", label: "192 kb/s" },
    { value: "256k", label: "256 kb/s" }
  ],
  ogg: [
    { value: "64k", label: "64 kb/s" },
    { value: "96k", label: "96 kb/s" },
    { value: "128k", label: "128 kb/s" },
    { value: "192k", label: "192 kb/s" },
    { value: "256k", label: "256 kb/s" },
    { value: "320k", label: "320 kb/s" }
  ]
};

export const AUDIO_SAMPLE_RATE_LABELS = {
  "96000": "96 kHz",
  "88200": "88,2 kHz",
  "64000": "64 kHz",
  "48000": "48 kHz",
  "44100": "44,1 kHz",
  "32000": "32 kHz",
  "24000": "24 kHz",
  "22050": "22,05 kHz",
  "16000": "16 kHz",
  "12000": "12 kHz",
  "11025": "11,025 kHz",
  "8000": "8 kHz"
};

const AUDIO_SAMPLE_RATE_VALUES_DESC = [
  "96000",
  "88200",
  "64000",
  "48000",
  "44100",
  "32000",
  "24000",
  "22050",
  "16000",
  "12000",
  "11025",
  "8000"
];

export const AUDIO_SAMPLE_RATES_BY_FORMAT = {
  mp3: ["48000", "44100", "32000", "24000", "22050", "16000", "12000", "11025", "8000"],
  opus: ["48000", "24000", "16000", "12000", "8000"],
  ogg: ["48000", "44100", "32000", "24000", "22050", "16000", "12000", "11025", "8000"],
  vorbis: ["48000", "44100", "32000", "24000", "22050", "16000", "12000", "11025", "8000"],
  worgis: ["48000", "44100", "32000", "24000", "22050", "16000", "12000", "11025", "8000"],
  wav: ["96000", "88200", "64000", "48000", "44100", "32000", "24000", "22050", "16000", "12000", "11025", "8000"],
  flac: ["96000", "88200", "64000", "48000", "44100", "32000", "24000", "22050", "16000", "12000", "11025", "8000"],
  aac: ["96000", "88200", "64000", "48000", "44100", "32000", "24000", "22050", "16000", "12000", "11025", "8000"],
  m4a: ["96000", "88200", "64000", "48000", "44100", "32000", "24000", "22050", "16000", "12000", "11025", "8000"],
  aiff: ["96000", "88200", "64000", "48000", "44100", "32000", "24000", "22050", "16000", "12000", "11025", "8000"],
  aifc: ["96000", "88200", "64000", "48000", "44100", "32000", "24000", "22050", "16000", "12000", "11025", "8000"]
};

export const AUDIO_SAMPLE_RATES_BY_ENCODER = {
  libmp3lame: ["48000", "44100", "32000", "24000", "22050", "16000", "12000", "11025", "8000"],
  libopus: ["48000", "24000", "16000", "12000", "8000"],
  opus: ["48000", "24000", "16000", "12000", "8000"],
  libvorbis: ["48000", "44100", "32000", "24000", "22050", "16000", "12000", "11025", "8000"],
  vorbis: ["48000", "44100", "32000", "24000", "22050", "16000", "12000", "11025", "8000"]
};

const AUDIO_DEFAULT_SAMPLE_RATE_BY_FORMAT = {
  mp3: "44100",
  opus: "48000",
  ogg: "48000",
  vorbis: "48000",
  worgis: "48000",
  wav: "48000",
  flac: "48000",
  aac: "48000",
  m4a: "48000",
  aiff: "48000",
  aifc: "48000"
};

const AUDIO_SAMPLE_RATE_VALIDATION_MESSAGES = {
  libmp3lame: "MP3 nie obsługuje 88,2 kHz ani 96 kHz. Dla MP3 wybierz 44,1 kHz albo 48 kHz.",
  mp3: "MP3 nie obsługuje 88,2 kHz ani 96 kHz. Dla MP3 wybierz 44,1 kHz albo 48 kHz.",
  libopus: "Opus nie obsługuje wybranej częstotliwości próbkowania. Dla Opus wybierz 48 kHz, 24 kHz, 16 kHz, 12 kHz albo 8 kHz.",
  opus: "Opus nie obsługuje wybranej częstotliwości próbkowania. Dla Opus wybierz 48 kHz, 24 kHz, 16 kHz, 12 kHz albo 8 kHz.",
  libvorbis: "OGG w tej aplikacji nie obsługuje wybranej częstotliwości próbkowania. Dla OGG wybierz maksymalnie 48 kHz.",
  vorbis: "OGG w tej aplikacji nie obsługuje wybranej częstotliwości próbkowania. Dla OGG wybierz maksymalnie 48 kHz.",
  ogg: "OGG w tej aplikacji nie obsługuje wybranej częstotliwości próbkowania. Dla OGG wybierz maksymalnie 48 kHz."
};

const AUDIO_SAMPLE_RATE_VALIDATION_KEYS = {
  libmp3lame: "configValidation.audioSampleRate.mp3Unsupported",
  mp3: "configValidation.audioSampleRate.mp3Unsupported",
  libopus: "configValidation.audioSampleRate.opusUnsupported",
  opus: "configValidation.audioSampleRate.opusUnsupported",
  libvorbis: "configValidation.audioSampleRate.oggUnsupported",
  vorbis: "configValidation.audioSampleRate.oggUnsupported",
  ogg: "configValidation.audioSampleRate.oggUnsupported"
};

export const AUDIO_SAMPLE_RATE_OPTIONS = AUDIO_SAMPLE_RATE_VALUES_DESC.map((value) => ({
  value,
  label: AUDIO_SAMPLE_RATE_LABELS[value] || `${value} Hz`
}));

export const FIELD_DEFS = {
  width: { label: "Szeroko\u015b\u0107 (px)", type: "number", default: "1920", min: 1, max: 8192, required: true },
  height: { label: "Wysoko\u015b\u0107 (px)", type: "number", default: "1080", min: 1, max: 8192, required: true },
  videoFormat: {
    label: "Format docelowy",
    type: "select",
    default: "mp4",
    required: true,
    options: [
      { value: "mp4", label: "MP4" },
      { value: "mkv", label: "MKV" },
      { value: "webm", label: "WEBM" },
      { value: "mov", label: "MOV" },
      { value: "avi", label: "AVI" }
    ]
  },
  videoCodec: {
    label: "Kodek wideo",
    type: "select",
    default: "h264",
    required: true,
    options: []
  },
  videoBitrate: {
    label: "Bitrate wideo",
    type: "select",
    default: "8M",
    required: true,
    options: VIDEO_BITRATE_OPTIONS
  },
  imageAspectRatio: {
    label: "Proporcje",
    type: "select",
    default: "1:1",
    required: true,
    options: IMAGE_ASPECT_RATIO_OPTIONS
  },
  imageResizePreset: {
    label: "Rozmiar docelowy",
    type: "select",
    default: "1080x1080",
    required: true,
    options: []
  },
  imageCustomWidth: { label: "Szerokość ręczna (px)", type: "number", default: "1920", min: 1, max: 8192, required: true },
  imageCustomHeight: { label: "Wysokość ręczna (px)", type: "number", default: "1080", min: 1, max: 8192, required: true },
  imageOutputFormat: {
    label: "Format wyj\u015bciowy",
    type: "select",
    default: "png",
    required: true,
    options: [
      { value: "jpg", label: "JPG" },
      { value: "png", label: "PNG" },
      { value: "webp", label: "WebP" },
      { value: "bmp", label: "BMP" },
      { value: "tiff", label: "TIFF" }
    ]
  },
  resolutionPreset: {
    label: "Preset rozdzielczo\u015bci",
    type: "select",
    default: "fullhd_landscape",
    required: true,
    options: RESIZE_VIDEO_RESOLUTION_OPTIONS
  },
  resizeVideoFormat: {
    label: "Format wyj\u015bciowy",
    type: "select",
    default: "mp4",
    required: true,
    options: RESIZE_VIDEO_FORMAT_OPTIONS
  },
  gifFpsPreset: {
    label: "Klatki na sekund\u0119 (FPS)",
    type: "select",
    default: "12",
    required: true,
    options: GIF_FPS_OPTIONS
  },
  gifResolutionPreset: {
    label: "Rozdzielczo\u015b\u0107 GIF/WebP",
    type: "select",
    default: "480p",
    required: true,
    options: GIF_RESOLUTION_OPTIONS
  },
  gifExportWebp: { label: "WebP zamiast GIF", type: "toggle", default: false, required: false },
  extractAudioAction: {
    label: "Akcja",
    type: "select",
    default: "extract",
    required: true,
    options: EXTRACT_AUDIO_ACTION_OPTIONS
  },
  extractAudioFormat: {
    label: "Format audio",
    type: "select",
    default: "original",
    required: true,
    options: EXTRACT_AUDIO_FORMAT_OPTIONS
  },
  extractAudioBitrate: {
    label: "Bitrate",
    type: "select",
    default: "192k",
    required: true,
    options: EXTRACT_AUDIO_BITRATE_OPTIONS.mp3
  },
  startTime: { label: "Czas pocz\u0105tkowy (HH:MM:SS)", type: "text", default: "00:00:00", format: "timecode", required: true },
  duration: { label: "Czas trwania (HH:MM:SS)", type: "text", default: "00:00:00", format: "timecode", required: true },
  audioFormat: {
    label: "Format docelowy",
    type: "select",
    default: "mp3",
    required: true,
    options: [
      { value: "mp3", label: "MP3" },
      { value: "wav", label: "WAV" },
      { value: "flac", label: "FLAC" },
      { value: "ogg", label: "OGG Vorbis" },
      { value: "opus", label: "Opus" },
      { value: "aac", label: "AAC" },
      { value: "m4a", label: "M4A" },
      { value: "aiff", label: "AIFF" }
    ]
  },
  normalizeLoudness: { label: "Normalizacja głośności", type: "checkbox", default: false, required: false },
  volumeBoostPercent: { label: "Zwiększ głośność", type: "rangeNumber", default: 0, min: 0, max: 200, step: 5, required: true, showScale: false },
  bitrate: {
    label: "Bitrate audio",
    type: "select",
    default: "320k",
    required: true,
    options: [
      { value: "96k", label: "96 kb/s" },
      { value: "128k", label: "128 kb/s" },
      { value: "160k", label: "160 kb/s" },
      { value: "192k", label: "192 kb/s" },
      { value: "256k", label: "256 kb/s" },
      { value: "320k", label: "320 kb/s" }
    ]
  },
  outputSampleRate: {
    label: "Cz\u0119stotliwo\u015b\u0107 wyj\u015bciowa",
    type: "select",
    default: AUDIO_DEFAULT_SAMPLE_RATE_BY_FORMAT.mp3,
    required: true,
    options: AUDIO_SAMPLE_RATE_OPTIONS
  },
  coverImage: { label: "Plik obrazu", type: "file", default: "", accept: "image/*", required: false, placeholder: "Wybierz obraz..." },
  metadataArtist: { label: "Artysta", type: "text", default: "", required: false, placeholder: "Wpisz artystę..." },
  metadataTitle: { label: "Tytuł", type: "text", default: "", required: false, placeholder: "Wpisz tytuł..." },
  metadataReleaseDate: { label: "Data wydania", type: "text", default: "", required: false, placeholder: "Np. 2024 albo 2024-05-11..." },
  metadataGenre: { label: "Gatunek", type: "text", default: "", required: false, placeholder: "Wpisz gatunek..." },
  removeCover: { label: "Usuń okładkę", type: "checkbox", default: false, required: false, checkboxLabel: "Usuń okładkę" },
  removeAllMetadata: { label: "Usuń wszystkie metadane", type: "checkbox", default: false, required: false, checkboxLabel: "Usuń wszystkie metadane" },
  watermarkPosition: {
    label: "Pozycja znaku wodnego",
    type: "select",
    default: "top-right",
    required: true,
    options: [
      { value: "top-left", label: "Lewy g\u00f3rny r\u00f3g" },
      { value: "top-right", label: "Prawy g\u00f3rny r\u00f3g" },
      { value: "bottom-left", label: "Lewy dolny r\u00f3g" },
      { value: "bottom-right", label: "Prawy dolny r\u00f3g" },
      { value: "manual", label: "Ręcznie suwakiem" }
    ]
  },
  watermarkSize: { label: "Wielkość znaku (%)", type: "rangeNumber", default: "18", min: 1, max: 100, step: 1, required: true, showScale: false },
  watermarkOpacity: { label: "Przezroczystość (%)", type: "rangeNumber", default: "90", min: 0, max: 100, step: 1, required: true, showScale: false },
  watermarkX: { label: "Pozycja X (%)", type: "rangeNumber", default: "100", min: 0, max: 100, step: 1, required: true },
  watermarkY: { label: "Pozycja Y (%)", type: "rangeNumber", default: "0", min: 0, max: 100, step: 1, required: true },
  subtitles: { label: "Plik napis\u00f3w", type: "file", default: "", accept: ".srt,.vtt,.ass", required: true, placeholder: "Wybierz plik napis\u00f3w SRT, VTT albo ASS..." },
  rotation: {
    label: "Obr\u00f3t",
    type: "select",
    default: "none",
    required: true,
    options: [
      { value: "none", label: "Brak" },
      { value: "cw", label: "90\u00b0 w prawo" },
      { value: "ccw", label: "90\u00b0 w lewo" },
      { value: "180", label: "180\u00b0" }
    ]
  },
  flipHorizontal: { label: "Odbicie poziome", type: "checkbox", default: false, required: false, checkboxLabel: "Odbicie poziome" },
  flipVertical: { label: "Odbicie pionowe", type: "checkbox", default: false, required: false, checkboxLabel: "Odbicie pionowe" },
  styleMode: {
    label: "Tryb",
    type: "select",
    default: "none",
    required: true,
    options: VIDEO_STYLE_MODE_OPTIONS
  },
  styleIntensity: { label: "Intensywność efektu", type: "rangeNumber", default: "100", min: 0, max: 100, step: 1, required: true },
  brightnessAdjust: { label: "Jasność", type: "rangeNumber", default: "0", min: -50, max: 50, step: 1, required: true },
  contrastAdjust: { label: "Kontrast", type: "rangeNumber", default: "0", min: -50, max: 100, step: 1, required: true },
  saturationAdjust: { label: "Nasycenie", type: "rangeNumber", default: "0", min: -100, max: 100, step: 1, required: true },
  blackWhiteMode: {
    label: "Tryb efektu",
    type: "select",
    default: "classic",
    required: true,
    options: BLACK_WHITE_EFFECT_MODE_OPTIONS
  },
  blackWhiteIntensity: { label: "Intensywność", type: "rangeNumber", default: "100", min: 0, max: 100, step: 1, required: true, showScale: false },
  blackWhiteContrast: { label: "Kontrast", type: "rangeNumber", default: "0", min: -100, max: 100, step: 1, required: true, showScale: false },
  blackWhiteBrightness: { label: "Jasność", type: "rangeNumber", default: "0", min: -30, max: 30, step: 1, required: true, showScale: false },
  speed: { label: "Pr\u0119dko\u015b\u0107", type: "rangeNumber", default: "1.0", min: 0.5, max: 100, step: 0.05, required: true },
  audioChannels: {
    label: "Kana\u0142y audio",
    type: "select",
    default: "2",
    required: true,
    options: [
      { value: "1", label: "Mono" },
      { value: "2", label: "Stereo" }
    ]
  },
  audioChannelMode: {
    label: "Kanały audio",
    type: "select",
    default: "keep",
    required: true,
    options: [
      { value: "keep", label: "Bez zmian" },
      { value: "mono", label: "Mono" },
      { value: "stereo", label: "Stereo" }
    ]
  },
  reverseAudioEnabled: { label: "Odwróć audio", type: "checkbox", default: false, required: false, checkboxLabel: "Odwróć audio" },
  fadeInDuration: { label: "Fade in", type: "rangeNumber", default: 0, min: 0, max: 30, step: 0.1, required: true, showScale: false },
  fadeOutDuration: { label: "Fade out", type: "rangeNumber", default: 0, min: 0, max: 30, step: 0.1, required: true, showScale: false },
  fadeDuration: { label: "D\u0142ugo\u015b\u0107 fade (sekundy)", type: "rangeNumber", default: "2", min: 0.1, max: 30, step: 0.1, required: true },
  blurStrength: { label: "Si\u0142a rozmycia", type: "rangeNumber", default: "6", min: 0.1, max: 40, step: 0.1, required: true },
  sharpenAmount: { label: "Wyostrzenie", type: "rangeNumber", default: "5", min: 0, max: 20, step: 0.1, required: true }
};

export function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function parseNumber(value, fallback) {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
}

function positiveInteger(value, fallback, min = 1, max = Number.MAX_SAFE_INTEGER) {
  const parsed = Math.round(parseNumber(value, fallback));
  return clamp(parsed, min, max);
}

function decimalInRange(value, fallback, min, max, fractionDigits = 3) {
  const parsed = clamp(parseNumber(value, fallback), min, max);
  return Number(parsed.toFixed(fractionDigits));
}

function integerInRange(value, fallback, min, max) {
  const parsed = Math.round(parseNumber(value, fallback));
  return clamp(parsed, min, max);
}

export function parseTimecodeToSeconds(value) {
  if (typeof value !== "string") {
    return null;
  }

  const match = value.trim().match(/^(\d+):(\d{2}):(\d{2})(?:\.(\d{1,3}))?$/);
  if (!match) {
    return null;
  }

  const [, hours, minutes, seconds, fraction = "0"] = match;
  return (Number(hours) * 3600) + (Number(minutes) * 60) + Number(seconds) + Number(`0.${fraction.padEnd(3, "0")}`);
}

export function formatSecondsToTimecode(totalSeconds, { includeMilliseconds = false } = {}) {
  const numericSeconds = Number(totalSeconds);
  if (!Number.isFinite(numericSeconds) || numericSeconds < 0) {
    return "00:00:00";
  }

  const totalMilliseconds = Math.round(numericSeconds * 1000);
  const hours = Math.floor(totalMilliseconds / 3600000);
  const minutes = Math.floor((totalMilliseconds % 3600000) / 60000);
  const seconds = Math.floor((totalMilliseconds % 60000) / 1000);
  const milliseconds = totalMilliseconds % 1000;
  const baseTimecode = [hours, minutes, seconds].map((part) => String(part).padStart(2, "0")).join(":");

  if (includeMilliseconds || milliseconds !== 0) {
    return `${baseTimecode}.${String(milliseconds).padStart(3, "0")}`;
  }

  return baseTimecode;
}

function normalizeResizeVideoPreset(value) {
  if (Object.hasOwn(VIDEO_RESOLUTION_PRESETS, value)) {
    return value;
  }

  const legacyPreset = Object.entries(VIDEO_RESOLUTION_PRESETS).find(([, preset]) => (
    `${preset.width}x${preset.height}` === value
  ));
  return legacyPreset?.[0] || "fullhd_landscape";
}

function normalizeVideoStyleMode(value) {
  return VIDEO_STYLE_MODE_OPTIONS.some((option) => option.value === value) ? value : "none";
}

function normalizeBlackWhiteMode(value) {
  return BLACK_WHITE_EFFECT_MODE_OPTIONS.some((option) => option.value === value) ? value : "classic";
}

export function normalizeParams(rawParams = {}) {
  const normalizedExtractAudioAction = EXTRACT_AUDIO_ACTION_OPTIONS.some((option) => option.value === rawParams.extractAudioAction)
    ? rawParams.extractAudioAction
    : "extract";
  const normalizedImageAspectRatio = IMAGE_ASPECT_RATIO_OPTIONS.some((option) => option.value === rawParams.imageAspectRatio)
    ? rawParams.imageAspectRatio
    : "1:1";
  const normalizedVideoBitrate = rawParams.videoBitrate === "source" ||
    (typeof rawParams.videoBitrate === "string" && /^\d+(?:\.\d+)?M$/i.test(rawParams.videoBitrate)) ||
    VIDEO_BITRATE_OPTIONS.some((option) => option.value === rawParams.videoBitrate)
    ? rawParams.videoBitrate
    : "8M";
  const normalizedExtractAudioFormat = EXTRACT_AUDIO_FORMAT_OPTIONS.some((option) => option.value === rawParams.extractAudioFormat)
    ? rawParams.extractAudioFormat
    : "original";
  const extractAudioBitrateOptions = EXTRACT_AUDIO_BITRATE_OPTIONS[normalizedExtractAudioFormat] || EXTRACT_AUDIO_BITRATE_OPTIONS.mp3;
  const normalizedExtractAudioBitrate = rawParams.extractAudioBitrate === "source" ||
    (typeof rawParams.extractAudioBitrate === "string" && /^\d+k$/i.test(rawParams.extractAudioBitrate)) ||
    extractAudioBitrateOptions.some((option) => option.value === rawParams.extractAudioBitrate)
    ? rawParams.extractAudioBitrate
    : extractAudioBitrateOptions[1]?.value || extractAudioBitrateOptions[0]?.value || "192k";
  const normalizedAudioFormat = ["mp3", "wav", "flac", "ogg", "opus", "aac", "m4a", "aiff"].includes(rawParams.audioFormat) ? rawParams.audioFormat : "mp3";

  return {
    width: String(positiveInteger(rawParams.width, 1920, 1, 8192)),
    height: String(positiveInteger(rawParams.height, 1080, 1, 8192)),
    videoFormat: ["mp4", "mkv", "webm", "mov", "avi"].includes(rawParams.videoFormat) ? rawParams.videoFormat : "mp4",
    videoCodec: ["h264", "h265", "vp9", "vp8", "mpeg4"].includes(rawParams.videoCodec) ? rawParams.videoCodec : "h264",
    videoBitrate: normalizedVideoBitrate,
    imageAspectRatio: normalizedImageAspectRatio,
    imageResizePreset: rawParams.imageResizePreset === "manual" || (typeof rawParams.imageResizePreset === "string" && /^\d+x\d+$/.test(rawParams.imageResizePreset))
      ? rawParams.imageResizePreset
      : FIELD_DEFS.imageResizePreset.default,
    imageCustomWidth: String(positiveInteger(rawParams.imageCustomWidth, 1920, 1, 8192)),
    imageCustomHeight: String(positiveInteger(rawParams.imageCustomHeight, 1080, 1, 8192)),
    imageOutputFormat: ["jpg", "png", "webp", "bmp", "tiff"].includes(rawParams.imageOutputFormat) ? rawParams.imageOutputFormat : "png",
    resolutionPreset: normalizeResizeVideoPreset(rawParams.resolutionPreset),
    resizeVideoFormat: RESIZE_VIDEO_FORMAT_OPTIONS.some((option) => option.value === rawParams.resizeVideoFormat) ? rawParams.resizeVideoFormat : "mp4",
    gifFpsPreset: GIF_FPS_OPTIONS.some((option) => option.value === rawParams.gifFpsPreset) ? rawParams.gifFpsPreset : "12",
    gifResolutionPreset: GIF_RESOLUTION_OPTIONS.some((option) => option.value === rawParams.gifResolutionPreset) ? rawParams.gifResolutionPreset : "480p",
    gifExportWebp: rawParams.gifExportWebp === true || rawParams.gifExportWebp === "true",
    extractAudioAction: normalizedExtractAudioAction,
    extractAudioFormat: normalizedExtractAudioFormat,
    extractAudioBitrate: normalizedExtractAudioBitrate,
    audioFormat: normalizedAudioFormat,
    normalizeLoudness: rawParams.normalizeLoudness === true || rawParams.normalizeLoudness === "true",
    volumeBoostPercent: integerInRange(rawParams.volumeBoostPercent, 0, 0, 200),
    startTime: rawParams.startTime || "00:00:00",
    duration: rawParams.duration || "00:00:00",
    bitrate: ["96k", "128k", "160k", "192k", "256k", "320k"].includes(rawParams.bitrate) ? rawParams.bitrate : "320k",
    outputSampleRate: getSafeOutputSampleRate(normalizedAudioFormat, rawParams.outputSampleRate),
    coverImage: rawParams.coverImage || "",
    metadataArtist: String(rawParams.metadataArtist || "").trim(),
    metadataTitle: String(rawParams.metadataTitle || "").trim(),
    metadataReleaseDate: String(rawParams.metadataReleaseDate || "").replace(/\D+/g, "").trim(),
    metadataGenre: String(rawParams.metadataGenre || "").trim(),
    metadataPerFileOptions: normalizeMetadataPerFileOptions(rawParams.metadataPerFileOptions),
    removeCover: rawParams.removeCover === true || rawParams.removeCover === "true",
    removeAllMetadata: rawParams.removeAllMetadata === true || rawParams.removeAllMetadata === "true",
    watermarkPosition: ["top-left", "top-right", "bottom-left", "bottom-right", "manual"].includes(rawParams.watermarkPosition)
      ? rawParams.watermarkPosition
      : "top-right",
    watermarkSize: String(positiveInteger(rawParams.watermarkSize, 18, 1, 100)),
    watermarkOpacity: String(positiveInteger(rawParams.watermarkOpacity, 90, 0, 100)),
    watermarkX: String(positiveInteger(rawParams.watermarkX, 100, 0, 100)),
    watermarkY: String(positiveInteger(rawParams.watermarkY, 0, 0, 100)),
    subtitles: rawParams.subtitles || "",
    rotation: ["none", "cw", "ccw", "180", "mirror"].includes(rawParams.rotation) ? rawParams.rotation : "none",
    flipHorizontal: rawParams.flipHorizontal === true || rawParams.flipHorizontal === "true",
    flipVertical: rawParams.flipVertical === true || rawParams.flipVertical === "true",
    styleMode: normalizeVideoStyleMode(rawParams.styleMode),
    styleIntensity: String(integerInRange(rawParams.styleIntensity, 100, 0, 100)),
    brightnessAdjust: String(integerInRange(rawParams.brightnessAdjust, 0, -50, 50)),
    contrastAdjust: String(integerInRange(rawParams.contrastAdjust, 0, -50, 100)),
    saturationAdjust: String(integerInRange(rawParams.saturationAdjust, 0, -100, 100)),
    blackWhiteMode: normalizeBlackWhiteMode(rawParams.blackWhiteMode),
    blackWhiteIntensity: String(integerInRange(rawParams.blackWhiteIntensity, 100, 0, 100)),
    blackWhiteContrast: String(integerInRange(rawParams.blackWhiteContrast, 0, -100, 100)),
    blackWhiteBrightness: String(integerInRange(rawParams.blackWhiteBrightness, 0, -100, 100)),
    speed: String(decimalInRange(rawParams.speed, 1.0, -100, 100, 5)),
    audioChannels: ["1", "2"].includes(rawParams.audioChannels) ? rawParams.audioChannels : "2",
    audioChannelMode: ["keep", "mono", "stereo"].includes(rawParams.audioChannelMode) ? rawParams.audioChannelMode : "keep",
    reverseAudioEnabled: rawParams.reverseAudioEnabled === true || rawParams.reverseAudioEnabled === "true",
    fadeInDuration: String(decimalInRange(rawParams.fadeInDuration, 0, 0, 30, 3)),
    fadeOutDuration: String(decimalInRange(rawParams.fadeOutDuration, 0, 0, 30, 3)),
    fadeDuration: String(decimalInRange(rawParams.fadeDuration, 2, 0.1, 600)),
    blurStrength: String(decimalInRange(rawParams.blurStrength, 6, 0.1, 100)),
    sharpenAmount: String(decimalInRange(rawParams.sharpenAmount, 5, 0, 20))
  };
}

export function getAudioFormatConfig(format) {
  const configs = {
    mp3: { ext: "mp3", codecArgs: ["-c:a", "libmp3lame"], supportsBitrate: true },
    wav: { ext: "wav", codecArgs: ["-c:a", "pcm_s16le"], supportsBitrate: false },
    flac: { ext: "flac", codecArgs: ["-c:a", "flac"], supportsBitrate: false },
    ogg: { ext: "ogg", codecArgs: ["-c:a", "libvorbis"], supportsBitrate: true },
    opus: { ext: "opus", codecArgs: ["-c:a", "libopus"], supportsBitrate: true },
    aac: { ext: "aac", codecArgs: ["-c:a", "aac"], supportsBitrate: true },
    m4a: { ext: "m4a", codecArgs: ["-c:a", "aac"], supportsBitrate: true },
    aiff: { ext: "aiff", codecArgs: ["-c:a", "pcm_s16be"], supportsBitrate: false }
  };

  return configs[format] || configs.mp3;
}

export function getAudioMetadataEntries(params = {}) {
  return [
    ["artist", String(params.metadataArtist || "").trim()],
    ["title", String(params.metadataTitle || "").trim()],
    ["date", String(params.metadataReleaseDate || "").trim()],
    ["genre", String(params.metadataGenre || "").trim()]
  ].filter(([, value]) => value);
}

export function getAudioMetadataOutputExtension(inputPath = "") {
  const rawExtension = String(inputPath || "").split(".").pop()?.toLowerCase() || "";
  const aliases = {
    m4b: "m4a"
  };

  return aliases[rawExtension] || rawExtension;
}

export function normalizeMetadataPerFileOptions(rawValue = {}) {
  if (!rawValue || typeof rawValue !== "object" || Array.isArray(rawValue)) {
    return {};
  }

  return Object.fromEntries(
    Object.entries(rawValue)
      .filter(([filePath]) => typeof filePath === "string" && filePath.trim())
      .map(([filePath, entry]) => {
        const coverMode = ["inherit", "keep", "replace", "remove"].includes(entry?.coverMode)
          ? entry.coverMode
          : "inherit";
        return [filePath, {
          outputBaseName: typeof entry?.outputBaseName === "string" ? entry.outputBaseName.trim() : "",
          metadataArtist: typeof entry?.metadataArtist === "string" ? entry.metadataArtist.trim() : "",
          metadataTitle: typeof entry?.metadataTitle === "string" ? entry.metadataTitle.trim() : "",
          metadataReleaseDate: typeof entry?.metadataReleaseDate === "string" ? entry.metadataReleaseDate.replace(/\D+/g, "").trim() : "",
          metadataGenre: typeof entry?.metadataGenre === "string" ? entry.metadataGenre.trim() : "",
          coverMode,
          coverPath: coverMode === "replace" && typeof entry?.coverPath === "string" ? entry.coverPath.trim() : ""
        }];
      })
  );
}

export function resolveAudioMetadataCoverPlanForFile(params = {}, extraInputs = {}, inputPath = "") {
  const removeAllMetadata = params.removeAllMetadata === true || params.removeAllMetadata === "true";
  if (removeAllMetadata) {
    return { mode: "remove", path: "" };
  }

  const perFileOptions = normalizeMetadataPerFileOptions(params.metadataPerFileOptions);
  const perFileOption = inputPath ? perFileOptions[inputPath] : null;
  if (perFileOption?.coverMode === "replace" && perFileOption.coverPath) {
    return { mode: "replace", path: perFileOption.coverPath };
  }
  if (perFileOption?.coverMode === "remove") {
    return { mode: "remove", path: "" };
  }

  const removeCover = params.removeCover === true || params.removeCover === "true";
  if (removeCover) {
    return { mode: "remove", path: "" };
  }

  const globalCoverPath = String(extraInputs.coverImage || params.coverImage || "").trim();
  if (globalCoverPath) {
    return { mode: "replace", path: globalCoverPath };
  }

  return { mode: "keep", path: "" };
}

export function getAudioMetadataSupportProfile(inputPath = "") {
  const extension = getAudioMetadataOutputExtension(inputPath);
  const profiles = {
    mp3: { extension, text: true, addCover: true, removeCover: true },
    flac: { extension, text: true, addCover: false, removeCover: true },
    m4a: { extension, text: true, addCover: false, removeCover: true },
    ogg: { extension, text: true, addCover: false, removeCover: false },
    opus: { extension, text: true, addCover: false, removeCover: false },
    wav: { extension, text: false, addCover: false, removeCover: false },
    aiff: { extension, text: false, addCover: false, removeCover: false },
    aif: { extension: "aiff", text: false, addCover: false, removeCover: false },
    aac: { extension, text: false, addCover: false, removeCover: false }
  };

  return profiles[extension] || { extension, text: false, addCover: false, removeCover: false };
}

export function validateAddMetadataParams(_params = {}, _extraInputs = {}, context = {}) {
  const params = _params || {};
  const releaseDate = String(params.metadataReleaseDate || "").trim();
  if (releaseDate !== "" && !/^\d+$/.test(releaseDate)) {
    return "Wpisz tylko cyfry";
  }

  const removeAllMetadata = params.removeAllMetadata === true || params.removeAllMetadata === "true";
  if (removeAllMetadata) {
    return null;
  }

  const hasTextMetadata = getAudioMetadataEntries(params).length > 0;
  const hasCover = Boolean(_extraInputs.coverImage || params.coverImage);
  const perFileOptions = normalizeMetadataPerFileOptions(params.metadataPerFileOptions);
  const hasPerFileCoverChanges = Object.values(perFileOptions).some((entry) =>
    entry.coverMode === "remove" || (entry.coverMode === "replace" && entry.coverPath)
  );

  if (removeAllMetadata && (hasTextMetadata || hasCover || hasPerFileCoverChanges)) {
    return translateConfigValidation(
      context,
      "configValidation.addMetadata.removeAllConflict",
      {},
      "Usuń wszystkie metadane nie może być połączone z nowymi metadanymi ani okładką."
    );
  }

  return null;
}

export function buildAddMetadataArgs(inputPath, outputPath, params = {}, extraInputs = {}, supportProfile = null, context = {}) {
  const metadataValidationMessage = validateAddMetadataParams(params, extraInputs, context);
  if (metadataValidationMessage) {
    throw new Error(metadataValidationMessage);
  }

  const profile = supportProfile || getAudioMetadataSupportProfile(inputPath);
  const metadataEntries = getAudioMetadataEntries(params);
  const hasTextMetadata = metadataEntries.length > 0;
  const removeAllMetadata = params.removeAllMetadata === true || params.removeAllMetadata === "true";
  const coverPlan = resolveAudioMetadataCoverPlanForFile(params, extraInputs, inputPath);
  const hasCover = coverPlan.mode === "replace" && Boolean(coverPlan.path);
  const removeCover = coverPlan.mode === "remove";

  const canWriteText = profile.text && hasTextMetadata && !removeAllMetadata;
  const canWriteCover = profile.addCover && hasCover && !removeAllMetadata;
  const shouldRemoveCover = removeCover && !removeAllMetadata;

  if (!canWriteText && !canWriteCover && !shouldRemoveCover && !removeAllMetadata) {
    return null;
  }

  if (removeAllMetadata) {
    return ["-i", inputPath, "-map", "0:a?", "-map_metadata", "-1", "-map_chapters", "-1", "-c:a", "copy", outputPath];
  }

  const args = canWriteCover
    ? ["-i", inputPath, "-i", coverPlan.path, "-map", "0:a:0?", "-map", "1:v:0?"]
    : shouldRemoveCover
      ? ["-i", inputPath, "-map", "0:a?"]
      : ["-i", inputPath, "-map", "0"];

  if (canWriteCover) {
    args.push("-c:a", "copy", "-c:v", "mjpeg", "-id3v2_version", "3", "-disposition:v:0", "attached_pic");
  } else if (shouldRemoveCover) {
    args.push("-c:a", "copy");
  } else {
    args.push("-c", "copy");
  }

  metadataEntries.forEach(([key, value]) => {
    if (profile.text) {
      args.push("-metadata", `${key}=${value}`);
    }
  });

  return args.concat(outputPath);
}

function normalizeAudioSampleRateFormat(format) {
  const normalizedFormat = String(format || "").toLowerCase();
  const aliases = {
    worgis: "vorbis",
    aifc: "aiff"
  };

  return aliases[normalizedFormat] || normalizedFormat;
}

export function getAudioEncoderName(audioFormat, codecArgsOrCodec = null) {
  if (typeof codecArgsOrCodec === "string" && codecArgsOrCodec.trim()) {
    return codecArgsOrCodec.trim().toLowerCase();
  }

  if (Array.isArray(codecArgsOrCodec)) {
    const codecIndex = codecArgsOrCodec.findIndex((arg) => String(arg || "").toLowerCase() === "-c:a");
    if (codecIndex >= 0 && codecIndex + 1 < codecArgsOrCodec.length) {
      return String(codecArgsOrCodec[codecIndex + 1] || "").toLowerCase();
    }
  }

  if (audioFormat) {
    const codecArgs = getAudioFormatConfig(audioFormat).codecArgs;
    return getAudioEncoderName(null, codecArgs);
  }

  return "";
}

function resolveAudioSampleRateConstraint(audioFormat, codecArgsOrCodec = null) {
  const normalizedFormat = normalizeAudioSampleRateFormat(audioFormat);
  const encoderName = getAudioEncoderName(normalizedFormat, codecArgsOrCodec);
  const encoderRates = AUDIO_SAMPLE_RATES_BY_ENCODER[encoderName];
  const formatRates = AUDIO_SAMPLE_RATES_BY_FORMAT[normalizedFormat];
  const allowedRates = encoderRates || formatRates || AUDIO_SAMPLE_RATE_VALUES_DESC;
  const key = encoderRates ? encoderName : normalizedFormat;
  const defaultSampleRate = AUDIO_DEFAULT_SAMPLE_RATE_BY_FORMAT[normalizedFormat] || allowedRates[0] || "48000";
  const validationMessage = AUDIO_SAMPLE_RATE_VALIDATION_MESSAGES[key] || null;

  return {
    key,
    encoderName,
    normalizedFormat,
    allowedRates,
    defaultSampleRate,
    validationMessage
  };
}

export function getAllowedOutputSampleRateOptions(audioFormat, codecArgsOrCodec = null) {
  const constraint = resolveAudioSampleRateConstraint(audioFormat, codecArgsOrCodec);
  return constraint.allowedRates.map((value) => ({
    value,
    label: AUDIO_SAMPLE_RATE_LABELS[value] || `${value} Hz`
  }));
}

export function getSafeOutputSampleRate(audioFormat, requestedSampleRate, codecArgsOrCodec = null) {
  const constraint = resolveAudioSampleRateConstraint(audioFormat, codecArgsOrCodec);
  const normalizedSampleRate = String(requestedSampleRate || "");
  if (constraint.allowedRates.includes(normalizedSampleRate)) {
    return normalizedSampleRate;
  }

  return constraint.defaultSampleRate;
}

export function validateOutputSampleRateForAudioFormat(audioFormat, sampleRate, codecArgsOrCodec = null, context = {}) {
  const constraint = resolveAudioSampleRateConstraint(audioFormat, codecArgsOrCodec);
  const normalizedSampleRate = String(sampleRate || "");
  if (constraint.allowedRates.includes(normalizedSampleRate)) {
    return null;
  }

  const validationKey = AUDIO_SAMPLE_RATE_VALIDATION_KEYS[constraint.key] || "configValidation.audioSampleRate.genericUnsupported";

  return translateConfigValidation(
    context,
    validationKey,
    {},
    constraint.validationMessage || "Wybrana częstotliwość próbkowania nie jest obsługiwana dla tego formatu audio."
  );
}

export function getExtractAudioBitrateOptions(format) {
  return EXTRACT_AUDIO_BITRATE_OPTIONS[format] || [];
}

export function getExtractAudioFormatConfig(format) {
  const configs = {
    mp3: { ext: "mp3", codecArgs: ["-c:a", "libmp3lame"] },
    aac: { ext: "m4a", codecArgs: ["-c:a", "aac"] },
    opus: { ext: "opus", codecArgs: ["-c:a", "libopus"] },
    ogg: { ext: "ogg", codecArgs: ["-c:a", "libvorbis"] }
  };

  return configs[format] || null;
}

export function getOriginalAudioExtension(codecName) {
  const normalizedCodec = String(codecName || "").toLowerCase();
  const extensions = {
    aac: "m4a",
    mp3: "mp3",
    opus: "opus",
    vorbis: "ogg",
    flac: "flac",
    alac: "m4a"
  };

  return extensions[normalizedCodec] || null;
}

export function getVideoFormatConfig(format) {
  const configs = {
    mp4: { ext: "mp4", codecs: ["h264", "h265"], audioArgs: ["-c:a", "aac"], extraOutputArgs: ["-movflags", "+faststart"] },
    mkv: { ext: "mkv", codecs: ["h264", "h265", "vp9"], audioArgs: ["-c:a", "aac"], extraOutputArgs: [] },
    webm: { ext: "webm", codecs: ["vp9", "vp8"], audioArgs: ["-c:a", "libopus"], extraOutputArgs: [] },
    mov: { ext: "mov", codecs: ["h264", "h265"], audioArgs: ["-c:a", "aac"], extraOutputArgs: ["-movflags", "+faststart"] },
    avi: { ext: "avi", codecs: ["mpeg4"], audioArgs: ["-c:a", "libmp3lame"], extraOutputArgs: [] }
  };

  return configs[format] || configs.mp4;
}

function getResizeVideoFormatConfig(format) {
  const configs = {
    mp4: { ext: "mp4", videoCodec: "libx264", audioCodec: "aac", audioBitrate: "192k", h264: true },
    mov: { ext: "mov", videoCodec: "libx264", audioCodec: "aac", audioBitrate: "192k", h264: true },
    mkv: { ext: "mkv", videoCodec: "libx264", audioCodec: "aac", audioBitrate: "192k", h264: true },
    avi: { ext: "avi", videoCodec: "mpeg4", audioCodec: "libmp3lame", audioBitrate: "192k", h264: false },
    webm: { ext: "webm", videoCodec: "libvpx-vp9", audioCodec: "libopus", audioBitrate: "160k", h264: false }
  };

  return configs[format] || configs.mp4;
}

function getResizeVideoBitrate(presetKey, format) {
  const normalizedFormat = RESIZE_VIDEO_FORMAT_OPTIONS.some((option) => option.value === format) ? format : "mp4";
  const is4k = ["4k_landscape", "4k_portrait"].includes(presetKey);
  const isFullHd = ["fullhd_landscape", "fullhd_portrait"].includes(presetKey);

  if (normalizedFormat === "avi") {
    return is4k ? "45M" : isFullHd ? "12M" : "7M";
  }

  if (normalizedFormat === "webm") {
    return is4k ? "20M" : isFullHd ? "6M" : "3M";
  }

  return is4k ? "35M" : isFullHd ? "8M" : "5M";
}

export function getVideoCodecConfig(codec) {
  const configs = {
    h264: { label: "H.264", codecArgs: ["-c:v", "libx264", "-pix_fmt", "yuv420p"] },
    h265: { label: "H.265 / HEVC", codecArgs: ["-c:v", "libx265", "-pix_fmt", "yuv420p"] },
    vp9: { label: "VP9", codecArgs: ["-c:v", "libvpx-vp9", "-pix_fmt", "yuv420p"] },
    vp8: { label: "VP8", codecArgs: ["-c:v", "libvpx", "-pix_fmt", "yuv420p"] },
    mpeg4: { label: "MPEG-4", codecArgs: ["-c:v", "mpeg4"] }
  };

  return configs[codec] || configs.h264;
}

export function getSupportedVideoCodecOptions(format) {
  return getVideoFormatConfig(format).codecs.map((codec) => ({
    value: codec,
    label: getVideoCodecConfig(codec).label
  }));
}

function getNormalizedVideoCodec(format, codec) {
  const supportedCodecs = getVideoFormatConfig(format).codecs;
  return supportedCodecs.includes(codec) ? codec : supportedCodecs[0];
}

function getVideoResolutionTier(mediaInfo) {
  const width = Number(mediaInfo?.width) || 0;
  const height = Number(mediaInfo?.height) || 0;
  const longestEdge = Math.max(width, height);
  const shortestEdge = Math.min(width, height);

  if (longestEdge >= 7680 || shortestEdge >= 4320) {
    return "8K";
  }

  if (longestEdge >= 3840 || shortestEdge >= 2160) {
    return "4K";
  }

  if (longestEdge >= 2560 || shortestEdge >= 1440) {
    return "2K";
  }

  if (longestEdge >= 1920 || shortestEdge >= 1080) {
    return "Full HD";
  }

  if (longestEdge >= 1280 || shortestEdge >= 720) {
    return "HD";
  }

  return "SD";
}

export function getRecommendedVideoBitrate(mediaInfo, format = "mp4", codec = "h264") {
  const safeCodec = getNormalizedVideoCodec(format, codec);
  const tier = getVideoResolutionTier(mediaInfo);
  const recommendations = {
    h264: {
      SD: "2.5M",
      HD: "5M",
      "Full HD": "8M",
      "2K": "16M",
      "4K": "35M",
      "8K": "120M"
    },
    h265: {
      SD: "2M",
      HD: "4M",
      "Full HD": "6M",
      "2K": "12M",
      "4K": "24M",
      "8K": "80M"
    },
    vp9: {
      SD: "1.5M",
      HD: "3M",
      "Full HD": "6M",
      "2K": "12M",
      "4K": "24M",
      "8K": "80M"
    },
    vp8: {
      SD: "2M",
      HD: "4M",
      "Full HD": "8M",
      "2K": "12M",
      "4K": "20M",
      "8K": "60M"
    },
    mpeg4: {
      SD: "3M",
      HD: "6M",
      "Full HD": "12M",
      "2K": "20M",
      "4K": "35M",
      "8K": "120M"
    }
  };

  return recommendations[safeCodec]?.[tier] || "8M";
}

export function getRecommendedVideoBitrateContext(mediaInfo) {
  return getVideoResolutionTier(mediaInfo);
}

export function getImageResizePresetOptions(aspectRatio) {
  const presets = {
    "1:1": [
      { value: "1080x1080", label: "1080x1080 (HD)" },
      { value: "1440x1440", label: "1440x1440 (QHD)" },
      { value: "2160x2160", label: "2160x2160 (2K)" },
      { value: "4096x4096", label: "4096x4096 (4K)" },
      { value: "manual", label: "R\u0119cznie" }
    ],
    "16:9": [
      { value: "1280x720", label: "1280x720 (HD)" },
      { value: "1920x1080", label: "1920x1080 (Full HD)" },
      { value: "2560x1440", label: "2560x1440 (QHD / 2K)" },
      { value: "3840x2160", label: "3840x2160 (4K UHD)" },
      { value: "manual", label: "R\u0119cznie" }
    ],
    "9:16": [
      { value: "720x1280", label: "720x1280 (HD)" },
      { value: "1080x1920", label: "1080x1920 (Full HD)" },
      { value: "1440x2560", label: "1440x2560 (QHD / 2K)" },
      { value: "2160x3840", label: "2160x3840 (4K UHD)" },
      { value: "manual", label: "R\u0119cznie" }
    ],
    "4:3": [
      { value: "1440x1080", label: "1440x1080 (HD)" },
      { value: "1920x1440", label: "1920x1440 (Full HD)" },
      { value: "2560x1920", label: "2560x1920 (2K)" },
      { value: "3840x2880", label: "3840x2880 (4K)" },
      { value: "manual", label: "R\u0119cznie" }
    ],
    "3:4": [
      { value: "1080x1440", label: "1080x1440 (HD)" },
      { value: "1440x1920", label: "1440x1920 (Full HD)" },
      { value: "1920x2560", label: "1920x2560 (2K)" },
      { value: "2880x3840", label: "2880x3840 (4K)" },
      { value: "manual", label: "R\u0119cznie" }
    ]
  };

  return presets[aspectRatio] || [{ value: "manual", label: "R\u0119cznie" }];
}

export function getImageAspectRatioValues(aspectRatio) {
  const ratios = {
    "1:1": { width: 1, height: 1 },
    "16:9": { width: 16, height: 9 },
    "9:16": { width: 9, height: 16 },
    "4:3": { width: 4, height: 3 },
    "3:4": { width: 3, height: 4 },
    "3:2": { width: 3, height: 2 },
    "2:3": { width: 2, height: 3 },
    "5:4": { width: 5, height: 4 },
    "4:5": { width: 4, height: 5 },
    "21:9": { width: 21, height: 9 },
    "9:21": { width: 9, height: 21 },
    "2:1": { width: 2, height: 1 },
    "1:2": { width: 1, height: 2 },
    "18:9": { width: 18, height: 9 },
    "9:18": { width: 9, height: 18 },
    "19.5:9": { width: 19.5, height: 9 },
    "9:19.5": { width: 9, height: 19.5 },
    "20:9": { width: 20, height: 9 },
    "9:20": { width: 9, height: 20 },
    "5:7": { width: 5, height: 7 },
    "7:5": { width: 7, height: 5 }
  };

  return ratios[aspectRatio] || ratios["1:1"];
}

function getImageAspectRatioAliases(key) {
  return [key, key.replace(":", "x")];
}

function getImageAspectRatioDiff(width, height, targetWidth, targetHeight) {
  const left = width * targetHeight;
  const right = height * targetWidth;
  const scale = Math.max(Math.abs(left), Math.abs(right), 1);
  return Math.abs(left - right) / scale;
}

export function detectImageAspectRatio(width, height, availableValues = null) {
  const safeWidth = Number(width);
  const safeHeight = Number(height);
  if (!Number.isFinite(safeWidth) || safeWidth <= 0 || !Number.isFinite(safeHeight) || safeHeight <= 0) {
    return null;
  }

  let best = null;

  for (const candidate of IMAGE_INPUT_ASPECT_RATIO_CANDIDATES) {
    const diff = getImageAspectRatioDiff(safeWidth, safeHeight, candidate.width, candidate.height);
    if (!best || diff < best.diff) {
      best = {
        id: candidate.key,
        label: candidate.label || candidate.key,
        diff,
        aliases: candidate.aliases || getImageAspectRatioAliases(candidate.key)
      };
    }
  }

  const tolerance = 0.03;
  if (!best || best.diff > tolerance) {
    return null;
  }

  if (Array.isArray(availableValues) && availableValues.length) {
    return best.aliases.find((alias) => availableValues.includes(alias)) || null;
  }

  return best.id;
}

export function getClosestImageAspectRatio(width, height) {
  return detectImageAspectRatio(width, height) || "1:1";
}

export function getImageInputAspectRatioInfo(width, height) {
  const safeWidth = Number(width);
  const safeHeight = Number(height);
  if (!Number.isFinite(safeWidth) || safeWidth <= 0 || !Number.isFinite(safeHeight) || safeHeight <= 0) {
    return {
      value: null,
      label: "Niestandardowa",
      isKnown: false,
      orientation: "unknown"
    };
  }

  let best = null;
  for (const candidate of IMAGE_INPUT_ASPECT_RATIO_CANDIDATES) {
    const diff = getImageAspectRatioDiff(safeWidth, safeHeight, candidate.width, candidate.height);
    if (!best || diff < best.diff) {
      best = {
        value: candidate.key,
        label: candidate.label || candidate.key,
        diff
      };
    }
  }

  const tolerance = 0.03;
  const orientation = safeWidth === safeHeight ? "square" : safeWidth > safeHeight ? "landscape" : "portrait";
  if (best && best.diff <= tolerance) {
    return {
      value: best.value,
      label: best.label,
      isKnown: true,
      orientation
    };
  }

  return {
    value: null,
    label: `Niestandardowa: ${safeWidth}x${safeHeight}`,
    isKnown: false,
    orientation
  };
}

export function calculateLinkedImageDimension(sourceField, rawValue, aspectRatio) {
  if (typeof rawValue !== "string" || rawValue.trim() === "") {
    return "";
  }

  const numericValue = Number(rawValue);
  if (!Number.isFinite(numericValue) || numericValue <= 0) {
    return null;
  }

  const ratio = getImageAspectRatioValues(aspectRatio);
  if (sourceField === "imageCustomWidth") {
    return String(Math.max(1, Math.round((numericValue * ratio.height) / ratio.width)));
  }

  if (sourceField === "imageCustomHeight") {
    return String(Math.max(1, Math.round((numericValue * ratio.width) / ratio.height)));
  }

  return null;
}

export function calculateImageDimensionsForAspectChange(width, height, previousAspectRatio, nextAspectRatio) {
  const currentWidth = Number(width);
  const currentHeight = Number(height);
  if (!Number.isFinite(currentWidth) || currentWidth <= 0 || !Number.isFinite(currentHeight) || currentHeight <= 0) {
    return null;
  }

  const previousRatio = getImageAspectRatioValues(previousAspectRatio);
  const nextRatio = getImageAspectRatioValues(nextAspectRatio);
  const isInverseOrientation =
    previousRatio.width === nextRatio.height &&
    previousRatio.height === nextRatio.width;

  if (isInverseOrientation) {
    return {
      width: String(currentHeight),
      height: String(currentWidth)
    };
  }

  const nextIsLandscape = nextRatio.width > nextRatio.height;
  const nextIsPortrait = nextRatio.width < nextRatio.height;
  const longEdge = Math.max(currentWidth, currentHeight);
  const shortEdge = Math.min(currentWidth, currentHeight);

  if (nextRatio.width === nextRatio.height) {
    const squareEdge = Math.max(shortEdge, Math.min(currentWidth, currentHeight));
    return {
      width: String(squareEdge),
      height: String(squareEdge)
    };
  }

  if (nextIsLandscape) {
    const widthFromLongEdge = longEdge;
    const heightFromLongEdge = Math.max(1, Math.round((widthFromLongEdge * nextRatio.height) / nextRatio.width));
    return {
      width: String(widthFromLongEdge),
      height: String(heightFromLongEdge)
    };
  }

  if (nextIsPortrait) {
    const heightFromLongEdge = longEdge;
    const widthFromLongEdge = Math.max(1, Math.round((heightFromLongEdge * nextRatio.width) / nextRatio.height));
    return {
      width: String(widthFromLongEdge),
      height: String(heightFromLongEdge)
    };
  }

  return null;
}

export function getImageOutputFormatConfig(format) {
  const configs = {
    jpg: { ext: "jpg", codecArgs: ["-c:v", "mjpeg", "-q:v", "2"] },
    png: { ext: "png", codecArgs: ["-c:v", "png"] },
    webp: { ext: "webp", codecArgs: ["-c:v", "libwebp", "-lossless", "0", "-quality", "92"] },
    bmp: { ext: "bmp", codecArgs: ["-c:v", "bmp"] },
    tiff: { ext: "tiff", codecArgs: ["-c:v", "tiff"] }
  };

  return configs[format] || configs.png;
}

function buildAudioConversionArgs(inputPath, outputPath, params, context = {}) {
  const formatConfig = getAudioFormatConfig(params.audioFormat);
  const sampleRateValidationMessage = validateOutputSampleRateForAudioFormat(
    params.audioFormat,
    params.outputSampleRate,
    formatConfig.codecArgs,
    context
  );
  if (sampleRateValidationMessage) {
    throw new Error(sampleRateValidationMessage);
  }
  const args = ["-i", inputPath, "-map", "0:a:0?"];
  const audioFilters = [];

  if (params.normalizeLoudness === true) {
    audioFilters.push("loudnorm=I=-16:TP=-1.5:LRA=11");
  }

  const volumeBoostPercent = integerInRange(params.volumeBoostPercent, 0, 0, 200);
  if (volumeBoostPercent > 0) {
    const volumeMultiplier = formatFilterNumber(1 + (volumeBoostPercent / 100), 4);
    audioFilters.push(`volume=${volumeMultiplier}`);
  }

  if (audioFilters.length > 0) {
    args.push("-af", audioFilters.join(","));
  }

  args.push("-ar", getSafeOutputSampleRate(params.audioFormat, params.outputSampleRate));
  args.push(...formatConfig.codecArgs);

  if (formatConfig.supportsBitrate) {
    args.push("-b:a", params.bitrate);
  }

  return args.concat(outputPath);
}

function buildVideoConversionArgs(inputPath, outputPath, params, inputInfo = null) {
  const formatConfig = getVideoFormatConfig(params.videoFormat);
  const codecConfig = getVideoCodecConfig(getNormalizedVideoCodec(params.videoFormat, params.videoCodec));
  const sourceBitrateKbps = Math.round(Number(inputInfo?.videoBitrateKbps));
  const videoBitrate = params.videoBitrate === "source"
    ? Number.isFinite(sourceBitrateKbps) && sourceBitrateKbps > 0
      ? `${sourceBitrateKbps}k`
      : getRecommendedVideoBitrate(inputInfo, params.videoFormat, params.videoCodec)
    : params.videoBitrate;

  return ["-i", inputPath]
    .concat(codecConfig.codecArgs)
    .concat(["-b:v", videoBitrate])
    .concat(formatConfig.audioArgs)
    .concat(formatConfig.extraOutputArgs)
    .concat(outputPath);
}

function getGifFpsValue(params) {
  return params.gifFpsPreset || "12";
}

export function validateVideoToGifParams(params = {}, context = {}) {
  if (!GIF_FPS_OPTIONS.some((option) => option.value === params.gifFpsPreset)) {
    return translateConfigValidation(
      context,
      "configValidation.videoToGif.invalidFps",
      {},
      "Wybierz poprawną wartość FPS dla animacji."
    );
  }

  if (!GIF_RESOLUTION_OPTIONS.some((option) => option.value === params.gifResolutionPreset)) {
    return translateConfigValidation(
      context,
      "configValidation.videoToGif.invalidResolution",
      {},
      "Wybierz poprawną rozdzielczość animacji."
    );
  }

  return null;
}

export function validateTrimVideoParams(params = {}, inputEntries = [], context = {}) {
  const startSeconds = parseTimecodeToSeconds(params.startTime);
  const durationSeconds = parseTimecodeToSeconds(params.duration);

  if (!Number.isFinite(startSeconds) || startSeconds < 0) {
    return translateConfigValidation(
      context,
      "configValidation.trimVideo.invalidStartTime",
      {},
      "Pole Czas początkowy (HH:MM:SS) musi mieć format HH:MM:SS."
    );
  }

  if (!Number.isFinite(durationSeconds) || durationSeconds <= 0) {
    return translateConfigValidation(
      context,
      "configValidation.trimVideo.invalidDuration",
      {},
      "Pole Czas trwania (HH:MM:SS) musi mieć format HH:MM:SS."
    );
  }

  const entries = Array.isArray(inputEntries)
    ? inputEntries
        .map((entry) => ({
          name: typeof entry?.name === "string" && entry.name.trim()
            ? entry.name.trim()
            : translateConfigValidation(context, "configValidation.trimVideo.unknownFileName", {}, "plik"),
          durationSeconds: Number(entry?.durationSeconds)
        }))
    : [];

  if (!entries.length) {
    return null;
  }

  const multiFile = entries.length > 1;
  const formatProblem = (entry, message) => (multiFile ? `${entry.name}: ${message}` : message);
  const problems = [];

  for (const entry of entries) {
    const fileLengthSeconds = entry.durationSeconds;
    const fileLengthLabel = Number.isFinite(fileLengthSeconds) && fileLengthSeconds > 0
      ? formatSecondsToTimecode(fileLengthSeconds)
      : null;
    const endSeconds = startSeconds + durationSeconds;

    if (!Number.isFinite(fileLengthSeconds) || fileLengthSeconds <= 0) {
      problems.push(formatProblem(entry, translateConfigValidation(
        context,
        "configValidation.trimVideo.durationReadFailed",
        {},
        "Nie udało się odczytać długości filmu."
      )));
      continue;
    }

    if (startSeconds >= fileLengthSeconds) {
      problems.push(formatProblem(entry, translateConfigValidation(
        context,
        "configValidation.trimVideo.startOutOfRange",
        { duration: fileLengthLabel },
        `Czas początkowy jest poza zakresem filmu. Film ma ${fileLengthLabel}.`
      )));
      continue;
    }

    if (durationSeconds > fileLengthSeconds) {
      problems.push(formatProblem(entry, translateConfigValidation(
        context,
        "configValidation.trimVideo.durationTooLong",
        { duration: fileLengthLabel },
        `Wybrany czas trwania jest zbyt długi. Film ma tylko ${fileLengthLabel}.`
      )));
      continue;
    }

    if (endSeconds > fileLengthSeconds) {
      problems.push(formatProblem(entry, translateConfigValidation(
        context,
        "configValidation.trimVideo.rangeEndsOutside",
        { duration: fileLengthLabel, end: formatSecondsToTimecode(endSeconds) },
        `Wybrany zakres kończy się poza długością filmu. Film ma ${fileLengthLabel}, a wybrany zakres kończy się na ${formatSecondsToTimecode(endSeconds)}.`
      )));
    }
  }

  if (!problems.length) {
    return null;
  }

  return multiFile
    ? translateConfigValidation(
      context,
      "configValidation.trimVideo.cannotStartMulti",
      { problems: problems.join("\n- ") },
      `Nie można rozpocząć przycinania:\n- ${problems.join("\n- ")}`
    )
    : problems[0];
}

export function validateExtractAudioParams(params = {}, context = {}) {
  const action = params.extractAudioAction || "extract";
  if (!EXTRACT_AUDIO_ACTION_OPTIONS.some((option) => option.value === action)) {
    return translateConfigValidation(
      context,
      "configValidation.extractAudio.invalidAction",
      {},
      "Wybierz poprawną akcję audio."
    );
  }

  if (action === "remove") {
    return null;
  }

  if (!EXTRACT_AUDIO_FORMAT_OPTIONS.some((option) => option.value === params.extractAudioFormat)) {
    return translateConfigValidation(
      context,
      "configValidation.extractAudio.invalidFormat",
      {},
      "Wybierz poprawny format audio."
    );
  }

  if (params.extractAudioFormat !== "original") {
    const bitrateOptions = EXTRACT_AUDIO_BITRATE_OPTIONS[params.extractAudioFormat] || [];
    const hasValidBitrate = params.extractAudioBitrate === "source" ||
      (typeof params.extractAudioBitrate === "string" && /^\d+k$/i.test(params.extractAudioBitrate)) ||
      bitrateOptions.some((option) => option.value === params.extractAudioBitrate);
    if (!hasValidBitrate) {
      return translateConfigValidation(
        context,
        "configValidation.extractAudio.invalidBitrate",
        {},
        "Wybierz poprawny bitrate audio."
      );
    }
  }

  return null;
}

export function validateAudioConversionParams(params = {}, context = {}) {
  const normalizedFormat = ["mp3", "wav", "flac", "ogg", "opus", "aac", "m4a", "aiff"].includes(params.audioFormat)
    ? params.audioFormat
    : "mp3";
  const formatConfig = getAudioFormatConfig(normalizedFormat);
  const sampleRateValidationMessage = validateOutputSampleRateForAudioFormat(
    normalizedFormat,
    params.outputSampleRate,
    formatConfig.codecArgs,
    context
  );

  if (sampleRateValidationMessage) {
    return sampleRateValidationMessage;
  }

  return null;
}

function buildAudioChannelFilter(channelMode) {
  if (channelMode === "mono") {
    return "aformat=channel_layouts=mono";
  }

  if (channelMode === "stereo") {
    return "aformat=channel_layouts=stereo";
  }

  return null;
}

export function validateAudioSettingsParams(params = {}, inputInfo = null, context = {}) {
  const channelMode = ["keep", "mono", "stereo"].includes(params.audioChannelMode) ? params.audioChannelMode : "keep";
  const reverseAudioEnabled = params.reverseAudioEnabled === true || params.reverseAudioEnabled === "true";
  const fadeInDuration = decimalInRange(params.fadeInDuration, 0, 0, 30, 3);
  const fadeOutDuration = decimalInRange(params.fadeOutDuration, 0, 0, 30, 3);

  if (channelMode === "keep" && !reverseAudioEnabled && fadeInDuration <= 0 && fadeOutDuration <= 0) {
    return translateConfigValidation(
      context,
      "configValidation.audioSettings.noChanges",
      {},
      "Nie wybrano żadnej zmiany do zastosowania."
    );
  }

  if (fadeOutDuration > 0) {
    const durationSeconds = Number(inputInfo?.durationSeconds);
    if (inputInfo && (!Number.isFinite(durationSeconds) || durationSeconds <= 0)) {
      return translateConfigValidation(
        context,
        "configValidation.audioSettings.missingDurationForFadeOut",
        {},
        "Nie udało się odczytać długości pliku audio potrzebnej do fade out."
      );
    }

    if (Number.isFinite(durationSeconds) && durationSeconds > 0 && fadeOutDuration >= durationSeconds) {
      return translateConfigValidation(
        context,
        "configValidation.audioSettings.fadeOutTooLong",
        { duration: formatSecondsToTimecode(durationSeconds) },
        `Fade out musi być krótszy niż długość pliku audio (${formatSecondsToTimecode(durationSeconds)}).`
      );
    }
  }

  return null;
}

function buildAudioSettingsArgs(inputPath, outputPath, params = {}, inputInfo = null, context = {}) {
  const validationMessage = validateAudioSettingsParams(params, inputInfo, context);
  if (validationMessage) {
    throw new Error(validationMessage);
  }

  const channelMode = ["keep", "mono", "stereo"].includes(params.audioChannelMode) ? params.audioChannelMode : "keep";
  const reverseAudioEnabled = params.reverseAudioEnabled === true || params.reverseAudioEnabled === "true";
  const fadeInDuration = decimalInRange(params.fadeInDuration, 0, 0, 30, 3);
  const fadeOutDuration = decimalInRange(params.fadeOutDuration, 0, 0, 30, 3);
  const durationSeconds = Number(inputInfo?.durationSeconds);
  const filters = [];
  const channelFilter = buildAudioChannelFilter(channelMode);

  if (channelFilter) {
    filters.push(channelFilter);
  }
  if (reverseAudioEnabled) {
    filters.push("areverse");
  }
  if (fadeInDuration > 0) {
    filters.push(`afade=t=in:st=0:d=${formatFilterNumber(fadeInDuration, 3)}`);
  }
  if (fadeOutDuration > 0) {
    const fadeOutStart = Math.max(0, durationSeconds - fadeOutDuration);
    filters.push(`afade=t=out:st=${formatFilterNumber(fadeOutStart, 3)}:d=${formatFilterNumber(fadeOutDuration, 3)}`);
  }

  const args = ["-i", inputPath, "-map", "0:a:0?"];
  if (filters.length > 0) {
    args.push("-af", filters.join(","));
  }

  return args.concat(outputPath);
}

export function buildAnimatedImageVideoFilter(params = {}) {
  const fps = getGifFpsValue(params);
  const resolution = params.gifResolutionPreset || "480p";
  const filters = [`fps=${fps}`];

  if (resolution !== "original") {
    const height = resolution.replace(/p$/, "");
    filters.push(`scale=-2:${height}:flags=lanczos`);
  }

  return filters.join(",");
}

export function buildGifPaletteArgs(inputPath, palettePath, params = {}) {
  return [
    "-i", inputPath,
    "-vf", `${buildAnimatedImageVideoFilter(params)},palettegen=stats_mode=diff`,
    palettePath
  ];
}

export function buildGifOutputArgs(inputPath, palettePath, outputPath, params = {}) {
  const filter = `${buildAnimatedImageVideoFilter(params)}[x];[x][1:v]paletteuse=dither=bayer:bayer_scale=5:diff_mode=rectangle`;
  return [
    "-i", inputPath,
    "-i", palettePath,
    "-lavfi", filter,
    "-loop", "0",
    outputPath
  ];
}

export function buildWebpOutputArgs(inputPath, outputPath, params = {}) {
  return [
    "-i", inputPath,
    "-vf", buildAnimatedImageVideoFilter(params),
    "-loop", "0",
    "-c:v", "libwebp",
    "-quality", "80",
    "-compression_level", "6",
    outputPath
  ];
}

function getWatermarkOverlayPosition(position) {
  const margin = 20;
  const positions = {
    "top-left": `${margin}:${margin}`,
    "top-right": `main_w-overlay_w-${margin}:${margin}`,
    "bottom-left": `${margin}:main_h-overlay_h-${margin}`,
    "bottom-right": `main_w-overlay_w-${margin}:main_h-overlay_h-${margin}`
  };

  return positions[position] || positions["top-right"];
}

function getWatermarkOverlayExpression(params) {
  if (params.watermarkPosition === "manual") {
    const x = positiveInteger(params.watermarkX, 100, 0, 100);
    const y = positiveInteger(params.watermarkY, 0, 0, 100);
    return {
      x: `main_w*${x}/100`,
      y: `main_h*${y}/100`
    };
  }

  const [x, y] = getWatermarkOverlayPosition(params.watermarkPosition).split(":");
  return { x, y };
}

function buildWatermarkOverlayFilter(params = {}, inputInfo = null) {
  const sizePercent = positiveInteger(params.watermarkSize, 18, 1, 100);
  const opacityPercent = positiveInteger(params.watermarkOpacity, 90, 0, 100);
  const sourceVideoWidth = positiveInteger(inputInfo?.width, 0, 0, Number.MAX_SAFE_INTEGER);
  const watermarkWidth = sourceVideoWidth > 0
    ? Math.max(1, Math.round((sourceVideoWidth * sizePercent) / 100))
    : "iw";
  const opacity = formatFilterNumber(opacityPercent / 100, 2);
  const overlayPosition = getWatermarkOverlayExpression(params);

  return [
    `[1:v]scale=${watermarkWidth}:-1,format=rgba,colorchannelmixer=aa=${opacity}[wm]`,
    `[0:v][wm]overlay=x=${overlayPosition.x}:y=${overlayPosition.y}:format=auto[v]`
  ].join(";");
}

function buildAudioTempoFilter(speed) {
  let remaining = decimalInRange(speed, 1.25, 0.5, 100, 5);
  const filters = [];

  while (remaining > 2) {
    filters.push("atempo=2");
    remaining /= 2;
  }

  filters.push(`atempo=${decimalInRange(remaining, 1, 0.5, 2, 5)}`);
  return filters.join(",");
}

function getSpeedAudioCodec(inputInfo = null) {
  const codecName = String(inputInfo?.audioCodecName || "").toLowerCase();
  if (codecName === "mp3") {
    return "libmp3lame";
  }
  if (codecName === "opus") {
    return "libopus";
  }
  if (codecName === "vorbis") {
    return "libvorbis";
  }
  return "aac";
}

function getVideoSpeedFactors(speedPercent) {
  const percent = integerInRange(speedPercent, 0, -100, 100);
  if (percent === 0) {
    return {
      videoFactor: 1,
      audioFactor: 1
    };
  }

  if (percent > 0) {
    const speed = 1 + (percent / 100);
    return {
      videoFactor: 1 / speed,
      audioFactor: speed
    };
  }

  const speed = 1 + (Math.abs(percent) / 100);
  return {
    videoFactor: speed,
    audioFactor: 1 / speed
  };
}

function buildVideoSpeedArgs(inputPath, outputPath, params, inputInfo = null) {
  const { videoFactor, audioFactor } = getVideoSpeedFactors(params.speed);
  const args = [
    "-i", inputPath,
    "-map", "0:v:0",
    "-map", "0:a?",
    "-vf", `setpts=${formatFilterNumber(videoFactor, 5)}*PTS`
  ];

  if (inputInfo?.hasAudio) {
    args.push("-af", buildAudioTempoFilter(audioFactor), "-c:a", getSpeedAudioCodec(inputInfo));
    const audioBitrateKbps = Math.round(Number(inputInfo?.audioBitrateKbps));
    if (Number.isFinite(audioBitrateKbps) && audioBitrateKbps > 0) {
      args.push("-b:a", `${audioBitrateKbps}k`);
    }
  } else {
    args.push("-an");
  }

  const sourceVideoBitrateKbps = getSourceVideoBitrateKbps(inputInfo);
  if (sourceVideoBitrateKbps) {
    const bitrateValue = `${sourceVideoBitrateKbps}k`;
    args.push("-c:v", "libx264", "-b:v", bitrateValue, "-maxrate", bitrateValue, "-bufsize", `${Math.max(sourceVideoBitrateKbps * 2, sourceVideoBitrateKbps)}k`);
  } else {
    args.push("-c:v", "libx264", "-crf", "18", "-preset", "medium");
  }

  return args.concat([
    "-fps_mode", "passthrough",
    "-movflags", "+faststart",
    "-map_metadata", "0",
    "-map_chapters", "0",
    outputPath
  ]);
}

export function getResolutionPresetDimensions(value) {
  const preset = VIDEO_RESOLUTION_PRESETS[normalizeResizeVideoPreset(value)];

  return {
    width: String(preset.width),
    height: String(preset.height),
    orientation: preset.width > preset.height ? "horizontal" : "vertical"
  };
}

function getInputBaseName(inputPath) {
  const fileName = String(inputPath).split(/[\\/]/).pop() || "plik";
  return fileName.replace(/\.[^.]+$/, "") || "plik";
}

function sanitizeOutputBaseName(value, fallback = "plik") {
  const normalized = String(value || "")
    .trim()
    .replace(/[<>:"/\\|?*]/g, "_")
    .replace(/\.+$/, "");

  return normalized || fallback;
}

export function buildOutputFileName(inputPath, operation, customBaseName = "", params = {}) {
  const sourceBaseName = getInputBaseName(inputPath);
  const baseName = sanitizeOutputBaseName(customBaseName || sourceBaseName, sourceBaseName);
  const outputExt = typeof operation.getOutputExt === "function" ? operation.getOutputExt(params, inputPath) : operation.outputExt;
  const suffix = typeof operation.getOutputSuffix === "function"
    ? operation.getOutputSuffix(params)
    : operation.outputNameSuffix || "";
  const outputSuffix = sanitizeOutputBaseName(suffix, "");
  return `${baseName}${outputSuffix ? `_${outputSuffix}` : ""}.${outputExt}`;
}

export function buildExtractAudioOutputFileName(inputPath, customBaseName = "", streamIndex = 0, extension = "mp3", totalStreams = 1) {
  const sourceBaseName = getInputBaseName(inputPath);
  const baseName = sanitizeOutputBaseName(customBaseName || sourceBaseName, sourceBaseName);
  const suffix = totalStreams > 1
    ? `-audio-${streamIndex + 1}`
    : "-audio";
  return `${baseName}${suffix}.${extension}`;
}

export function buildExtractAudioArgs(inputPath, outputPath, params = {}, streamIndex = 0, sourceBitRate = null) {
  if (params.extractAudioAction === "remove") {
    return ["-i", inputPath, "-c:v", "copy", "-an", outputPath];
  }

  const args = ["-i", inputPath, "-map", `0:a:${streamIndex}`];

  if (params.extractAudioFormat === "original") {
    return args.concat(["-c:a", "copy", outputPath]);
  }

  const formatConfig = getExtractAudioFormatConfig(params.extractAudioFormat);
  if (!formatConfig) {
    throw new Error("Nie wybrano poprawnego formatu audio.");
  }
  const sourceBitrateKbps = Math.round(Number(sourceBitRate) / 1000);
  const outputBitrate = params.extractAudioBitrate === "source"
    ? Number.isFinite(sourceBitrateKbps) && sourceBitrateKbps > 0
      ? `${sourceBitrateKbps}k`
      : "128k"
    : params.extractAudioBitrate;

  return args
    .concat(formatConfig.codecArgs)
    .concat(["-b:a", outputBitrate])
    .concat(outputPath);
}

function buildImageOutputArgs(outputPath, format = "png") {
  const args = ["-frames:v", "1"];
  if (format === "png") {
    args.push("-update", "1");
  }
  args.push(outputPath);
  return args;
}

function buildImageConversionArgs(inputPath, outputPath, params, inputInfo = null) {
  const formatConfig = getImageOutputFormatConfig(params.imageOutputFormat);
  const [targetWidth, targetHeight] = params.imageResizePreset === "manual"
    ? [params.imageCustomWidth, params.imageCustomHeight]
    : String(params.imageResizePreset || FIELD_DEFS.imageResizePreset.default).split("x");
  const sourceWidth = Number(inputInfo?.width) || 0;
  const sourceHeight = Number(inputInfo?.height) || 0;
  const requestedWidth = Number(targetWidth) || 0;
  const requestedHeight = Number(targetHeight) || 0;
  const scaleFlags = sourceWidth > 0 &&
    sourceHeight > 0 &&
    requestedWidth > 0 &&
    requestedHeight > 0 &&
    (requestedWidth > sourceWidth || requestedHeight > sourceHeight)
    ? ":flags=lanczos"
    : "";
  const targetRatio = requestedWidth > 0 && requestedHeight > 0 ? requestedWidth / requestedHeight : 1;
  const sourceRatio = sourceWidth > 0 && sourceHeight > 0 ? sourceWidth / sourceHeight : targetRatio;
  const cropData = inputInfo?.cropData;
  let scaleFilter = `scale=${targetWidth}:${targetHeight}${scaleFlags}`;

  if (cropData) {
    const cropWidth = positiveInteger(cropData.width, sourceWidth || requestedWidth, 1, sourceWidth || Number.MAX_SAFE_INTEGER);
    const cropHeight = positiveInteger(cropData.height, sourceHeight || requestedHeight, 1, sourceHeight || Number.MAX_SAFE_INTEGER);
    const cropX = positiveInteger(cropData.x, 0, 0, Math.max(0, (sourceWidth || cropWidth) - cropWidth));
    const cropY = positiveInteger(cropData.y, 0, 0, Math.max(0, (sourceHeight || cropHeight) - cropHeight));
    scaleFilter = `crop=${cropWidth}:${cropHeight}:${cropX}:${cropY},${scaleFilter}`;
  } else if (Math.abs(sourceRatio - targetRatio) > 0.01) {
    throw new Error("Wybrany rozmiar wymaga zatwierdzenia kadru obrazu.");
  }

  return ["-i", inputPath, "-vf", scaleFilter]
    .concat(formatConfig.codecArgs)
    .concat(buildImageOutputArgs(outputPath, formatConfig.ext));
}

function buildBlackWhiteMixerFilter(intensityPercent) {
  const intensity = integerInRange(intensityPercent, 100, 0, 100) / 100;
  const keep = 1 - intensity;
  const luma = { r: 0.299 * intensity, g: 0.587 * intensity, b: 0.114 * intensity };
  const coefficients = [
    keep + luma.r, luma.g, luma.b, 0,
    luma.r, keep + luma.g, luma.b, 0,
    luma.r, luma.g, keep + luma.b, 0
  ];

  return `colorchannelmixer=${coefficients.map((value) => formatFilterNumber(value, 5)).join(":")}`;
}

function buildBlackWhiteImageFilter(params = {}) {
  const mode = normalizeBlackWhiteMode(params.blackWhiteMode);
  const contrastPercent = integerInRange(params.blackWhiteContrast, 0, -100, 100);
  const brightnessPercent = integerInRange(params.blackWhiteBrightness, 0, -100, 100);
  const oldContrastValue = 100 + ((contrastPercent / 100) * 50);
  const oldBrightnessValue = (brightnessPercent / 100) * 30;
  const userContrast = oldContrastValue / 100;
  const userBrightness = oldBrightnessValue / 250;
  const presets = {
    classic: { contrast: 1, brightness: 0 },
    bright: { contrast: 0.92, brightness: 0.035 },
    contrast: { contrast: 1.18, brightness: 0 },
    dark: { contrast: 1.08, brightness: -0.045 },
    soft: { contrast: 0.85, brightness: 0.015 }
  };
  const preset = presets[mode] || presets.classic;
  const contrast = clamp(preset.contrast * userContrast, 0.5, 1.5);
  const brightness = clamp(preset.brightness + userBrightness, -0.3, 0.3);
  const filters = [buildBlackWhiteMixerFilter(params.blackWhiteIntensity)];

  if (contrast !== 1 || brightness !== 0) {
    filters.push(`eq=contrast=${formatFilterNumber(contrast, 4)}:brightness=${formatFilterNumber(brightness, 4)}`);
  }

  return filters.join(",");
}

function buildBlackWhiteImageArgs(inputPath, outputPath, params = {}) {
  return ["-i", inputPath, "-vf", buildBlackWhiteImageFilter(params)]
    .concat(buildImageOutputArgs(outputPath, "png"));
}

function escapeSubtitlePath(filePath) {
  return filePath
    .replace(/\\/g, "/")
    .replace(/:/g, "\\:")
    .replace(/'/g, "\\'")
    .replace(/\[/g, "\\[")
    .replace(/\]/g, "\\]");
}

function buildFitIntoCanvasFilter(width, height) {
  return `scale=${width}:${height}:force_original_aspect_ratio=decrease,pad=${width}:${height}:(ow-iw)/2:(oh-ih)/2:black`;
}

function buildResizeVideoArgs(inputPath, outputPath, params = {}) {
  const presetKey = normalizeResizeVideoPreset(params.resolutionPreset);
  const preset = VIDEO_RESOLUTION_PRESETS[presetKey];
  const format = RESIZE_VIDEO_FORMAT_OPTIONS.some((option) => option.value === params.resizeVideoFormat)
    ? params.resizeVideoFormat
    : "mp4";
  const formatConfig = getResizeVideoFormatConfig(format);
  const args = [
    "-i", inputPath,
    "-vf", buildFitIntoCanvasFilter(preset.width, preset.height),
    "-c:v", formatConfig.videoCodec,
    "-b:v", getResizeVideoBitrate(presetKey, format)
  ];

  if (formatConfig.h264) {
    args.push("-pix_fmt", "yuv420p");
  }

  return args.concat([
    "-c:a", formatConfig.audioCodec,
    "-b:a", formatConfig.audioBitrate,
    outputPath
  ]);
}

function buildRotateArgs(inputPath, outputPath, rotation, reencodeVideo) {
  const suffix = reencodeVideo
    ? ["-c:v", "libx264", "-c:a", "aac", outputPath]
    : [outputPath];

  const filter = {
    none: null,
    cw: "transpose=1",
    ccw: "transpose=2",
    "180": "hflip,vflip"
  }[rotation] || null;

  return filter
    ? ["-i", inputPath, "-vf", filter].concat(suffix)
    : ["-i", inputPath].concat(suffix);
}

function getRotationFilter(rotation) {
  return {
    none: null,
    cw: "transpose=1",
    ccw: "transpose=2",
    "180": "hflip,vflip"
  }[rotation] || null;
}

function buildImageRotateFlipArgs(inputPath, outputPath, params = {}) {
  const filters = [
    getRotationFilter(params.rotation),
    params.flipHorizontal === true || params.flipHorizontal === "true" ? "hflip" : null,
    params.flipVertical === true || params.flipVertical === "true" ? "vflip" : null
  ].filter(Boolean);

  const args = ["-i", inputPath];
  if (filters.length > 0) {
    args.push("-vf", filters.join(","));
  }

  return args.concat(buildImageOutputArgs(outputPath, "png"));
}

function buildImageSharpnessArgs(inputPath, outputPath, params = {}) {
  const blurPercent = clamp(Number(params.blurStrength) || 0, 0, 100);
  const sharpenPercent = clamp(Number(params.sharpenAmount) || 0, 0, 100);
  const blurStrength = (blurPercent / 100) * 40;
  // ffmpeg's unsharp luma_amount is valid only in [-2, 5]; it errors (not clamps)
  // outside that range, so map 0-100% to 0-5 rather than 0-20.
  const sharpenAmount = (sharpenPercent / 100) * 5;
  const filters = [];

  if (Number.isFinite(blurStrength) && blurStrength > 0) {
    filters.push(`boxblur=${formatFilterNumber(blurStrength, 4)}`);
  }
  if (Number.isFinite(sharpenAmount) && sharpenAmount > 0) {
    filters.push(`unsharp=5:5:${formatFilterNumber(sharpenAmount, 4)}:5:5:0.0`);
  }

  const args = ["-i", inputPath];
  if (filters.length > 0) {
    args.push("-vf", filters.join(","));
  }

  return args.concat(buildImageOutputArgs(outputPath, "png"));
}

function formatFilterNumber(value, fractionDigits = 4) {
  const numericValue = Number(value);
  if (!Number.isFinite(numericValue)) {
    return "0";
  }

  return Number(numericValue.toFixed(fractionDigits)).toString();
}

function buildColorChannelMixerFilter(intensityFactor) {
  const identity = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0];
  const sepia = [0.393, 0.769, 0.189, 0, 0.349, 0.686, 0.168, 0, 0.272, 0.534, 0.131, 0];
  const coefficients = identity.map((base, index) => base + ((sepia[index] - base) * intensityFactor));
  return `colorchannelmixer=${coefficients.map((value) => formatFilterNumber(value)).join(":")}`;
}

function buildColorStylePresetFilters(params = {}) {
  const mode = normalizeVideoStyleMode(params.styleMode);
  const intensityFactor = decimalInRange(params.styleIntensity, 100, 0, 100, 3) / 100;

  if (mode === "none" || intensityFactor <= 0) {
    return [];
  }

  const filters = [];
  const saturation = formatFilterNumber(1 - intensityFactor);
  const contrast = formatFilterNumber(1 + (0.25 * intensityFactor));
  const brightness = formatFilterNumber(0.06 * intensityFactor);
  const higherSaturation = formatFilterNumber(1 + (0.35 * intensityFactor));
  const lowerSaturation = formatFilterNumber(Math.max(0, 1 - (0.35 * intensityFactor)));
  const sepiaFilter = buildColorChannelMixerFilter(intensityFactor);

  switch (mode) {
    case "grayscale":
      filters.push(`hue=s=${saturation}`);
      break;
    case "grayscale_contrast":
      filters.push(`hue=s=${saturation}`);
      filters.push(`eq=contrast=${contrast}`);
      break;
    case "sepia":
      filters.push(sepiaFilter);
      break;
    case "vintage":
      filters.push(`eq=contrast=${formatFilterNumber(1 + (0.15 * intensityFactor))}:saturation=${formatFilterNumber(1 - (0.25 * intensityFactor))}:brightness=${formatFilterNumber(0.02 * intensityFactor)}`);
      filters.push(`colorbalance=rs=${formatFilterNumber(0.08 * intensityFactor)}:gs=${formatFilterNumber(0.03 * intensityFactor)}:bs=${formatFilterNumber(-0.05 * intensityFactor)}`);
      break;
    case "stronger_colors":
      filters.push(`eq=saturation=${higherSaturation}`);
      break;
    case "weaker_colors":
      filters.push(`eq=saturation=${lowerSaturation}`);
      break;
    case "brighter":
      filters.push(`eq=brightness=${brightness}`);
      break;
    case "darker":
      filters.push(`eq=brightness=${formatFilterNumber(-0.06 * intensityFactor)}`);
      break;
    case "higher_contrast":
      filters.push(`eq=contrast=${contrast}`);
      break;
    case "warmer":
      filters.push(`colorbalance=rs=${formatFilterNumber(0.08 * intensityFactor)}:gs=${formatFilterNumber(0.03 * intensityFactor)}:bs=${formatFilterNumber(-0.04 * intensityFactor)}`);
      break;
    case "cooler":
      filters.push(`colorbalance=rs=${formatFilterNumber(-0.05 * intensityFactor)}:gs=${formatFilterNumber(0)}:bs=${formatFilterNumber(0.08 * intensityFactor)}`);
      break;
    case "negative":
      filters.push("negate");
      break;
    default:
      break;
  }

  return filters;
}

function buildColorStyleAdvancedFilter(params = {}) {
  const brightnessAdjust = integerInRange(params.brightnessAdjust, 0, -50, 50);
  const contrastAdjust = integerInRange(params.contrastAdjust, 0, -50, 100);
  const saturationAdjust = integerInRange(params.saturationAdjust, 0, -100, 100);

  const brightness = brightnessAdjust !== 0 ? formatFilterNumber(brightnessAdjust / 250, 4) : null;
  const contrast = contrastAdjust !== 0 ? formatFilterNumber(1 + (contrastAdjust / 100), 4) : null;
  const saturation = saturationAdjust !== 0 ? formatFilterNumber(Math.max(0, 1 + (saturationAdjust / 100)), 4) : null;

  if (!brightness && !contrast && !saturation) {
    return null;
  }

  return `eq=brightness=${brightness || "0"}:contrast=${contrast || "1"}:saturation=${saturation || "1"}`;
}

function buildColorStyleVideoArgs(inputPath, outputPath, params = {}, inputInfo = null) {
  const filters = [
    ...buildColorStylePresetFilters(params),
    buildColorStyleAdvancedFilter(params)
  ].filter(Boolean);

  // Kolor i styl wideo to operacja filtra wizualnego, więc zachowujemy parametry
  // wejściowe możliwie najbliżej oryginału i zmieniamy tylko obraz.
  const args = ["-i", inputPath, "-map", "0:v:0", "-map", "0:a?"];
  if (filters.length > 0) {
    args.push("-vf", filters.join(","));
  }

  const sourceVideoBitrateKbps = Math.round(Number(inputInfo?.videoBitrateKbps));
  if (Number.isFinite(sourceVideoBitrateKbps) && sourceVideoBitrateKbps > 0) {
    const bitrateValue = `${sourceVideoBitrateKbps}k`;
    args.push("-b:v", bitrateValue, "-maxrate", bitrateValue, "-bufsize", `${Math.max(sourceVideoBitrateKbps * 2, sourceVideoBitrateKbps)}k`);
  } else {
    args.push("-crf", "18", "-preset", "medium");
  }

  return args.concat([
    "-c:v", "libx264",
    "-fps_mode", "passthrough",
    "-movflags", "+faststart",
    "-map_metadata", "0",
    "-map_chapters", "0",
    "-c:a", "copy",
    outputPath
  ]);
}

function getSourceVideoBitrateKbps(inputInfo = {}) {
  const candidates = [
    inputInfo?.videoBitrateKbps,
    inputInfo?.totalBitrateKbps
  ];

  for (const candidate of candidates) {
    const numericValue = Math.round(Number(candidate));
    if (Number.isFinite(numericValue) && numericValue > 0) {
      return numericValue;
    }
  }

  return null;
}

export const OPERATIONS = {
  video: [
    {
      id: "convert_video",
      label: "Format i jakość",
      fields: ["videoFormat", "videoCodec", "videoBitrate"],
      getOutputExt: (params) => getVideoFormatConfig(params.videoFormat).ext,
      buildArgs: ({ inputPath, outputPath, params, inputInfo }) => buildVideoConversionArgs(inputPath, outputPath, params, inputInfo)
    },
    {
      id: "video_to_gif",
      label: "Wideo do GIF",
      fields: ["gifFpsPreset", "gifResolutionPreset", "gifExportWebp"],
      getOutputExt: (params) => params.gifExportWebp ? "webp" : "gif",
      buildArgs: ({ inputPath, outputPath, params }) => buildWebpOutputArgs(inputPath, outputPath, params)
    },
    {
      id: "resize_video",
      label: "Zmiana rozdzielczo\u015bci",
      fields: ["resolutionPreset", "resizeVideoFormat"],
      getOutputExt: (params) => getResizeVideoFormatConfig(params.resizeVideoFormat).ext,
      buildArgs: ({ inputPath, outputPath, params }) => buildResizeVideoArgs(inputPath, outputPath, params)
    },
    { id: "trim_video", label: "Przytnij wideo", fields: ["startTime", "duration"], outputExt: "mp4", buildArgs: ({ inputPath, outputPath, params }) => ["-ss", params.startTime, "-t", params.duration, "-i", inputPath, "-c:v", "libx264", "-c:a", "aac", outputPath] },
    {
      id: "extract_audio",
      label: "Wyodrębnij audio",
      fields: ["extractAudioAction", "extractAudioFormat", "extractAudioBitrate"],
      getOutputExt: (params) => params.extractAudioAction === "remove"
        ? "mp4"
        : params.extractAudioFormat === "original"
        ? "audio"
        : getExtractAudioFormatConfig(params.extractAudioFormat)?.ext || "mp3",
      buildArgs: ({ inputPath, outputPath, params }) => buildExtractAudioArgs(inputPath, outputPath, params, 0)
    },
    {
      id: "rotate_video",
      label: "Obr\u00f3\u0107 wideo",
      fieldOverrides: {
        rotation: {
          label: "Opcje",
          options: [
            { value: "none", label: "Brak" },
            { value: "cw", label: "90\u00b0 w prawo" },
            { value: "ccw", label: "90\u00b0 w lewo" },
            { value: "180", label: "180\u00b0" },
            { value: "mirror", label: "Odbicie lustrzane" }
          ]
        }
      },
      fields: ["rotation"],
      outputExt: "mp4",
      buildArgs: ({ inputPath, outputPath, params }) => buildRotateArgs(inputPath, outputPath, params.rotation, true)
    },
    {
      id: "grayscale_video",
      label: "Kolor i styl wideo",
      helpText: "Zastosuj gotowy preset kolorystyczny albo drobne korekty obrazu. Domyślnie nie zmienia obrazu.",
      fields: ["styleMode", "styleIntensity", "brightnessAdjust", "contrastAdjust", "saturationAdjust"],
      outputExt: "mp4",
      outputNameSuffix: "color-style",
      buildArgs: ({ inputPath, outputPath, params, inputInfo }) => buildColorStyleVideoArgs(inputPath, outputPath, params, inputInfo)
    },
    {
      id: "add_watermark",
      label: "Dodaj znak wodny",
      helpText: "Dodaje obraz jako znak wodny. Możesz ustawić jego wielkość, przezroczystość oraz pozycję w kadrze.",
      fieldOverrides: {
        coverImage: { label: "Plik znaku wodnego", placeholder: "Wybierz obraz znaku wodnego..." }
      },
      fields: ["coverImage", "watermarkPosition", "watermarkSize", "watermarkOpacity", "watermarkX", "watermarkY"],
      outputExt: "mp4",
      buildArgs: ({ inputPath, outputPath, params, extraInputs, inputInfo }) => {
        if (!extraInputs.coverImage) {
          throw new Error("Nie wybrano pliku znaku wodnego.");
        }

        const args = [
          "-i", inputPath,
          "-i", extraInputs.coverImage,
          "-filter_complex", buildWatermarkOverlayFilter(params, inputInfo),
          "-map", "[v]",
          "-map", "0:a?",
        ];

        const sourceVideoBitrateKbps = getSourceVideoBitrateKbps(inputInfo);
        if (sourceVideoBitrateKbps) {
          const bitrateValue = `${sourceVideoBitrateKbps}k`;
          args.push("-c:v", "libx264", "-b:v", bitrateValue, "-maxrate", bitrateValue, "-bufsize", `${Math.max(sourceVideoBitrateKbps * 2, sourceVideoBitrateKbps)}k`);
        } else {
          args.push("-c:v", "libx264", "-crf", "18", "-preset", "medium");
        }

        return args.concat([
          "-fps_mode", "passthrough",
          "-pix_fmt", "yuv420p",
          "-movflags", "+faststart",
          "-map_metadata", "0",
          "-map_chapters", "0",
          "-c:a", "copy",
          "-shortest",
          outputPath
        ]);
      }
    },
    { id: "burn_subtitles", label: "Wklej napisy", helpText: "Wypala napisy bezpośrednio w obraz wideo i zapisuje wynik jako MP4. Obsługiwane pliki napisów: SRT, VTT i ASS.", fields: ["subtitles"], outputExt: "mp4", buildArgs: ({ inputPath, outputPath, extraInputs }) => ["-i", inputPath, "-vf", `subtitles='${escapeSubtitlePath(extraInputs.subtitles)}'`, "-c:v", "libx264", "-c:a", "aac", outputPath] },
    {
      id: "video_speed",
      label: "Zmień prędkość wideo",
      fieldOverrides: {
        speed: { label: "Zmiana prędkości", default: "0", min: -100, max: 100, step: 1, showScale: false }
      },
      fields: ["speed"],
      outputExt: "mp4",
      buildArgs: ({ inputPath, outputPath, params, inputInfo }) => buildVideoSpeedArgs(inputPath, outputPath, params, inputInfo)
    }
  ],
  audio: [
    { id: "convert_audio", label: "Format i parametry audio", fields: ["audioFormat", "normalizeLoudness", "volumeBoostPercent", "outputSampleRate", "bitrate"], getOutputExt: (params) => getAudioFormatConfig(params.audioFormat).ext, buildArgs: ({ inputPath, outputPath, params, language }) => buildAudioConversionArgs(inputPath, outputPath, params, { language }) },
    { id: "trim_audio", label: "Przytnij audio", fields: ["startTime", "duration"], outputExt: "mp3", buildArgs: ({ inputPath, outputPath, params }) => ["-ss", params.startTime, "-t", params.duration, "-i", inputPath, "-map", "0:a:0?", outputPath] },
    { id: "audio_settings", label: "Ustawienia audio", fields: ["audioChannelMode", "reverseAudioEnabled", "fadeInDuration", "fadeOutDuration"], outputExt: "mp3", buildArgs: ({ inputPath, outputPath, params, inputInfo, language }) => buildAudioSettingsArgs(inputPath, outputPath, params, inputInfo, { language }) },
    { id: "add_metadata", label: "Podaj metadane", fieldOverrides: { coverImage: { label: "Plik okładki", placeholder: "Wybierz obraz okładki" } }, fields: ["coverImage", "metadataArtist", "metadataTitle", "metadataReleaseDate", "metadataGenre", "removeCover", "removeAllMetadata"], getOutputExt: (_params, inputPath) => getAudioMetadataOutputExtension(inputPath) || "mp3", buildArgs: ({ inputPath, outputPath, params, extraInputs, language }) => buildAddMetadataArgs(inputPath, outputPath, params, extraInputs, null, { language }) },
    { id: "audio_speed", label: "Zmie\u0144 pr\u0119dko\u015b\u0107 audio", fieldOverrides: { speed: { showScale: false } }, fields: ["speed"], outputExt: "mp3", buildArgs: ({ inputPath, outputPath, params }) => ["-i", inputPath, "-map", "0:a:0?", "-filter:a", `atempo=${decimalInRange(params.speed, 1.0, 0.5, 2, 3)}`, outputPath] }
  ],
  image: [
    {
      id: "resize_image",
      label: "Rozmiar i format",
      fields: ["imageAspectRatio", "imageResizePreset", "imageCustomWidth", "imageCustomHeight", "imageOutputFormat"],
      getOutputExt: (params) => getImageOutputFormatConfig(params.imageOutputFormat).ext,
      buildArgs: ({ inputPath, outputPath, params, inputInfo }) => buildImageConversionArgs(inputPath, outputPath, params, inputInfo)
    },
    { id: "rotate_image", label: "Obrót i odbicie", fields: ["rotation", "flipHorizontal", "flipVertical"], outputExt: "png", buildArgs: ({ inputPath, outputPath, params }) => buildImageRotateFlipArgs(inputPath, outputPath, params) },
    {
      id: "grayscale_image",
      label: "Czarno-białe",
      helpText: "Zamienia obraz na czarno-biały i pozwala dobrać styl efektu.",
      fieldOverrides: {
        blackWhiteContrast: { default: "0", min: -100, max: 100, step: 1 },
        blackWhiteBrightness: { default: "0", min: -100, max: 100, step: 1 }
      },
      fields: ["blackWhiteMode", "blackWhiteIntensity", "blackWhiteContrast", "blackWhiteBrightness"],
      outputExt: "png",
      buildArgs: ({ inputPath, outputPath, params }) => buildBlackWhiteImageArgs(inputPath, outputPath, params)
    },
    {
      id: "sharpness_image",
      label: "Ostrość",
      fieldOverrides: {
        blurStrength: { label: "Rozmycie", showScale: false, default: "0", min: 0, max: 100, step: 1 },
        sharpenAmount: { label: "Wyostrzenie", showScale: false, default: "0", min: 0, max: 100, step: 1 }
      },
      fields: ["sharpenAmount", "blurStrength"],
      outputExt: "png",
      buildArgs: ({ inputPath, outputPath, params }) => buildImageSharpnessArgs(inputPath, outputPath, params)
    }
  ]
};

export function getOperation(mediaType, operationId) {
  return OPERATIONS[mediaType]?.find((operation) => operation.id === operationId) || null;
}
