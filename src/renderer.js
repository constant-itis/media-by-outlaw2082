import {
  calculateImageDimensionsForAspectChange,
  calculateLinkedImageDimension,
  CATEGORY_META,
  detectImageAspectRatio,
  FIELD_DEFS,
  OPERATIONS,
  buildOutputFileName,
  getAudioFormatConfig,
  getAllowedOutputSampleRateOptions,
  getAudioMetadataEntries,
  normalizeMetadataPerFileOptions,
  getAudioMetadataSupportProfile,
  resolveAudioMetadataCoverPlanForFile,
  getExtractAudioBitrateOptions,
  getImageInputAspectRatioInfo,
  getImageResizePresetOptions,
  getOperation,
  getRecommendedVideoBitrate,
  getSupportedVideoCodecOptions,
  getSafeOutputSampleRate,
  formatSecondsToTimecode,
  validateAddMetadataParams,
  validateAudioSettingsParams,
  validateAudioConversionParams,
  validateTrimVideoParams,
  normalizeParams
} from "./shared/ffmpeg-config.js";
import {
  getLocalizedDefaultHelpEntry,
  getLocalizedGlobalCpuLimitHelp,
  getLocalizedHelpAuthorSignature,
  getLocalizedOperationHelp
} from "./shared/operation-help.js";
import {
  applyTranslations,
  getLanguage,
  getLocalizedOperationDescription,
  getLocalizedOperationLabel,
  localizeCategoryMeta,
  localizeFieldDef,
  localizeOptions,
  setLanguage,
  t
} from "./shared/i18n/index.js";
import Cropper from "../node_modules/cropperjs/dist/cropper.esm.js";

const CPU_LIMIT_OPTIONS = [100, 90, 80, 70, 60, 50, 40, 30, 20, 10];
const ASPECT_DETECT_DEBUG_KEY = "mediaByOutlaw2082.debugAspectDetect";
const COLOR_STYLE_NUMERIC_BOUNDS = {
  styleIntensity: { min: 0, max: 100 },
  brightnessAdjust: { min: -50, max: 50 },
  contrastAdjust: { min: -50, max: 100 },
  saturationAdjust: { min: -100, max: 100 }
};
const COLOR_STYLE_UI_BOUNDS = {
  brightnessAdjust: { min: -50, max: 50, step: 1 },
  contrastAdjust: { min: -100, max: 100, step: 1 },
  saturationAdjust: { min: -100, max: 100, step: 1 }
};
const BLACK_WHITE_NUMERIC_BOUNDS = {
  blackWhiteIntensity: { min: 0, max: 100 },
  blackWhiteContrast: { min: -100, max: 100 },
  blackWhiteBrightness: { min: -100, max: 100 }
};
const SHARPNESS_NUMERIC_BOUNDS = {
  sharpenAmount: { min: 0, max: 100 },
  blurStrength: { min: 0, max: 100 }
};
const AUDIO_SETTINGS_DURATION_FIELDS = new Set(["fadeInDuration", "fadeOutDuration"]);
const COLOR_STYLE_NUMERIC_FIELDS = new Set(Object.keys(COLOR_STYLE_NUMERIC_BOUNDS));
const BLACK_WHITE_NUMERIC_FIELDS = new Set(Object.keys(BLACK_WHITE_NUMERIC_BOUNDS));
const SHARPNESS_NUMERIC_FIELDS = new Set(Object.keys(SHARPNESS_NUMERIC_BOUNDS));
const COLOR_STYLE_PERCENT_FIELDS = new Set(["brightnessAdjust", "contrastAdjust", "saturationAdjust"]);
const AUDIO_CONVERT_NUMERIC_BOUNDS = {
  volumeBoostPercent: { min: 0, max: 200 }
};
const AUDIO_SPEED_CHANGE_BOUNDS = { min: -50, max: 100, step: 1 };
const AUDIO_SPEED_UI_BOUNDS = { min: -100, max: 100, step: 1 };

const state = {
  mediaType: "video",
  operationId: OPERATIONS.video[0].id,
  expandedType: null,
  cpuLimitPercent: 100,
  inputFiles: [],
  inputFilesByType: {
    video: [],
    audio: [],
    image: []
  },
  imageProbeInfoByPath: {},
  extractAudioProbeInfoByPath: {},
  imageCropDataByPath: {},
  outputDir: "",
  params: {},
  paramFiles: {},
  metadataCoverDraft: {},
  metadataModalFieldErrors: {},
  metadataBatchConfirmed: false,
  metadataSingleNameConfirmed: false,
  outputNameOverrides: {},
  running: false,
  videoProbeInfoByPath: {},
  videoProbeInfo: null,
  imageProbeInfo: null,
  autoVideoBitrate: true,
  autoExtractAudioBitrate: true,
  inputSelectionVersion: 0,
  outputSelectionVersion: 0,
  probeVersion: 0
};
const TIMECODE_PATTERN = /^(\d{2}):(\d{2}):(\d{2})$/;
const PROGRESS_ANIMATION_INTERVAL_MS = 120;

function getRuntimeStatusText(key, params = {}) {
  return t(`runtime.status.${key}`, params);
}

function getReadyStatusText() {
  return getRuntimeStatusText("readyToStart");
}

const els = {
  appShell: document.getElementById("app-shell"),
  categoryList: document.getElementById("category-list"),
  btnSingleInput: document.getElementById("btn-single-input"),
  singleInputLabel: document.getElementById("single-input-label"),
  btnOutputDir: document.getElementById("btn-output-dir"),
  outputDirLabel: document.getElementById("output-dir-label"),
  languageSelect: document.getElementById("language-select"),
  paramsContainer: document.getElementById("params-container"),
  paramsWrapper: document.getElementById("params-wrapper"),
  opLabel: document.getElementById("op-label"),
  paramsHelpBtn: document.getElementById("params-help-btn"),
  cpuLimitSelect: document.getElementById("cpu-limit-select"),
  paramsResetBtn: document.getElementById("params-reset-btn"),
  startBtn: document.getElementById("start-btn"),
  progressStatus: document.getElementById("progress-status"),
  statusSuccess: document.getElementById("status-success"),
  statusNotice: document.getElementById("status-notice"),
  statusNoticeText: document.getElementById("status-notice-text"),
  statusNoticeEditor: document.getElementById("status-notice-editor"),
  statusNoticeInput: document.getElementById("status-notice-input"),
  statusNoticeActions: document.getElementById("status-notice-actions"),
  statusNoticeCancel: document.getElementById("status-notice-cancel"),
  statusNoticeConfirm: document.getElementById("status-notice-confirm"),
  progressPercent: document.getElementById("progress-percent"),
  progressBar: document.getElementById("progress-bar"),
  cropModal: document.getElementById("crop-modal"),
  cropModalClose: document.getElementById("crop-modal-close"),
  cropModalCancel: document.getElementById("crop-modal-cancel"),
  cropModalConfirm: document.getElementById("crop-modal-confirm"),
  cropModalImage: document.getElementById("crop-modal-image"),
  cropModalDescription: document.getElementById("crop-modal-description"),
  cropModalMeta: document.getElementById("crop-modal-meta"),
  cropQueueModal: document.getElementById("crop-queue-modal"),
  cropQueueModalClose: document.getElementById("crop-queue-modal-close"),
  cropQueueModalCloseSecondary: document.getElementById("crop-queue-modal-close-secondary"),
  cropQueueCropNext: document.getElementById("crop-queue-crop-next"),
  cropQueueModalSummary: document.getElementById("crop-queue-modal-summary"),
  cropQueueModalMeta: document.getElementById("crop-queue-modal-meta"),
  cropQueueList: document.getElementById("crop-queue-list"),
  helpModal: document.getElementById("help-modal"),
  helpModalClose: document.getElementById("help-modal-close"),
  helpModalTitle: document.getElementById("help-modal-title"),
  helpModalBody: document.getElementById("help-modal-body"),
  helpModalSignature: document.getElementById("help-modal-signature"),
  metadataCoverModal: document.getElementById("metadata-cover-modal"),
  metadataCoverModalClose: document.getElementById("metadata-cover-modal-close"),
  metadataCoverModalCancel: document.getElementById("metadata-cover-modal-cancel"),
  metadataCoverModalSave: document.getElementById("metadata-cover-modal-save"),
  metadataCoverList: document.getElementById("metadata-cover-list"),
  metadataCoverModalSummary: document.getElementById("metadata-cover-modal-summary"),
  metadataCoverModalError: document.getElementById("metadata-cover-modal-error")
};

const nativeApi = window.electron ?? {
  checkOutputConflicts: async () => [],
  onTranscodeProgress: () => {},
  probeMediaFiles: async () => [],
  probeAudioStreams: async () => [],
  runNativeBatch: async () => {},
  selectFiles: async () => [],
  selectOutputDir: async () => "",
  selectSupportFile: async () => ""
};

const progressState = {
  displayValue: 0,
  targetValue: 0,
  timerId: null,
  creepTimerId: null
};

let pendingNoticeState = null;
let currentRunHadConflict = false;
let addMetadataCompatibilityNoticeVisible = false;
let openCustomSelect = null;
let cropper = null;
let cropModalState = null;
let cropCheckTimer = null;
let cropQueueOpen = false;
let helpModalOpen = false;
let helpModalTrigger = null;
let metadataCoverModalOpen = false;
const CATEGORY_ICONS = {
  video: `
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <rect x="4.5" y="6.5" width="15" height="11" rx="2.5"></rect>
      <path d="M8 6.5l2.5 4"></path>
      <path d="M12 6.5l2.5 4"></path>
      <path d="M16 6.5l2 3.2"></path>
    </svg>
  `,
  audio: `
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M10 18.5a2.8 2.8 0 1 1-1.4-2.4V6.2l8-1.7v10.1a2.8 2.8 0 1 1-1.4-2.4V7.1L10 8.2z"></path>
    </svg>
  `,
  image: `
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <rect x="4.5" y="5.5" width="15" height="13" rx="2.5"></rect>
      <circle cx="9" cy="10" r="1.4"></circle>
      <path d="M7 16l3.2-3.4 2.4 2.4 2.1-2.3L17 16"></path>
    </svg>
  `
};

const OPERATION_HELP_TEXTS = {
  convert_video: "Zmień format, kodek i bitrate wideo. Po wczytaniu plików aplikacja wykrywa bitrate materiału źródłowego, a przy wielu różnych plikach może zachować bitrate osobno dla każdego z nich.",
  video_to_gif: "Tworzy animowany GIF albo WebP z pliku wideo. Dobierz FPS i rozdzielczość świadomie: wyższe wartości dają cięższy plik i większe obciążenie komputera.",
  resize_video: "Zmienia wideo do wybranego presetu rozdzielczości i zapisuje je w wybranym formacie pliku.",
  trim_video: "Wycina fragment wideo od wskazanego czasu początkowego przez podany czas trwania.",
  extract_audio: "Wyodrębnia audio z wideo albo usuwa dźwięk z wideo bez zmieniania obrazu, gdy format wejściowy na to pozwala.",
  rotate_video: "Obraca obraz wideo i zapisuje wynik jako MP4.",
  grayscale_video: "Dodaje gotowe presety kolorystyczne albo delikatne korekty obrazu wideo.",
  add_watermark: "Dodaje wybrany obraz jako znak wodny w narożniku wideo.",
  burn_subtitles: "Wypala napisy bezpośrednio w obraz wideo i zapisuje wynik jako MP4. Obsługiwane są pliki SRT, VTT i ASS.",
  video_speed: "Zmienia prędkość obrazu i, jeśli plik ma audio, dopasowuje też tempo dźwięku.",
  convert_audio: "Zmień format audio, częstotliwość próbkowania i bitrate, jeśli wybrany format go obsługuje. Możesz też włączyć normalizację głośności i ręcznie podbić poziom.",
  trim_audio: "Wycina fragment audio od wskazanego czasu początkowego przez podany czas trwania.",
  audio_settings: "Łączy zmianę kanałów audio, odwrócenie oraz fade in i fade out w jednym przetwarzaniu.",
  add_metadata: "Podaje metadane i pozwala nadpisać tylko wskazane pola, zachowując resztę danych z pliku tam, gdzie to możliwe.",
  audio_speed: "Zmienia tempo audio w zakresie 0.5-2.0.",
  resize_image: "Zmień rozmiar, proporcje i format obrazu. Przy ręcznym rozmiarze druga wartość jest wyliczana z proporcji.",
  rotate_image: "Obraca obraz, odbija go poziomo albo pionowo i zapisuje wynik jako PNG.",
  grayscale_image: "Zamienia obraz na czarno-biały i pozwala dobrać styl efektu.",
  sharpness_image: "Łączy rozmycie i wyostrzenie obrazu w jednym przetwarzaniu."
};

function normalizeCpuLimitPercent(value) {
  const parsed = Number.parseInt(value, 10);
  return CPU_LIMIT_OPTIONS.includes(parsed) ? parsed : 100;
}

function initParams() {
  const operation = getOperation(state.mediaType, state.operationId);
  state.params = {};
  state.paramFiles = {};
  state.metadataCoverDraft = {};
  state.autoVideoBitrate = true;
  state.autoExtractAudioBitrate = true;

  if (!operation) return;
  operation.fields.forEach((fieldKey) => {
    state.params[fieldKey] = getFieldDefinition(operation, fieldKey).default;
  });

  if (operation.id === "add_metadata") {
    state.params.metadataPerFileOptions = {};
    state.metadataBatchConfirmed = false;
    state.metadataSingleNameConfirmed = false;
  }

  if (state.mediaType === "image" && operation.id === "resize_image" && state.imageProbeInfo) {
    applyDetectedImageDefaults();
  }
}

function resetCurrentOperationSettings() {
  const operation = getOperation(state.mediaType, state.operationId);
  if (!operation || state.running) {
    return;
  }

  state.inputSelectionVersion += 1;
  state.outputSelectionVersion += 1;
  state.probeVersion += 1;

  closeCustomSelects();

  if (cropModalState) {
    closeCropModal();
  }

  window.clearTimeout(cropCheckTimer);
  cropCheckTimer = null;

  state.inputFiles = [];
  state.inputFilesByType = {
    video: [],
    audio: [],
    image: []
  };
  state.outputDir = "";
  state.outputNameOverrides = {};
  state.videoProbeInfoByPath = {};
  state.videoProbeInfo = null;
  state.extractAudioProbeInfoByPath = {};
  state.imageProbeInfoByPath = {};
  state.imageProbeInfo = null;
  clearImageCropData();
  els.singleInputLabel.textContent = t("files.choosePlaceholder");
  els.btnSingleInput.classList.remove("has-value");
  els.outputDirLabel.textContent = t("output.choosePlaceholder");
  els.btnOutputDir.classList.remove("has-value");
  resetJobStatus(getRuntimeStatusText("resetReady"), { key: "runtime.status.resetReady" });

  initParams();
  closeMetadataCoverModal();
  renderAll();
}

function getVisibleOperationFields(operation) {
  if (!operation) {
    return [];
  }

  if (operation.id === "convert_audio") {
    const selectedFormat = state.params.audioFormat || FIELD_DEFS.audioFormat.default;
    return getAudioFormatConfig(selectedFormat).supportsBitrate
      ? operation.fields
      : operation.fields.filter((fieldKey) => fieldKey !== "bitrate");
  }

  if (operation.id === "extract_audio") {
    if (state.params.extractAudioAction === "remove") {
      return operation.fields.filter((fieldKey) => fieldKey === "extractAudioAction");
    }
    return state.params.extractAudioFormat === "original"
      ? operation.fields.filter((fieldKey) => fieldKey !== "extractAudioBitrate")
      : operation.fields;
  }

  if (operation.id === "convert_video") {
    const selectedFormat = state.params.videoFormat || FIELD_DEFS.videoFormat.default;
    const availableCodecs = getSupportedVideoCodecOptions(selectedFormat).map((option) => option.value);
    return availableCodecs.length > 1
      ? operation.fields
      : operation.fields.filter((fieldKey) => fieldKey !== "videoCodec");
  }

  if (operation.id === "resize_image") {
    return operation.fields.filter((fieldKey) => {
      if (state.params.imageResizePreset !== "manual" && ["imageCustomWidth", "imageCustomHeight"].includes(fieldKey)) {
        return false;
      }
      return true;
    });
  }

  if (operation.id === "add_watermark") {
    return operation.fields.filter((fieldKey) => {
      if (state.params.watermarkPosition !== "manual" && ["watermarkX", "watermarkY"].includes(fieldKey)) {
        return false;
      }
      return true;
    });
  }

  return operation.fields;
}

function syncImageResizePresetSelection() {
  const allowedPresets = getImageResizePresetOptions(state.params.imageAspectRatio || FIELD_DEFS.imageAspectRatio.default)
    .map((option) => option.value);
  if (state.params.imageResizePreset === "manual") {
    return;
  }
  if (!allowedPresets.includes(state.params.imageResizePreset)) {
    state.params.imageResizePreset = allowedPresets[0] || FIELD_DEFS.imageResizePreset.default;
  }
}

function getImageRatioValue(aspectRatio) {
  const [width, height] = String(aspectRatio || "1:1").split(":").map(Number);
  if (!Number.isFinite(width) || !Number.isFinite(height) || width <= 0 || height <= 0) {
    return 1;
  }
  return width / height;
}

function getCurrentImageTargetAspectRatio() {
  if (state.params.imageResizePreset === "manual") {
    const width = Number(state.params.imageCustomWidth);
    const height = Number(state.params.imageCustomHeight);
    if (Number.isFinite(width) && width > 0 && Number.isFinite(height) && height > 0) {
      return width / height;
    }
  }

  return getImageRatioValue(state.params.imageAspectRatio || FIELD_DEFS.imageAspectRatio.default);
}

function normalizeImageFormatFromPath(filePath) {
  const extension = String(filePath || "").split(".").pop()?.toLowerCase() || "";
  const formatMap = {
    jpg: "jpg",
    jpeg: "jpg",
    png: "png",
    webp: "webp",
    bmp: "bmp",
    tif: "tiff",
    tiff: "tiff"
  };

  return formatMap[extension] || FIELD_DEFS.imageOutputFormat.default;
}

function getImageInfoForFile(file) {
  return state.imageProbeInfoByPath[file?.path] || null;
}

function getDetectedAspectForImageInfo(imageInfo, availableValues = null) {
  return detectImageAspectRatio(imageInfo?.width, imageInfo?.height, availableValues);
}

function getSupportedImageFormatFromPath(filePath) {
  const detectedFormat = normalizeImageFormatFromPath(filePath);
  return FIELD_DEFS.imageOutputFormat.options.some((option) => option.value === detectedFormat)
    ? detectedFormat
    : null;
}

function getImageBatchSummary() {
  const imageFiles = state.inputFiles.filter((file) => getImageInfoForFile(file));
  const targetAspectValues = FIELD_DEFS.imageAspectRatio.options.map((option) => option.value);
  const aspects = imageFiles
    .map((file) => getDetectedAspectForImageInfo(getImageInfoForFile(file), targetAspectValues))
    .filter(Boolean);
  const dimensions = imageFiles
    .map((file) => {
      const info = getImageInfoForFile(file);
      return `${Number(info?.width) || 0}x${Number(info?.height) || 0}`;
    })
    .filter((value) => value !== "0x0");
  const formats = imageFiles
    .map((file) => getSupportedImageFormatFromPath(file.path))
    .filter(Boolean);

  return {
    fileCount: imageFiles.length,
    uniqueAspects: [...new Set(aspects)],
    uniqueDimensions: [...new Set(dimensions)],
    uniqueFormats: [...new Set(formats)]
  };
}

function applyDetectedImageDefaults() {
  const summary = getImageBatchSummary();
  const firstFile = state.inputFiles[0];
  const firstInfo = getImageInfoForFile(firstFile);
  const width = Number(firstInfo?.width);
  const height = Number(firstInfo?.height);
  const inputPath = firstFile?.path || "";

  if (!summary.fileCount || !width || !height) {
    return;
  }

  const availableTargetAspectValues = FIELD_DEFS.imageAspectRatio.options.map((option) => option.value);
  const detectedTargetAspect = summary.uniqueAspects.length === 1
    ? summary.uniqueAspects[0]
    : state.inputFiles.length === 1
      ? detectImageAspectRatio(width, height, availableTargetAspectValues)
      : null;
  if (detectedTargetAspect && availableTargetAspectValues.includes(detectedTargetAspect)) {
    state.params.imageAspectRatio = detectedTargetAspect;
    syncImageResizePresetSelection();
  }

  if (summary.fileCount === 1 || summary.uniqueDimensions.length === 1) {
    const [detectedWidth, detectedHeight] = (summary.uniqueDimensions[0] || `${width}x${height}`).split("x");
    state.params.imageResizePreset = "manual";
    state.params.imageCustomWidth = detectedWidth;
    state.params.imageCustomHeight = detectedHeight;
  } else if (state.params.imageResizePreset === "manual") {
    state.params.imageCustomWidth = "";
    state.params.imageCustomHeight = "";
  } else {
    syncImageResizePresetSelection();
  }

  if (summary.uniqueFormats.length === 1) {
    state.params.imageOutputFormat = summary.uniqueFormats[0];
  } else if (state.inputFiles.length === 1) {
    state.params.imageOutputFormat = normalizeImageFormatFromPath(inputPath);
  }

  if (window.localStorage.getItem(ASPECT_DETECT_DEBUG_KEY) === "true") {
    const inputAspect = getImageInputAspectRatioInfo(width, height);
    console.log("[aspect-detect]", {
      fileName: firstFile?.name || "",
      naturalWidth: width,
      naturalHeight: height,
      rawRatio: width / height,
      inputAspect,
      detectedTargetAspect,
      targetAspectRatio: state.params.imageAspectRatio,
      availableTargetAspectValues,
      batchSummary: summary,
      orientation: firstInfo?.orientation || null
    });
  }
}

function getOperationHelpText(operation) {
  return getLocalizedOperationDescription(operation, OPERATION_HELP_TEXTS[operation?.id] || "");
}

function resolveHelpEntry(operation) {
  const language = getLanguage();
  const entry = operation ? getLocalizedOperationHelp(operation.id, language) : null;
  const defaultHelpEntry = getLocalizedDefaultHelpEntry(language);

  return {
    ...defaultHelpEntry,
    ...entry,
    title: entry?.title || getLocalizedOperationLabel(operation) || defaultHelpEntry.title,
    category: entry?.category || (operation?.id ? state.mediaType : ""),
    intro: {
      ...defaultHelpEntry.intro,
      ...(entry?.intro || {})
    },
    batchProcessing: {
      ...defaultHelpEntry.batchProcessing,
      ...(entry?.batchProcessing || {})
    },
    cpuLimit: {
      ...defaultHelpEntry.cpuLimit,
      ...(entry?.cpuLimit || {})
    },
    fields: Array.isArray(entry?.fields) ? entry.fields : defaultHelpEntry.fields,
    whenToUse: Array.isArray(entry?.whenToUse) ? entry.whenToUse : defaultHelpEntry.whenToUse,
    warnings: Array.isArray(entry?.warnings) ? entry.warnings : defaultHelpEntry.warnings,
    tips: Array.isArray(entry?.tips) ? entry.tips : defaultHelpEntry.tips
  };
}

function renderHelpList(items, className) {
  if (!Array.isArray(items) || !items.length) {
    return "";
  }

  return `
    <ul class="${className}">
      ${items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
    </ul>
  `;
}

function formatHelpFieldMeta(field) {
  const parts = [];

  if (field.type) {
    parts.push(`${t("helpModal.typeLabel")}: ${field.type}`);
  }

  if (field.defaultValue !== undefined && field.defaultValue !== null && field.defaultValue !== "") {
    parts.push(`${t("helpModal.defaultLabel")}: ${field.defaultValue}`);
  }

  if (field.range && typeof field.range === "object") {
    const rangeParts = [];
    if (field.range.min !== undefined) {
      rangeParts.push(`min ${field.range.min}`);
    }
    if (field.range.max !== undefined) {
      rangeParts.push(`max ${field.range.max}`);
    }
    if (field.range.step !== undefined) {
      rangeParts.push(`step ${field.range.step}`);
    }
    if (rangeParts.length) {
      parts.push(`${t("helpModal.rangeLabel")}: ${rangeParts.join(", ")}`);
    }
  } else if (Array.isArray(field.options) && field.options.length) {
    parts.push(`${t("helpModal.optionsLabel")}: ${field.options.join(", ")}`);
  }

  if (field.unit) {
    parts.push(`${t("helpModal.unitLabel")}: ${field.unit}`);
  }

  if (typeof field.required === "boolean") {
    parts.push(field.required ? t("helpModal.requiredLabel") : t("helpModal.optionalLabel"));
  }

  return parts.map((part) => `<span>${escapeHtml(part)}</span>`).join("");
}

function renderHelpFields(fields) {
  if (!Array.isArray(fields) || !fields.length) {
    return "";
  }

  return `
    <section class="help-modal-section">
      <h3 class="help-modal-section__title">${escapeHtml(t("helpModal.parametersTitle"))}</h3>
      <div class="help-modal-fields">
        ${fields.map((field) => `
          <article class="help-modal-field">
            <div class="help-modal-field__head">
              <h4 class="help-modal-field__title">${escapeHtml(field.label || field.key || t("helpModal.fieldFallback"))}</h4>
              <div class="help-modal-field__meta">${formatHelpFieldMeta(field)}</div>
            </div>
            ${field.explanation ? `<p class="help-modal-copy">${escapeHtml(field.explanation)}</p>` : ""}
            ${field.practicalExample ? `<p class="help-modal-copy"><strong>${escapeHtml(t("helpModal.exampleLabel"))}:</strong> ${escapeHtml(field.practicalExample)}</p>` : ""}
            ${renderHelpList(field.warnings, "help-modal-inline-list")}
          </article>
        `).join("")}
      </div>
    </section>
  `;
}

function renderHelpModalContent() {
  const operation = getOperation(state.mediaType, state.operationId);
  const entry = resolveHelpEntry(operation);
  const defaultHelpEntry = getLocalizedDefaultHelpEntry(getLanguage());
  const globalCpuLimitHelp = getLocalizedGlobalCpuLimitHelp(getLanguage());
  const cpuNotes = [globalCpuLimitHelp.text];

  if (entry.cpuLimit?.note) {
    cpuNotes.push(entry.cpuLimit.note);
  }

  const inputMarkup = entry.intro?.input
    ? `<p class="help-modal-copy"><strong>${escapeHtml(t("helpModal.inputLabel"))}:</strong> ${escapeHtml(entry.intro.input)}</p>`
    : "";
  const outputMarkup = entry.intro?.output
    ? `<p class="help-modal-copy"><strong>${escapeHtml(t("helpModal.outputLabel"))}:</strong> ${escapeHtml(entry.intro.output)}</p>`
    : "";
  const whenToUseMarkup = renderHelpList(entry.whenToUse, "help-modal-list");
  const warningsMarkup = renderHelpList(entry.warnings, "help-modal-list");
  const tipsMarkup = renderHelpList(entry.tips, "help-modal-list");

  els.helpModalTitle.textContent = entry.title || defaultHelpEntry.title;
  els.helpModalSignature.textContent = getLocalizedHelpAuthorSignature(getLanguage());
  els.helpModalBody.innerHTML = `
    <div class="help-modal-body__content">
      <p class="help-modal-summary">${escapeHtml(entry.summary || defaultHelpEntry.summary)}</p>
      ${(inputMarkup || outputMarkup) ? `
        <section class="help-modal-section">
          <h3 class="help-modal-section__title">${escapeHtml(t("helpModal.scopeTitle"))}</h3>
          ${inputMarkup}
          ${outputMarkup}
        </section>
      ` : ""}
      ${whenToUseMarkup ? `
        <section class="help-modal-section">
          <h3 class="help-modal-section__title">${escapeHtml(t("helpModal.whenToUseTitle"))}</h3>
          ${whenToUseMarkup}
        </section>
      ` : ""}
      ${renderHelpFields(entry.fields)}
      ${entry.batchProcessing?.note ? `
        <section class="help-modal-section">
          <h3 class="help-modal-section__title">${escapeHtml(t("helpModal.batchProcessingTitle"))}</h3>
          <p class="help-modal-copy">${escapeHtml(entry.batchProcessing.note)}</p>
        </section>
      ` : ""}
      <section class="help-modal-section">
        <h3 class="help-modal-section__title">${escapeHtml(globalCpuLimitHelp.title)}</h3>
        ${cpuNotes.map((note) => `<p class="help-modal-copy">${escapeHtml(note)}</p>`).join("")}
      </section>
      ${(warningsMarkup || tipsMarkup) ? `
        <section class="help-modal-section">
          <h3 class="help-modal-section__title">${escapeHtml(t("helpModal.notesAndLimitsTitle"))}</h3>
          ${warningsMarkup ? `<div class="help-modal-subsection"><h4 class="help-modal-subsection__title">${escapeHtml(t("helpModal.notesTitle"))}</h4>${warningsMarkup}</div>` : ""}
          ${tipsMarkup ? `<div class="help-modal-subsection"><h4 class="help-modal-subsection__title">${escapeHtml(t("helpModal.tipsTitle"))}</h4>${tipsMarkup}</div>` : ""}
        </section>
      ` : ""}
    </div>
  `;
}

function openHelpModal() {
  renderHelpModalContent();
  helpModalOpen = true;
  helpModalTrigger = document.activeElement instanceof HTMLElement ? document.activeElement : els.paramsHelpBtn;
  setHidden(els.helpModal, false);
  els.helpModalClose?.focus();
}

function closeHelpModal() {
  if (!helpModalOpen && els.helpModal.classList.contains("is-hidden")) {
    return;
  }

  helpModalOpen = false;
  setHidden(els.helpModal, true);
  if (helpModalTrigger && typeof helpModalTrigger.focus === "function") {
    helpModalTrigger.focus();
  } else {
    els.paramsHelpBtn?.focus();
  }
}

function getCurrentImageInputAspectInfo() {
  const width = Number(state.imageProbeInfo?.width);
  const height = Number(state.imageProbeInfo?.height);
  if (!width || !height) {
    return null;
  }

  return {
    width,
    height,
    ...getImageInputAspectRatioInfo(width, height)
  };
}

function getImageCropStatusMarkup() {
  if (state.mediaType !== "image" || state.operationId !== "resize_image" || !state.inputFiles.length) {
    return "";
  }

  const inputAspect = getCurrentImageInputAspectInfo();
  const inputAspectText = inputAspect && !inputAspect.isKnown
    ? `${t("runtime.crop.sourceAspect", { aspectRatio: inputAspect.label })} `
    : "";
  const batchSummary = getImageBatchSummary();
  const requiredFiles = getCropRequiredFiles();
  const stats = getCropQueueStats();
  const isBatch = state.inputFiles.length > 1;
  const mixedAspects = batchSummary.uniqueAspects.length > 1;
  const mixedDimensions = batchSummary.uniqueDimensions.length > 1;
  const mixedFormats = batchSummary.uniqueFormats.length > 1;

  if (isBatch && batchSummary.fileCount < state.inputFiles.length) {
    return `
      <div class="crop-status">
        <div>
          <strong>${escapeHtml(t("runtime.crop.analyzingTitle"))}</strong>
          <span>${escapeHtml(t("runtime.crop.analyzingBody", { count: state.inputFiles.length }))}</span>
        </div>
      </div>
    `;
  }

  if (isBatch && !requiredFiles.length) {
    const summaryParts = [
      mixedAspects ? t("runtime.crop.mixedAspects") : "",
      mixedDimensions ? t("runtime.crop.mixedDimensions") : "",
      mixedFormats ? t("runtime.crop.sharedOutputFormat") : "",
      t("runtime.crop.cropNotRequiredForRatio")
    ].filter(Boolean).join(" ");

    return `
      <div class="crop-status crop-status--ready">
        <div>
          <strong>${escapeHtml(t("runtime.crop.batchLoadedTitle", { count: state.inputFiles.length }))}</strong>
          <span>${escapeHtml(summaryParts)}</span>
        </div>
      </div>
    `;
  }

  if (!requiredFiles.length) {
    return `
      <div class="crop-status crop-status--ready">
        <div>
          <strong>${escapeHtml(t("runtime.crop.cropNotRequiredTitle"))}</strong>
          <span>${escapeHtml(`${inputAspectText}${t("runtime.crop.cropAspectMatches")}`)}</span>
        </div>
      </div>
    `;
  }

  const readyCount = requiredFiles.filter((file) => hasValidCropForFile(file)).length;
  const missingCount = requiredFiles.length - readyCount;
  const isReady = missingCount === 0;

  return `
    <div class="crop-status ${isReady ? "crop-status--ready" : "crop-status--missing"}">
      <div>
        <strong>${escapeHtml(isBatch ? (isReady ? t("runtime.crop.cropReadyTitle") : t("runtime.crop.prepareCropTitle")) : (isReady ? t("runtime.crop.frameSelectedTitle") : t("runtime.crop.selectFrameTitle")))}</strong>
        <span>${isReady
          ? escapeHtml(`${inputAspectText}${t("runtime.crop.confirmedFrames", { ready: readyCount, total: requiredFiles.length })}`)
          : isBatch
            ? escapeHtml(t("runtime.crop.batchPendingSummary", {
              pending: stats.pending,
              ready: stats.ready,
              action: mixedAspects ? t("runtime.crop.chooseCommonRatio") : t("runtime.crop.openCropQueue")
            }))
            : escapeHtml(`${inputAspectText}${t("runtime.crop.singlePendingSummary", { missing: missingCount, total: requiredFiles.length })}`)}</span>
      </div>
      <button type="button" class="notice-button ${isReady ? "notice-button--secondary" : ""}" ${isBatch ? "data-open-crop-queue" : "data-open-crop-modal"}>
        ${escapeHtml(isBatch ? t("runtime.crop.queueButton") : (isReady ? t("runtime.crop.changeFrame") : t("runtime.crop.selectFrame")))}
      </button>
    </div>
  `;
}

function getFieldDefinition(operation, fieldKey) {
  const definition = {
    ...FIELD_DEFS[fieldKey],
    ...(operation?.fieldOverrides?.[fieldKey] || {})
  };

  return localizeFieldDef(fieldKey, definition, operation?.id);
}

function isAudioSpeedField(operation, fieldKey) {
  return operation?.id === "audio_speed" && fieldKey === "speed";
}

function updateManualImageDimensions(changedFieldKey) {
  const linkedValue = calculateLinkedImageDimension(
    changedFieldKey,
    String(state.params[changedFieldKey] ?? ""),
    state.params.imageAspectRatio || FIELD_DEFS.imageAspectRatio.default
  );
  if (linkedValue == null) {
    return null;
  }

  if (changedFieldKey === "imageCustomWidth") {
    state.params.imageCustomHeight = linkedValue;
    return { fieldKey: "imageCustomHeight", value: linkedValue };
  }

  if (changedFieldKey === "imageCustomHeight") {
    state.params.imageCustomWidth = linkedValue;
    return { fieldKey: "imageCustomWidth", value: linkedValue };
  }

  return null;
}

function sanitizeManualImageInput(rawValue) {
  return String(rawValue ?? "").replace(/[^\d]/g, "");
}

function getImageManualPlaceholders(aspectRatio) {
  const presets = {
    "1:1": { width: "1200", height: "1200" },
    "16:9": { width: "1920", height: "1080" },
    "9:16": { width: "1080", height: "1920" },
    "4:3": { width: "1600", height: "1200" },
    "3:4": { width: "1200", height: "1600" }
  };

  return presets[aspectRatio] || presets["16:9"];
}

function updateImageDimensionsForAspectChange(previousAspectRatio, nextAspectRatio) {
  const nextDimensions = calculateImageDimensionsForAspectChange(
    state.params.imageCustomWidth,
    state.params.imageCustomHeight,
    previousAspectRatio || FIELD_DEFS.imageAspectRatio.default,
    nextAspectRatio || FIELD_DEFS.imageAspectRatio.default
  );

  if (!nextDimensions) {
    return;
  }

  state.params.imageCustomWidth = nextDimensions.width;
  state.params.imageCustomHeight = nextDimensions.height;
}

function getCurrentImageTargetDimensions() {
  if (state.params.imageResizePreset === "manual") {
    return {
      width: Number(state.params.imageCustomWidth) || 0,
      height: Number(state.params.imageCustomHeight) || 0
    };
  }

  const [width, height] = String(state.params.imageResizePreset || "").split("x").map(Number);
  return {
    width: Number.isFinite(width) ? width : 0,
    height: Number.isFinite(height) ? height : 0
  };
}

function getImageTargetCropSignature() {
  return `aspect:${state.params.imageAspectRatio || ""}`;
}

function imageInfoNeedsCrop(imageInfo) {
  const sourceWidth = Number(imageInfo?.width) || 0;
  const sourceHeight = Number(imageInfo?.height) || 0;
  const targetRatio = getCurrentImageTargetAspectRatio();
  if (sourceWidth <= 0 || sourceHeight <= 0 || targetRatio <= 0) {
    return false;
  }

  return Math.abs((sourceWidth / sourceHeight) - targetRatio) > 0.01;
}

function getCropRequiredFiles() {
  if (state.mediaType !== "image" || state.operationId !== "resize_image") {
    return [];
  }

  return state.inputFiles.filter((file) => imageInfoNeedsCrop(state.imageProbeInfoByPath[file.path]));
}

function hasValidCropForFile(file) {
  const cropData = state.imageCropDataByPath[file.path];
  return cropData?.signature === getImageTargetCropSignature() &&
    Number(cropData.x) >= 0 &&
    Number(cropData.y) >= 0 &&
    Number(cropData.width) > 0 &&
    Number(cropData.height) > 0;
}

function getMissingCropFiles() {
  return getCropRequiredFiles().filter((file) => !hasValidCropForFile(file));
}

function getCropQueueItems() {
  if (state.mediaType !== "image" || state.operationId !== "resize_image") {
    return [];
  }

  return state.inputFiles.map((file) => {
    const imageInfo = getImageInfoForFile(file);
    if (!imageInfo) {
      return {
        file,
        imageInfo: null,
        inputAspect: null,
        status: "error"
      };
    }

    const inputAspect = getImageInputAspectRatioInfo(imageInfo.width, imageInfo.height);
    const needsCrop = imageInfoNeedsCrop(imageInfo);
    const cropped = needsCrop && hasValidCropForFile(file);
    return {
      file,
      imageInfo,
      inputAspect,
      status: needsCrop ? (cropped ? "cropped" : "pendingCrop") : "ready"
    };
  });
}

function getCropQueueStats() {
  const items = getCropQueueItems();
  return {
    total: items.length,
    pending: items.filter((item) => item.status === "pendingCrop").length,
    cropped: items.filter((item) => item.status === "cropped").length,
    ready: items.filter((item) => item.status === "ready").length,
    error: items.filter((item) => item.status === "error").length
  };
}

function clearImageCropData() {
  state.imageCropDataByPath = {};
}

function scheduleImageCropCheck(delay = 0) {
  window.clearTimeout(cropCheckTimer);
  if (state.inputFiles.length > 1) {
    cropCheckTimer = null;
    return;
  }
  cropCheckTimer = window.setTimeout(() => {
    cropCheckTimer = null;
    openNextMissingCropModal();
  }, delay);
}

function getCropQueueStatusLabel(status) {
  const labels = {
    ready: t("runtime.crop.statusReady"),
    pendingCrop: t("runtime.crop.statusPending"),
    cropped: t("runtime.crop.statusCropped"),
    error: t("runtime.crop.statusError")
  };
  return labels[status] || t("runtime.crop.statusError");
}

function renderCropQueueModal() {
  if (!els.cropQueueModal || !cropQueueOpen) {
    return;
  }

  const items = getCropQueueItems();
  const stats = getCropQueueStats();
  els.cropQueueModalSummary.textContent = t("runtime.crop.queueSummary", stats);
  els.cropQueueModalMeta.textContent = stats.pending > 0
    ? t("runtime.crop.queuePendingMeta", { pending: stats.pending })
    : t("runtime.crop.queueReadyMeta");
  els.cropQueueCropNext.textContent = stats.pending > 0 ? t("runtime.crop.cropMissing") : t("runtime.crop.finish");
  els.cropQueueCropNext.disabled = false;
  els.cropQueueList.innerHTML = items.map((item) => {
    const dimensions = item.imageInfo ? `${item.imageInfo.width}x${item.imageInfo.height}` : t("runtime.crop.noData");
    const aspect = item.inputAspect?.label || t("runtime.crop.unknown");
    const isClickable = item.status === "pendingCrop" || item.status === "cropped";
    return `
      <div class="crop-queue-item ${isClickable ? "crop-queue-item--clickable" : ""}" data-crop-queue-path="${escapeHtml(item.file.path)}">
        <div class="crop-queue-item__main">
          <div class="crop-queue-item__name">${escapeHtml(item.file.name)}</div>
          <div class="crop-queue-item__meta">${escapeHtml(t("runtime.crop.queueItemMeta", { dimensions, aspectRatio: aspect }))}</div>
        </div>
        <span class="crop-queue-status crop-queue-status--${escapeHtml(item.status)}">${escapeHtml(getCropQueueStatusLabel(item.status))}</span>
      </div>
    `;
  }).join("");

  els.cropQueueList.querySelectorAll("[data-crop-queue-path]").forEach((row) => {
    row.addEventListener("click", () => {
      const item = items.find((candidate) => candidate.file.path === row.dataset.cropQueuePath);
      if (item?.status === "pendingCrop" || item?.status === "cropped") {
        openCropModal(item.file, { fromQueue: true });
      }
    });
  });
}

function openCropQueueModal() {
  cropQueueOpen = true;
  closeCustomSelects();
  renderCropQueueModal();
  setHidden(els.cropQueueModal, false);
}

function closeCropQueueModal() {
  cropQueueOpen = false;
  setHidden(els.cropQueueModal, true);
}

function openNextCropFromQueue() {
  const item = getCropQueueItems().find((candidate) => candidate.status === "pendingCrop");
  if (item) {
    openCropModal(item.file, { fromQueue: true });
  } else {
    closeCropQueueModal();
    showStatusMessageI18n("runtime.crop.readyToProcess", {}, 3500);
  }
}

function filePathToFileUrl(filePath) {
  const normalized = String(filePath || "").replace(/\\/g, "/");
  const prefixed = /^[a-zA-Z]:\//.test(normalized) ? `/${normalized}` : normalized;
  return `file://${encodeURI(prefixed).replace(/#/g, "%23")}`;
}

function getCropTargetAspectRatio() {
  const target = getCurrentImageTargetDimensions();
  if (target.width > 0 && target.height > 0) {
    return target.width / target.height;
  }
  return getCurrentImageTargetAspectRatio();
}

function calculateMaxCropData(imageWidth, imageHeight, targetRatio) {
  const width = Number(imageWidth) || 0;
  const height = Number(imageHeight) || 0;
  const ratio = Number(targetRatio) || 1;
  if (width <= 0 || height <= 0 || ratio <= 0) {
    return null;
  }

  const imageRatio = width / height;
  const cropWidth = imageRatio > ratio ? height * ratio : width;
  const cropHeight = imageRatio > ratio ? height : width / ratio;

  return {
    x: (width - cropWidth) / 2,
    y: (height - cropHeight) / 2,
    width: cropWidth,
    height: cropHeight
  };
}

function syncCropperFaceDragMode() {
  if (!cropper || !cropModalState?.initialCanvasData) {
    return;
  }

  const canvasData = cropper.getCanvasData();
  const face = cropper.cropper?.querySelector(".cropper-face");
  if (!face || !canvasData.width || !canvasData.height) {
    return;
  }

  const isZoomed = canvasData.width > cropModalState.initialCanvasData.width + 0.5 ||
    canvasData.height > cropModalState.initialCanvasData.height + 0.5;
  face.setAttribute("data-cropper-action", isZoomed ? "move" : "all");
}

function destroyCropper() {
  if (cropper) {
    cropper.destroy();
    cropper = null;
  }
}

function closeCropModal() {
  destroyCropper();
  cropModalState = null;
  els.cropModalImage.removeAttribute("src");
  setHidden(els.cropModal, true);
}

function openNextMissingCropModal() {
  if (state.running || cropModalState || state.mediaType !== "image" || state.operationId !== "resize_image") {
    return;
  }

  const file = getMissingCropFiles()[0];
  if (file) {
    openCropModal(file);
  }
}

function refreshCropModalText() {
  if (!cropModalState) {
    return;
  }

  const { file, imageInfo, target } = cropModalState;
  els.cropModalDescription.textContent = t("runtime.crop.modalDescription", {
    fileName: file.name,
    aspectRatio: state.params.imageAspectRatio
  });
  els.cropModalMeta.textContent = target.width > 0 && target.height > 0
    ? t("runtime.crop.modalMetaWithTarget", {
      sourceWidth: imageInfo.width,
      sourceHeight: imageInfo.height,
      targetWidth: target.width,
      targetHeight: target.height
    })
    : t("runtime.crop.modalMetaWithAspect", {
      sourceWidth: imageInfo.width,
      sourceHeight: imageInfo.height,
      aspectRatio: state.params.imageAspectRatio
    });
}

function openCropModal(file, options = {}) {
  const imageInfo = state.imageProbeInfoByPath[file.path];
  const target = getCurrentImageTargetDimensions();
  const targetAspectRatio = getCropTargetAspectRatio();
  if (!imageInfo || targetAspectRatio <= 0) {
    return;
  }

  closeCustomSelects();
  destroyCropper();
  cropModalState = {
    file,
    imageInfo,
    target,
    signature: getImageTargetCropSignature(),
    fromQueue: Boolean(options.fromQueue)
  };

  refreshCropModalText();
  els.cropModalImage.src = filePathToFileUrl(file.path);
  setHidden(els.cropModal, false);

  els.cropModalImage.onload = () => {
    destroyCropper();
    const defaultCropData = calculateMaxCropData(
      els.cropModalImage.naturalWidth || imageInfo.width,
      els.cropModalImage.naturalHeight || imageInfo.height,
      targetAspectRatio
    );

    cropper = new Cropper(els.cropModalImage, {
      aspectRatio: targetAspectRatio,
      viewMode: 2,
      dragMode: "move",
      autoCropArea: 1,
      data: defaultCropData,
      background: false,
      guides: true,
      center: true,
      movable: true,
      zoomable: true,
      zoomOnWheel: true,
      scalable: false,
      rotatable: false,
      cropBoxMovable: true,
      cropBoxResizable: true,
      toggleDragModeOnDblclick: false,
      ready() {
        cropModalState.initialCanvasData = cropper.getCanvasData();
        syncCropperFaceDragMode();
      },
      zoom() {
        window.requestAnimationFrame(syncCropperFaceDragMode);
      },
      cropend() {
        window.requestAnimationFrame(syncCropperFaceDragMode);
      }
    });
  };
}

function confirmCropModal() {
  if (!cropper || !cropModalState) {
    return;
  }

  const data = cropper.getData(true);
  if (!data || data.width <= 0 || data.height <= 0) {
    showValidationError(t("runtime.crop.readSelectedFrameFailed"));
    closeCropModal();
    return;
  }

  state.imageCropDataByPath[cropModalState.file.path] = {
    x: Math.max(0, Math.round(data.x)),
    y: Math.max(0, Math.round(data.y)),
    width: Math.max(1, Math.round(data.width)),
    height: Math.max(1, Math.round(data.height)),
    targetAspectRatio: state.params.imageAspectRatio,
    targetWidth: cropModalState.target.width,
    targetHeight: cropModalState.target.height,
    signature: cropModalState.signature
  };

  const remaining = getMissingCropFiles().length;
  const fromQueue = cropModalState.fromQueue;
  closeCropModal();
  renderParams();
  if (cropQueueOpen) {
    renderCropQueueModal();
  }
  showStatusMessageI18n(
    remaining > 0 ? "runtime.crop.savedWithRemaining" : "runtime.crop.savedReady",
    remaining > 0 ? { remaining } : {},
    3500
  );
  if (fromQueue && remaining > 0) {
    openNextCropFromQueue();
  } else {
    scheduleImageCropCheck(100);
  }
}

function cancelCropModal() {
  closeCropModal();
  renderParams();
  if (cropQueueOpen) {
    renderCropQueueModal();
  }
  showValidationError(t("runtime.crop.aspectChangeRequiresCrop"));
}

function getMediaTypeFromFileName(fileName) {
  const extension = String(fileName || "").split(".").pop()?.toLowerCase() || "";
  if (["mp4", "mov", "mkv", "webm", "avi", "m4v", "mpg", "mpeg"].includes(extension)) {
    return "video";
  }
  if (["mp3", "wav", "flac", "ogg", "opus", "aac", "m4a", "aiff", "wma"].includes(extension)) {
    return "audio";
  }
  if (["png", "jpg", "jpeg", "webp", "bmp", "gif", "tif", "tiff"].includes(extension)) {
    return "image";
  }
  return null;
}

function setActiveMediaType(type) {
  state.mediaType = type;
  state.expandedType = type;
  state.inputFiles = state.inputFilesByType[type] || [];
  state.videoProbeInfoByPath = {};
  state.videoProbeInfo = null;
  state.extractAudioProbeInfoByPath = {};
  state.imageProbeInfo = null;
}

function hideSuccessStatus() {
  setHidden(els.statusSuccess, true);
}

function showSuccessStatus() {
  els.statusSuccess.textContent = t("runtime.status.successBadge");
  setHidden(els.statusSuccess, false);
}

function setHidden(element, hidden) {
  element.classList.toggle("is-hidden", hidden);
}

function clearProgressStatusI18n() {
  delete els.progressStatus.dataset.i18nKey;
  delete els.progressStatus.dataset.i18nParams;
}

function setProgressStatusI18n(key, params = {}) {
  els.progressStatus.dataset.i18nKey = key;
  els.progressStatus.dataset.i18nParams = JSON.stringify(params);
}

function refreshProgressStatusTranslation() {
  const key = els.progressStatus.dataset.i18nKey;
  if (!key) {
    return;
  }

  let params = {};
  try {
    params = JSON.parse(els.progressStatus.dataset.i18nParams || "{}");
  } catch {
    params = {};
  }

  els.progressStatus.textContent = t(key, params);
}

function setProgress(value, statusText, statusI18n = null) {
  const safeValue = Math.max(0, Math.min(100, value));
  progressState.displayValue = safeValue;
  progressState.targetValue = safeValue;
  els.progressBar.style.width = `${safeValue}%`;
  els.progressPercent.textContent = `${Math.round(safeValue)}%`;
  if (statusText) {
    els.progressStatus.textContent = statusText;
    if (statusI18n?.key) {
      setProgressStatusI18n(statusI18n.key, statusI18n.params || {});
    } else {
      clearProgressStatusI18n();
    }
  }
}

function resetJobStatus(statusText = getReadyStatusText(), statusI18n = { key: "runtime.status.readyToStart" }) {
  stopProgressAnimation();
  stopProgressCreep();
  currentRunHadConflict = false;
  hideSuccessStatus();
  clearStatusNotice();
  setProgress(0, statusText, statusI18n);
}

function clearPreviousRunState() {
  state.outputNameOverrides = {};
  resetJobStatus();
}

function resetStatusAfterUserChange() {
  if (state.running) {
    return;
  }

  clearPreviousRunState();
}

function resetStatusState() {
  resetJobStatus(getRuntimeStatusText("ready"), { key: "runtime.status.ready" });
}

function setNoticeButtonText(button, key) {
  button.dataset.i18n = key;
  button.textContent = t(key);
}

function clearStatusNotice() {
  els.statusNoticeText.textContent = "";
  els.statusNoticeInput.value = "";
  setNoticeButtonText(els.statusNoticeCancel, "runtime.notice.cancel");
  setNoticeButtonText(els.statusNoticeConfirm, "runtime.notice.continue");
  els.statusNoticeConfirm.type = "button";
  els.statusNoticeInput.removeAttribute("data-input-path");
  setHidden(els.statusNoticeEditor, true);
  setHidden(els.statusNoticeActions, true);
  setHidden(els.statusNotice, true);
  pendingNoticeState = null;
  addMetadataCompatibilityNoticeVisible = false;
}

function showStatusNotice(message) {
  hideSuccessStatus();
  els.statusNoticeText.textContent = message;
  els.statusNoticeInput.value = "";
  setHidden(els.statusNoticeEditor, true);
  setHidden(els.statusNoticeActions, true);
  setHidden(els.statusNotice, !message);
  pendingNoticeState = null;
  addMetadataCompatibilityNoticeVisible = false;
}

function showConfirmNotice(message, onConfirm) {
  hideSuccessStatus();
  els.statusNoticeText.textContent = message;
  setNoticeButtonText(els.statusNoticeCancel, "runtime.notice.cancel");
  setNoticeButtonText(els.statusNoticeConfirm, "runtime.notice.continue");
  els.statusNoticeInput.value = "";
  setHidden(els.statusNoticeEditor, true);
  setHidden(els.statusNoticeActions, false);
  setHidden(els.statusNotice, false);
  pendingNoticeState = { mode: "confirm", onConfirm };
  addMetadataCompatibilityNoticeVisible = false;
}

function showConflictNotice(message, onRename, onAutoRename) {
  hideSuccessStatus();
  els.statusNoticeText.textContent = message;
  setNoticeButtonText(els.statusNoticeCancel, "runtime.notice.yes");
  setNoticeButtonText(els.statusNoticeConfirm, "runtime.notice.no");
  els.statusNoticeInput.value = "";
  setHidden(els.statusNoticeEditor, true);
  setHidden(els.statusNoticeActions, false);
  setHidden(els.statusNotice, false);
  pendingNoticeState = {
    mode: "choice",
    onPrimary: onRename,
    onSecondary: onAutoRename
  };
  addMetadataCompatibilityNoticeVisible = false;
}

function showRenameInputNotice(message, initialValue, onSave) {
  hideSuccessStatus();
  els.statusNoticeText.textContent = message;
  setNoticeButtonText(els.statusNoticeCancel, "runtime.notice.cancel");
  setNoticeButtonText(els.statusNoticeConfirm, "runtime.notice.saveName");
  els.statusNoticeInput.value = initialValue;
  setHidden(els.statusNoticeEditor, false);
  setHidden(els.statusNoticeActions, false);
  setHidden(els.statusNotice, false);
  pendingNoticeState = {
    mode: "input",
    onConfirm: onSave
  };
  addMetadataCompatibilityNoticeVisible = false;
  window.requestAnimationFrame(() => {
    els.statusNoticeInput.focus();
    els.statusNoticeInput.select();
  });
}

function showExtractAudioReport(results) {
  const skipped = results.filter((item) => item.status === "skipped");
  const failed = results.filter((item) => item.status === "error");
  const parts = [];

  if (skipped.length) {
    parts.push(skipped
      .map((item) => t("runtime.reports.fileHadNoAudio", { fileName: item.name }))
      .join(" "));
  }
  if (failed.length) {
    parts.push(failed.length === 1
      ? t("runtime.reports.oneFileFailed")
      : t("runtime.reports.someFilesFailed"));
  }

  if (parts.length) {
    showStatusNotice(parts.join(" | "));
  }
}

function stopProgressAnimation() {
  if (progressState.timerId) {
    window.clearInterval(progressState.timerId);
    progressState.timerId = null;
  }
}

function stopProgressCreep() {
  if (progressState.creepTimerId) {
    window.clearInterval(progressState.creepTimerId);
    progressState.creepTimerId = null;
  }
}

function startProgressCreep() {
  stopProgressCreep();
  progressState.creepTimerId = window.setInterval(() => {
    if (!state.running) {
      stopProgressCreep();
      return;
    }

    const nextTarget = Math.min(92, progressState.targetValue + 1.4);
    if (nextTarget > progressState.targetValue) {
      progressState.targetValue = nextTarget;
    }
  }, 700);
}

function animateProgressTo(value, statusText, statusI18n = null) {
  const safeValue = Math.max(0, Math.min(100, value));
  progressState.targetValue = safeValue;

  if (statusText) {
    els.progressStatus.textContent = statusText;
    if (statusI18n?.key) {
      setProgressStatusI18n(statusI18n.key, statusI18n.params || {});
    } else {
      clearProgressStatusI18n();
    }
  }

  if (progressState.timerId) {
    return;
  }

  progressState.timerId = window.setInterval(() => {
    const delta = progressState.targetValue - progressState.displayValue;

    if (Math.abs(delta) < 0.35) {
      progressState.displayValue = progressState.targetValue;
    } else {
      progressState.displayValue += Math.max(0.35, Math.abs(delta) * 0.18) * Math.sign(delta);
    }

    els.progressBar.style.width = `${progressState.displayValue}%`;
    els.progressPercent.textContent = `${Math.round(progressState.displayValue)}%`;

    if (progressState.displayValue === progressState.targetValue) {
      stopProgressAnimation();
    }
  }, PROGRESS_ANIMATION_INTERVAL_MS);
}

function showStatusMessage(message, progressValue = 0) {
  hideSuccessStatus();
  clearStatusNotice();
  setProgress(progressValue, message);
}

function showStatusMessageI18n(key, params = {}, progressValue = 0) {
  hideSuccessStatus();
  clearStatusNotice();
  setProgress(progressValue, t(key, params), { key, params });
}

function showValidationError(message) {
  hideSuccessStatus();
  showStatusNotice(message);
}

function getConflictPayload(operation) {
  return {
    language: getLanguage(),
    mediaType: state.mediaType,
    operationId: operation.id,
    inputPaths: state.inputFiles.map((file) => file.path),
    outputDir: state.outputDir,
    params: normalizeParams(state.params),
    extraInputPaths: Object.fromEntries(
      Object.entries(state.paramFiles).map(([key, file]) => [key, file.path || ""])
    ),
    outputNameOverrides: state.outputNameOverrides
  };
}

function normalizeManualBaseName(value) {
  return String(value || "")
    .trim()
    .replace(/[<>:"/\\|?*]/g, "_")
    .replace(/\.[^.]+$/, "")
    .replace(/\.+$/, "")
    .trim();
}

async function findConflict(operation) {
  return nativeApi.checkOutputConflicts(getConflictPayload(operation));
}

async function createAutoNumberedName(operation, inputPath) {
  const conflict = await findConflict(operation);
  if (!conflict || conflict.inputPath !== inputPath) {
    return null;
  }

  const extension = conflict.outputFileName.match(/\.[^.]+$/)?.[0] || "";
  const baseName = extension ? conflict.outputFileName.slice(0, -extension.length) : conflict.outputFileName;

  let candidateIndex = 1;
  while (candidateIndex < 1000) {
    const candidateBaseName = `${baseName} (${candidateIndex})`;
    state.outputNameOverrides[inputPath] = candidateBaseName;
    const nextConflict = await findConflict(operation);
    if (!nextConflict || nextConflict.inputPath !== inputPath) {
      return candidateBaseName;
    }
    candidateIndex += 1;
  }

  throw new Error(t("runtime.conflict.autoNameGenerationFailed"));
}

async function resolveOutputConflicts(operation) {
  const conflict = await findConflict(operation);
  if (!conflict) {
    return true;
  }

  currentRunHadConflict = true;

  const extension = conflict.outputFileName.match(/\.[^.]+$/)?.[0] || "";
  const currentBaseName = extension ? conflict.outputFileName.slice(0, -extension.length) : conflict.outputFileName;
  const fileLabel = conflict.outputFileName;

  return new Promise((resolve) => {
    const askForManualName = (
      message = t("runtime.conflict.renamePrompt", { fileName: fileLabel }),
      initialValue = currentBaseName
    ) => {
      showRenameInputNotice(
        message,
        initialValue,
        async () => {
          const manualBaseName = normalizeManualBaseName(els.statusNoticeInput.value);
          if (!manualBaseName) {
            askForManualName(t("runtime.conflict.invalidManualName"), initialValue);
            return;
          }

          state.outputNameOverrides[conflict.inputPath] = manualBaseName;
          const nextConflict = await findConflict(operation);
          if (nextConflict && nextConflict.inputPath === conflict.inputPath) {
            askForManualName(
              t("runtime.conflict.occupiedName", {
                fileName: buildOutputFileName(conflict.inputPath, operation, manualBaseName, normalizeParams(state.params))
              }),
              manualBaseName
            );
            return;
          }

          clearStatusNotice();
          resolve(await resolveOutputConflicts(operation));
        }
      );
      pendingNoticeState.onCancel = () => {
        clearStatusNotice();
        resolve(false);
      };
    };

    showConflictNotice(
      t("runtime.conflict.renameQuestion", { fileName: fileLabel }),
      () => {
        askForManualName();
      },
      async () => {
        try {
          await createAutoNumberedName(operation, conflict.inputPath);
          clearStatusNotice();
          resolve(await resolveOutputConflicts(operation));
        } catch (error) {
          console.error(error);
          showValidationError(t("runtime.conflict.autoNamePrepareFailed"));
          resolve(false);
        }
      }
    );
  });
}

function setRunning(isRunning) {
  state.running = isRunning;
  els.startBtn.disabled = isRunning;
  els.cpuLimitSelect.disabled = isRunning;
  els.appShell.classList.toggle("is-running", isRunning);
}

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function formatRangeScaleNumber(value) {
  const rounded = Math.abs(value) < 0.0001 ? 0 : value;
  if (Number.isInteger(rounded)) {
    return String(rounded);
  }
  return Number(rounded).toFixed(2).replace(/\.?0+$/, "");
}

function getRangeScaleUnit(fieldKey, definition) {
  const label = String(definition?.label || "");
  if (fieldKey === "speed") {
    return "x";
  }
  if (AUDIO_SETTINGS_DURATION_FIELDS.has(fieldKey) || /sekund/i.test(label)) {
    return " s";
  }
  if (fieldKey.endsWith("Percent") || /\(%\)/.test(label) || fieldKey === "styleIntensity") {
    return "%";
  }
  return "";
}

function getNiceRangeScaleTicks(fieldKey, min, max) {
  if (fieldKey === "volumeBoostPercent") {
    return [0, 50, 100, 150, 200];
  }
  if (fieldKey === "watermarkSize") {
    return [1, 25, 50, 75, 100];
  }
  if (["watermarkOpacity", "watermarkX", "watermarkY", "styleIntensity"].includes(fieldKey)) {
    return [0, 25, 50, 75, 100];
  }
  if (["fadeInDuration", "fadeOutDuration", "fadeDuration"].includes(fieldKey)) {
    return [0, 10, 20, 30];
  }
  if (fieldKey === "blurStrength") {
    return [0, 10, 20, 30, 40];
  }
  if (fieldKey === "sharpenAmount") {
    return [0, 5, 10, 15, 20];
  }
  if (fieldKey === "brightnessAdjust") {
    return [-50, 0, 50];
  }
  if (fieldKey === "contrastAdjust") {
    return [-50, 0, 100];
  }
  if (fieldKey === "saturationAdjust") {
    return [-100, 0, 100];
  }
  if (fieldKey === "speed") {
    return [0.5, 25, 50, 75, 100];
  }

  const span = max - min;
  if (span <= 0) {
    return [min, max];
  }
  const rawTicks = [0, 0.25, 0.5, 0.75, 1].map((ratio) => min + (span * ratio));
  return rawTicks.map((tick) => Number(formatRangeScaleNumber(tick)));
}

function getRangeScaleMarkup(fieldKey, definition) {
  if (definition?.showScale === false) {
    return "";
  }
  if (fieldKey === "styleIntensity") {
    return "";
  }
  const min = Number(definition?.min ?? 0);
  const max = Number(definition?.max ?? 100);
  if (!Number.isFinite(min) || !Number.isFinite(max) || min === max) {
    return "";
  }
  const unit = getRangeScaleUnit(fieldKey, definition);
  const ticks = getNiceRangeScaleTicks(fieldKey, min, max);
  const labels = ticks.map((tick) => `${formatRangeScaleNumber(tick)}${unit}`);
  return `
    <div class="range-field__scale" style="--range-scale-count: ${labels.length};" aria-hidden="true">
      ${labels.map((label) => `<span>${escapeHtml(label)}</span>`).join("")}
    </div>
  `;
}

function formatAudioSpeedTechnicalValue(value) {
  const rounded = Number(value.toFixed(3));
  return String(rounded);
}

function normalizeAudioSpeedChangePercentValue(rawValue) {
  const parsed = Number(rawValue);
  const safeValue = Number.isFinite(parsed) ? parsed : 0;
  return Math.min(AUDIO_SPEED_CHANGE_BOUNDS.max, Math.max(AUDIO_SPEED_CHANGE_BOUNDS.min, Math.round(safeValue)));
}

function normalizeAudioSpeedUiValue(rawValue) {
  const parsed = Number(rawValue);
  const safeValue = Number.isFinite(parsed) ? parsed : 0;
  return Math.min(AUDIO_SPEED_UI_BOUNDS.max, Math.max(AUDIO_SPEED_UI_BOUNDS.min, Math.round(safeValue)));
}

function audioSpeedUiToTechnical(uiValue) {
  const value = normalizeAudioSpeedUiValue(uiValue);
  if (value < 0) {
    return Number((1 + (value * 0.005)).toFixed(3));
  }
  return Number((1 + (value * 0.01)).toFixed(3));
}

function audioSpeedChangePercentToTechnical(percentValue) {
  const value = normalizeAudioSpeedChangePercentValue(percentValue);
  return Number((1 + (value / 100)).toFixed(3));
}

function normalizeAudioSpeedTechnicalValue(rawValue) {
  const parsed = Number(rawValue);
  const safeValue = Number.isFinite(parsed) ? parsed : 1;
  return formatAudioSpeedTechnicalValue(Math.min(2, Math.max(0.5, safeValue)));
}

function audioSpeedTechnicalToUi(speed) {
  const value = Number(normalizeAudioSpeedTechnicalValue(speed));
  if (value < 1) {
    return Math.round((value - 1) / 0.005);
  }
  return Math.round((value - 1) / 0.01);
}

function audioSpeedTechnicalToChangePercent(speed) {
  const value = Number(normalizeAudioSpeedTechnicalValue(speed));
  return Math.round((value - 1) * 100);
}

function formatAudioSpeedPercent(speed) {
  return formatSignedPercent(audioSpeedTechnicalToChangePercent(speed));
}

function updateVisibleCustomSelect(fieldKey) {
  const trigger = els.paramsWrapper.querySelector(`[data-select-trigger="${fieldKey}"]`);
  if (!trigger) {
    return;
  }

  const option = Array.from(trigger.parentElement?.querySelectorAll("[data-select-option]") || [])
    .find((item) => item.dataset.value === String(state.params[fieldKey] ?? ""));
  const label = option?.textContent || state.params[fieldKey] || t("common.selectPlaceholder");
  trigger.querySelector(".custom-select__value").textContent = label;
  trigger.parentElement?.querySelectorAll("[data-select-option]").forEach((item) => {
    item.classList.toggle("is-selected", item.dataset.value === String(state.params[fieldKey] ?? ""));
  });
}

function positionCustomSelectMenu(select) {
  if (!select?.classList.contains("is-open")) {
    return;
  }

  const trigger = select.querySelector("[data-select-trigger]");
  const menu = select.querySelector(".custom-select__menu");
  if (!trigger || !menu) {
    return;
  }

  const margin = 12;
  const gap = 7;
  const rect = trigger.getBoundingClientRect();
  const viewportWidth = document.documentElement.clientWidth;
  const viewportHeight = document.documentElement.clientHeight;
  const runBlock = document.querySelector(".workspace-block--grow");
  const runBlockTop = runBlock?.contains(select) ? viewportHeight : runBlock?.getBoundingClientRect().top;
  const bottomGuard = Number.isFinite(runBlockTop) ? runBlockTop : viewportHeight;
  const bottomLimit = Math.max(margin, Math.min(viewportHeight - margin, bottomGuard - margin));
  const spaceBelow = Math.max(0, bottomLimit - rect.bottom - gap);
  const maxHeight = Math.max(96, Math.min(220, spaceBelow || 220));
  const top = Math.min(rect.bottom + gap, bottomLimit - maxHeight);

  const width = Math.min(rect.width, viewportWidth - margin * 2);
  const left = Math.min(Math.max(margin, rect.left), viewportWidth - width - margin);

  menu.style.left = `${Math.round(left)}px`;
  menu.style.width = `${Math.round(width)}px`;
  menu.style.maxHeight = `${Math.round(maxHeight)}px`;
  menu.style.top = `${Math.round(Math.max(margin, top))}px`;
  menu.style.bottom = "auto";
}

function closeCustomSelects(except = null) {
  els.paramsWrapper.querySelectorAll(".custom-select.is-open").forEach((select) => {
    if (select !== except) {
      select.classList.remove("is-open");
      select.querySelector("[data-select-trigger]")?.setAttribute("aria-expanded", "false");
      const menu = select.querySelector(".custom-select__menu");
      if (menu) {
        menu.removeAttribute("style");
      }
    }
  });
  if (!except) {
    openCustomSelect = null;
  }
}

function openSelect(select, trigger) {
  closeCustomSelects(select);
  select.classList.add("is-open");
  trigger.setAttribute("aria-expanded", "true");
  openCustomSelect = select;
  positionCustomSelectMenu(select);
}

function closeSelect(select, trigger) {
  select.classList.remove("is-open");
  trigger.setAttribute("aria-expanded", "false");
  select.querySelector(".custom-select__menu")?.removeAttribute("style");
  if (openCustomSelect === select) {
    openCustomSelect = null;
  }
}

function handleParamValueChange(operation, fieldKey, nextValue, previousValue) {
  if (nextValue !== previousValue) {
    resetStatusAfterUserChange();
  }

  state.params[fieldKey] = nextValue;
  if (operation.id === "add_metadata") {
    state.metadataBatchConfirmed = false;
    reconcileAddMetadataState(fieldKey);
  }
  if (fieldKey === "videoBitrate") {
    state.autoVideoBitrate = false;
  }
  if (fieldKey === "extractAudioBitrate") {
    state.autoExtractAudioBitrate = false;
  }

  if (operation.id === "convert_audio" && fieldKey === "audioFormat") {
    state.params.outputSampleRate = getSafeOutputSampleRate(nextValue, state.params.outputSampleRate);
    renderParams();
  } else if (operation.id === "convert_audio" && fieldKey === "volumeBoostPercent") {
    updateAudioConvertValueDisplays();
  } else if (operation.id === "audio_settings" && fieldKey === "audioChannelMode") {
    renderParams();
  } else if (operation.id === "audio_settings" && fieldKey === "reverseAudioEnabled") {
    renderParams();
  } else if (operation.id === "audio_settings" && AUDIO_SETTINGS_DURATION_FIELDS.has(fieldKey)) {
    updateAudioSettingsValueDisplays();
  } else if ((operation.id === "video_speed" || operation.id === "audio_speed") && fieldKey === "speed") {
    updateSpeedValueDisplays(operation);
  } else if (operation.id === "add_metadata") {
    applyAddMetadataUiStateInPlace();
    maybeShowAddMetadataCompatibilityNotice();
  } else if (operation.id === "convert_video" && fieldKey === "videoFormat") {
    syncVideoCodecSelection();
    if (state.autoVideoBitrate) {
      applyDetectedVideoBitrate();
    }
    renderParams();
  } else if (operation.id === "convert_video" && fieldKey === "videoCodec") {
    if (state.autoVideoBitrate) {
      applyDetectedVideoBitrate();
    }
    renderParams();
  } else if (operation.id === "extract_audio" && fieldKey === "extractAudioAction") {
    if (nextValue === "extract") {
      void refreshExtractAudioProbeInfo();
    }
    renderParams();
  } else if (operation.id === "extract_audio" && fieldKey === "extractAudioFormat") {
    state.autoExtractAudioBitrate = true;
    state.params.extractAudioBitrate = pickExtractAudioBitrateForSource(nextValue);
    renderParams();
  } else if (operation.id === "extract_audio" && fieldKey === "extractAudioBitrate") {
    renderParams();
  } else if (operation.id === "grayscale_video" && fieldKey === "styleMode") {
    resetColorStyleAdvancedControls();
    updateVisibleCustomSelect(fieldKey);
    renderParams();
  } else if (operation.id === "grayscale_video" && COLOR_STYLE_NUMERIC_FIELDS.has(fieldKey)) {
    updateColorStyleValueDisplays();
  } else if (operation.id === "grayscale_image" && fieldKey === "blackWhiteMode") {
    updateVisibleCustomSelect(fieldKey);
  } else if (operation.id === "grayscale_image" && BLACK_WHITE_NUMERIC_FIELDS.has(fieldKey)) {
    updateBlackWhiteValueDisplays();
  } else if (operation.id === "sharpness_image" && SHARPNESS_NUMERIC_FIELDS.has(fieldKey)) {
    updateSharpnessValueDisplays();
  } else if (operation.id === "resize_image" && fieldKey === "imageAspectRatio") {
    updateImageDimensionsForAspectChange(previousValue, nextValue);
    syncImageResizePresetSelection();
    clearImageCropData();
    renderParams();
    if (state.inputFiles.length > 1) {
      if (cropQueueOpen) {
        renderCropQueueModal();
      }
      showStatusMessageI18n("runtime.crop.aspectChangedReset", {}, 3500);
    }
    scheduleImageCropCheck(100);
  } else if (operation.id === "resize_image" && (fieldKey === "imageCustomWidth" || fieldKey === "imageCustomHeight")) {
    const linkedUpdate = updateManualImageDimensions(fieldKey);
    if (linkedUpdate) {
      const pairedInput = els.paramsWrapper.querySelector(`[data-field="${linkedUpdate.fieldKey}"]`);
      if (pairedInput) {
        pairedInput.value = linkedUpdate.value;
      }
    }
    scheduleImageCropCheck(550);
  } else if (operation.id === "resize_image" && fieldKey === "imageResizePreset") {
    if (nextValue === "manual") {
      updateManualImageDimensions();
    }
    renderParams();
  } else if (operation.id === "add_watermark" && fieldKey === "watermarkPosition") {
    renderParams();
  } else if (operation.id === "video_to_gif" && ["gifFpsPreset", "gifResolutionPreset", "gifExportWebp"].includes(fieldKey)) {
    renderParams();
  } else {
    updateVisibleCustomSelect(fieldKey);
  }
}

function renderCategories() {
  const localizedCategoryMeta = localizeCategoryMeta(CATEGORY_META);

  els.categoryList.innerHTML = Object.entries(localizedCategoryMeta)
    .map(([type, meta]) => {
      const isOpen = state.expandedType === type;
      const isActive = state.mediaType === type;
      const operations = OPERATIONS[type];

      return `
        <div class="category-group ${isOpen ? "is-open" : ""}">
          <button type="button" class="category-btn ${isActive ? "is-active" : ""}" data-type="${type}">
            <span class="category-dot" aria-hidden="true">${CATEGORY_ICONS[type] || ""}</span>
            <span>${escapeHtml(meta.label)}</span>
            <span class="category-arrow">&rsaquo;</span>
          </button>
          <div class="category-operations ${isOpen ? "is-open" : "is-collapsed"}">
            ${operations
              .map(
                (operation) => `
                  <button
                    type="button"
                    class="operation-button ${state.operationId === operation.id ? "is-active" : ""}"
                    data-type="${type}"
                    data-operation-id="${operation.id}"
                  >
                    ${escapeHtml(getLocalizedOperationLabel(operation))}
                  </button>
                `
              )
              .join("")}
          </div>
        </div>
      `;
    })
    .join("");

  els.categoryList.querySelectorAll(".category-btn").forEach((button) => {
    button.addEventListener("click", () => {
      if (state.running) {
        return;
      }

      resetStatusState();
      const type = button.dataset.type;
      if (state.expandedType === type) {
        state.expandedType = null;
      } else {
        state.expandedType = type;
        if (!OPERATIONS[type].some((operation) => operation.id === state.operationId)) {
          setActiveMediaType(type);
          state.operationId = OPERATIONS[type][0].id;
          initParams();
        }
      }
      renderAll();
    });
  });

  els.categoryList.querySelectorAll(".operation-button").forEach((button) => {
    button.addEventListener("click", () => {
      if (state.running) {
        return;
      }

      resetStatusState();
      setActiveMediaType(button.dataset.type);
      state.operationId = button.dataset.operationId;
      state.outputNameOverrides = {};
      initParams();
      renderAll();
      if (state.mediaType === "audio" && state.operationId === "add_metadata") {
        maybeShowAddMetadataCompatibilityNotice();
      }
      if (state.mediaType === "video" && state.operationId === "extract_audio") {
        void refreshExtractAudioProbeInfo();
      }
    });
  });
}

function renderParams() {
  const operation = getOperation(state.mediaType, state.operationId);

  if (!operation) {
    delete els.paramsContainer.dataset.operationId;
    delete els.paramsWrapper.dataset.operationId;
    els.paramsHelpBtn.disabled = true;
    setHidden(els.paramsResetBtn, true);
    setHidden(els.paramsContainer, true);
    return;
  }

  els.paramsContainer.dataset.operationId = operation.id;
  els.paramsWrapper.dataset.operationId = operation.id;
  els.paramsHelpBtn.disabled = false;
  const operationLabel = getLocalizedOperationLabel(operation);

  const visibleFields = getVisibleOperationFields(operation);
  const videoCodecOptions = operation.id === "convert_video"
    ? getSupportedVideoCodecOptions(state.params.videoFormat || FIELD_DEFS.videoFormat.default)
    : [];
  const imageResizePresetOptions = operation.id === "resize_image"
    ? getImageResizePresetOptions(state.params.imageAspectRatio || FIELD_DEFS.imageAspectRatio.default)
    : [];
  const imageManualPlaceholders = operation.id === "resize_image"
    ? getImageManualPlaceholders(state.params.imageAspectRatio || FIELD_DEFS.imageAspectRatio.default)
    : null;
  const extractAudioBitrateOptions = operation.id === "extract_audio"
    ? getExtractAudioBitrateOptionsForUi(state.params.extractAudioFormat || FIELD_DEFS.extractAudioFormat.default)
    : [];
  const addMetadataUiState = operation.id === "add_metadata"
    ? getAddMetadataUiState()
    : null;
  const customOperationMarkup = operation.id === "grayscale_video"
      ? renderColorStyleSection(operation)
      : operation.id === "convert_audio"
        ? renderAudioConvertSection(operation)
      : operation.id === "grayscale_image"
        ? renderBlackWhiteImageSection(operation)
      : operation.id === "sharpness_image"
        ? renderSharpnessImageSection(operation)
      : operation.id === "audio_settings"
        ? renderAudioSettingsSection(operation)
      : null;
  void getOperationHelpText(operation);
  if (!visibleFields.length) {
    els.opLabel.textContent = `${t("processing.operationPrefix")}: ${operationLabel}`;
    setHidden(els.paramsResetBtn, false);
    els.paramsWrapper.innerHTML = "";
    setHidden(els.paramsContainer, false);
    if (helpModalOpen) {
      renderHelpModalContent();
    }
    return;
  }

  els.opLabel.textContent = `${t("processing.parametersPrefix")}: ${operationLabel}`;
  setHidden(els.paramsResetBtn, false);
  els.paramsWrapper.innerHTML = (customOperationMarkup || visibleFields
    .map((fieldKey) => {
      const baseDefinition = getFieldDefinition(operation, fieldKey);
      const definition = operation.id === "audio_speed" && fieldKey === "speed"
        ? { ...baseDefinition, max: 2, step: 0.05, showScale: baseDefinition.showScale }
        : baseDefinition;
      const value = definition.type === "toggle" ? Boolean(state.params[fieldKey]) : state.params[fieldKey] || "";
      const placeholder = fieldKey === "imageCustomWidth"
        ? imageManualPlaceholders?.width || definition.default
        : fieldKey === "imageCustomHeight"
          ? imageManualPlaceholders?.height || definition.default
          : definition.default;

      if (definition.type === "select") {
        const rawOptionsSource = fieldKey === "videoCodec"
          ? videoCodecOptions
          : fieldKey === "imageResizePreset"
            ? imageResizePresetOptions
            : fieldKey === "videoBitrate"
              ? getVideoBitrateOptions(definition.options)
              : fieldKey === "extractAudioBitrate"
                ? extractAudioBitrateOptions
              : definition.options;
        const optionsSource = localizeOptions(fieldKey, rawOptionsSource);
        const selectedLabel = optionsSource.find((option) => option.value === value)?.label || t("common.selectPlaceholder");
        const options = optionsSource
          .map(
            (option) => `
              <button
                type="button"
                class="custom-select__option ${value === option.value ? "is-selected" : ""}"
                data-select-option="${fieldKey}"
                data-value="${escapeHtml(option.value)}"
              >
                ${escapeHtml(option.label)}
              </button>
            `
          )
          .join("");

        return `
          <div class="field">
            <div class="field-label-row">
              <label class="field-label">${escapeHtml(definition.label)}</label>
            </div>
            <div class="custom-select" data-select="${fieldKey}">
              <button
                type="button"
                class="custom-select__trigger"
                data-select-trigger="${fieldKey}"
                aria-haspopup="listbox"
                aria-expanded="false"
              >
                <span class="custom-select__value">${escapeHtml(selectedLabel)}</span>
                <span class="custom-select__chevron" aria-hidden="true"></span>
              </button>
              <div class="custom-select__menu" role="listbox">
                ${options}
              </div>
            </div>
          </div>
        `;
      }

      if (definition.type === "file") {
        return `
          <div class="field">
            <label class="field-label">${escapeHtml(definition.label)}</label>
            <button type="button" class="picker-button ${value ? "has-value" : ""}" data-file-trigger="${fieldKey}" data-file-accept="${escapeHtml(definition.accept || "")}" data-file-label="${escapeHtml(definition.label)}" ${(fieldKey === "coverImage" && addMetadataUiState?.disableCoverPicker) ? "disabled" : ""}>
              <span id="label-${fieldKey}">${escapeHtml(value || definition.placeholder || t("runtime.files.chooseFile"))}</span>
            </button>
          </div>
        `;
      }

      if (definition.type === "checkbox") {
        const checkboxId = `field-${fieldKey}`;
        return `
          <div class="field field--checkbox">
            <label class="field-label" for="${escapeHtml(checkboxId)}">${escapeHtml(definition.label)}</label>
            <label class="checkbox-control" for="${escapeHtml(checkboxId)}">
              <input
                id="${escapeHtml(checkboxId)}"
                class="checkbox-control__input"
                type="checkbox"
                data-field="${fieldKey}"
                ${value ? "checked" : ""}
                ${((fieldKey === "removeCover" && addMetadataUiState?.disableRemoveCover) || (fieldKey === "removeAllMetadata" && addMetadataUiState?.disableRemoveAllMetadata)) ? "disabled" : ""}
              >
              <span class="checkbox-control__text">${escapeHtml(definition.checkboxLabel || definition.label)}</span>
            </label>
          </div>
        `;
      }

      if (definition.type === "toggle") {
        return `
          <div class="field field--toggle">
            <label class="field-label">${escapeHtml(definition.label)}</label>
            <button
              type="button"
              class="dot-toggle ${value ? "is-on" : ""}"
              data-toggle-field="${fieldKey}"
              aria-pressed="${value ? "true" : "false"}"
            >
              <span class="dot-toggle__lamp" aria-hidden="true"></span>
              <span class="dot-toggle__text">${escapeHtml(definition.label)}</span>
            </button>
          </div>
        `;
      }

      if (definition.format === "timecode") {
        return `
          <div class="field">
            <label class="field-label">${escapeHtml(definition.label)}</label>
            <input
              class="timecode-input"
              type="text"
              data-timecode-field="${fieldKey}"
              value="${escapeHtml(normalizeTimecodeValue(value))}"
              inputmode="numeric"
              maxlength="8"
              aria-label="${escapeHtml(definition.label)}"
              autocomplete="off"
              spellcheck="false"
            >
          </div>
        `;
      }

      if (definition.type === "rangeNumber") {
        const speedMarkup = renderSpeedField(operation, fieldKey, definition, value);
        if (speedMarkup) {
          return speedMarkup;
        }

        return `
          <div class="field field--range">
            <label class="field-label">${escapeHtml(definition.label)}</label>
            <div class="range-field">
              <input
                class="range-field__slider"
                type="range"
                data-range-field="${fieldKey}"
                value="${escapeHtml(value)}"
                min="${escapeHtml(definition.min)}"
                max="${escapeHtml(definition.max)}"
                step="${escapeHtml(definition.step || 0.1)}"
              >
              ${getRangeScaleMarkup(fieldKey, definition)}
              <input
                class="range-field__number"
                type="number"
                data-field="${fieldKey}"
                value="${escapeHtml(value)}"
                min="${escapeHtml(definition.min)}"
                max="${escapeHtml(definition.max)}"
                step="${escapeHtml(definition.step || 0.1)}"
                required
              >
            </div>
          </div>
        `;
      }

      return `
        <div class="field">
          <label class="field-label">${escapeHtml(definition.label)}</label>
          <input
            type="${fieldKey === "imageCustomWidth" || fieldKey === "imageCustomHeight" ? "text" : definition.type}"
            data-field="${fieldKey}"
            value="${escapeHtml(value)}"
            placeholder="${escapeHtml(placeholder)}"
            ${(fieldKey === "imageCustomWidth" || fieldKey === "imageCustomHeight" || fieldKey === "metadataReleaseDate") ? 'inputmode="numeric" pattern="[0-9]*" autocomplete="off" spellcheck="false"' : ""}
            ${definition.min != null ? `min="${escapeHtml(definition.min)}"` : ""}
            ${definition.max != null ? `max="${escapeHtml(definition.max)}"` : ""}
            ${definition.required ? "required" : ""}
            ${(shouldOpenMetadataBatchModalFromField(fieldKey) && !addMetadataUiState?.removeAllMetadata) ? 'readonly data-open-metadata-batch-field="true"' : ""}
            ${(addMetadataUiState?.disableMetadataFields && ["metadataArtist", "metadataTitle", "metadataReleaseDate", "metadataGenre"].includes(fieldKey)) ? "disabled" : ""}
          >
        </div>
      `;
    })
    .join("")) + getVideoToGifWarningMarkup(operation) + getExtractAudioWarningMarkup(operation) + getTrimVideoInfoMarkup(operation) + getImageCropStatusMarkup();

  if (operation.id === "grayscale_video") {
    updateColorStyleValueDisplays();
  } else if (operation.id === "grayscale_image") {
    updateBlackWhiteValueDisplays();
  } else if (operation.id === "sharpness_image") {
    updateSharpnessValueDisplays();
  } else if (operation.id === "convert_audio") {
    updateAudioConvertValueDisplays();
  } else if (operation.id === "audio_settings") {
    updateAudioSettingsValueDisplays();
  }
  if (operation.id === "video_speed" || operation.id === "audio_speed") {
    updateSpeedValueDisplays(operation);
  }

  els.paramsWrapper.querySelectorAll("input[data-field]").forEach((input) => {
    const eventName = input.type === "checkbox" ? "change" : "input";
    input.addEventListener(eventName, (event) => {
      const fieldKey = event.target.dataset.field;
      const previousValue = state.params[fieldKey];
      const releaseDateHadInvalidChars = fieldKey === "metadataReleaseDate" && /\D/.test(event.target.value);
      const normalizedValue = event.target.type === "checkbox"
        ? event.target.checked
        : isAudioSpeedField(operation, fieldKey)
        ? normalizeAudioSpeedChangePercentValue(event.target.value)
        : COLOR_STYLE_PERCENT_FIELDS.has(fieldKey)
        ? normalizeColorStyleUiValue(fieldKey, event.target.value)
        : COLOR_STYLE_NUMERIC_FIELDS.has(fieldKey)
        ? normalizeColorStyleNumericValue(fieldKey, event.target.value)
        : BLACK_WHITE_NUMERIC_FIELDS.has(fieldKey)
        ? normalizeBlackWhiteNumericValue(fieldKey, event.target.value)
        : SHARPNESS_NUMERIC_FIELDS.has(fieldKey)
        ? normalizeSharpnessNumericValue(fieldKey, event.target.value)
        : AUDIO_CONVERT_NUMERIC_BOUNDS[fieldKey]
        ? normalizeAudioConvertNumericValue(fieldKey, event.target.value)
        : (fieldKey === "imageCustomWidth" || fieldKey === "imageCustomHeight")
        ? sanitizeManualImageInput(event.target.value)
        : fieldKey === "metadataReleaseDate"
        ? sanitizeDigitsOnlyInput(event.target.value)
        : event.target.value;

      if (event.target.type !== "checkbox" && String(normalizedValue) !== event.target.value) {
        event.target.value = normalizedValue;
      }

      const nextValue = isAudioSpeedField(operation, fieldKey)
        ? normalizeAudioSpeedTechnicalValue(audioSpeedChangePercentToTechnical(normalizedValue))
        : COLOR_STYLE_PERCENT_FIELDS.has(fieldKey)
        ? mapColorStyleUiToTechnicalValue(fieldKey, normalizedValue)
        : normalizedValue;

      handleParamValueChange(operation, fieldKey, nextValue, previousValue);
      if (releaseDateHadInvalidChars) {
        showStatusNotice(t("runtime.validation.digitsOnlyReleaseDate"));
      }
      const linkedSlider = els.paramsWrapper.querySelector(`[data-range-field="${fieldKey}"]`);
      if (linkedSlider) {
        linkedSlider.value = isAudioSpeedField(operation, fieldKey)
          ? audioSpeedTechnicalToUi(nextValue)
          : normalizedValue;
        if (operation.id === "video_speed" || operation.id === "audio_speed") {
          linkedSlider.setAttribute("aria-valuetext", getSpeedValueText(operation, nextValue));
        }
      }
      if (operation.id === "video_speed" || operation.id === "audio_speed") {
        event.target.setAttribute("aria-label", getSpeedValueText(operation, nextValue));
      }
    });
  });

  els.paramsWrapper.querySelectorAll("[data-timecode-field]").forEach((input) => {
    const fieldKey = input.dataset.timecodeField;
    input.addEventListener("focus", () => {
      window.requestAnimationFrame(() => snapTimecodeCursor(input));
    });
    input.addEventListener("click", () => {
      window.requestAnimationFrame(() => snapTimecodeCursor(input));
    });
    input.addEventListener("keydown", (event) => {
      handleTimecodeKeydown(input, fieldKey, event);
    });
    input.addEventListener("input", () => {
      handleTimecodeInput(input, fieldKey);
    });
    input.addEventListener("paste", (event) => {
      handleTimecodePaste(input, fieldKey, event);
    });
    input.addEventListener("blur", () => {
      const normalizedValue = commitTimecodeFieldValue(fieldKey, input.value, { resetStatus: false });
      input.value = normalizedValue;
    });
  });

  els.paramsWrapper.querySelectorAll("[data-range-field]").forEach((input) => {
    input.addEventListener("input", (event) => {
      const fieldKey = event.target.dataset.rangeField;
      const previousValue = state.params[fieldKey];
      const normalizedValue = isAudioSpeedField(operation, fieldKey)
        ? normalizeAudioSpeedUiValue(event.target.value)
        : COLOR_STYLE_PERCENT_FIELDS.has(fieldKey)
        ? normalizeColorStyleUiValue(fieldKey, event.target.value)
        : COLOR_STYLE_NUMERIC_FIELDS.has(fieldKey)
        ? normalizeColorStyleNumericValue(fieldKey, event.target.value)
        : BLACK_WHITE_NUMERIC_FIELDS.has(fieldKey)
        ? normalizeBlackWhiteNumericValue(fieldKey, event.target.value)
        : SHARPNESS_NUMERIC_FIELDS.has(fieldKey)
        ? normalizeSharpnessNumericValue(fieldKey, event.target.value)
        : AUDIO_CONVERT_NUMERIC_BOUNDS[fieldKey]
        ? normalizeAudioConvertNumericValue(fieldKey, event.target.value)
        : event.target.value;
      const nextValue = isAudioSpeedField(operation, fieldKey)
        ? normalizeAudioSpeedTechnicalValue(audioSpeedUiToTechnical(normalizedValue))
        : COLOR_STYLE_PERCENT_FIELDS.has(fieldKey)
        ? mapColorStyleUiToTechnicalValue(fieldKey, normalizedValue)
        : normalizedValue;
      const linkedInput = els.paramsWrapper.querySelector(`[data-field="${fieldKey}"]`);
      if (linkedInput) {
        linkedInput.value = isAudioSpeedField(operation, fieldKey)
          ? normalizeAudioSpeedChangePercentValue(audioSpeedTechnicalToChangePercent(audioSpeedUiToTechnical(normalizedValue)))
          : normalizedValue;
        if (operation.id === "video_speed" || operation.id === "audio_speed") {
          linkedInput.setAttribute("aria-label", getSpeedValueText(operation, nextValue));
        }
      }
      if (operation.id === "video_speed" || operation.id === "audio_speed") {
        event.target.setAttribute("aria-valuetext", getSpeedValueText(operation, nextValue));
      }
      handleParamValueChange(operation, fieldKey, nextValue, previousValue);
    });
  });

  els.paramsWrapper.querySelectorAll("[data-select-trigger]").forEach((button) => {
    button.addEventListener("click", (event) => {
      event.stopPropagation();
      const select = button.closest(".custom-select");
      const isOpen = select.classList.contains("is-open");
      if (isOpen) {
        closeSelect(select, button);
      } else {
        openSelect(select, button);
      }
    });
  });

  els.paramsWrapper.querySelectorAll("[data-select-option]").forEach((button) => {
    button.addEventListener("click", (event) => {
      event.stopPropagation();
      const fieldKey = button.dataset.selectOption;
      const previousValue = state.params[fieldKey];
      closeCustomSelects();
      handleParamValueChange(operation, fieldKey, button.dataset.value, previousValue);
    });
  });

  els.paramsWrapper.querySelectorAll("[data-file-trigger]").forEach((button) => {
    button.addEventListener("click", async () => {
      if (button.disabled) {
        return;
      }
      try {
        const fieldKey = button.dataset.fileTrigger;
        if (shouldOpenMetadataBatchModalFromField(fieldKey)) {
          openMetadataCoverModal();
          return;
        }
        const selectedPath = await nativeApi.selectSupportFile({
          fieldLabel: button.dataset.fileLabel,
          accept: button.dataset.fileAccept || "",
          language: getLanguage(),
          mediaType: button.dataset.fileTrigger === "coverImage" ? "image" : null
        });
        if (!selectedPath) return;

        const fileName = selectedPath.split(/[\\/]/).pop();
        state.paramFiles[fieldKey] = {
          path: selectedPath,
          name: fileName
        };
        state.params[fieldKey] = fileName;
        resetStatusAfterUserChange();
        if (operation.id === "add_metadata") {
          reconcileAddMetadataState(fieldKey);
          applyAddMetadataUiStateInPlace();
          maybeShowAddMetadataCompatibilityNotice();
        } else {
          document.getElementById(`label-${fieldKey}`).textContent = fileName;
          button.classList.add("has-value");
        }
      } catch (error) {
        showStatusMessage(error && error.message ? error.message : t("runtime.files.pickSupportFailed"), 0);
      }
    });
  });

  els.paramsWrapper.querySelectorAll("[data-open-metadata-batch-field]").forEach((input) => {
    const openModal = () => {
      openMetadataCoverModal();
    };
    input.addEventListener("focus", openModal);
    input.addEventListener("click", openModal);
  });

  els.paramsWrapper.querySelectorAll("[data-toggle-field]").forEach((button) => {
    button.addEventListener("click", () => {
      const fieldKey = button.dataset.toggleField;
      const previousValue = Boolean(state.params[fieldKey]);
      handleParamValueChange(operation, fieldKey, !previousValue, previousValue);
    });
  });

  els.paramsWrapper.querySelector("[data-open-crop-modal]")?.addEventListener("click", () => {
    openNextMissingCropModal();
    if (!cropModalState) {
      const file = getCropRequiredFiles()[0];
      if (file) {
        delete state.imageCropDataByPath[file.path];
        openCropModal(file);
      }
    }
  });

  els.paramsWrapper.querySelectorAll("[data-audio-channel-mode]").forEach((button) => {
    button.addEventListener("click", () => {
      const fieldKey = "audioChannelMode";
      const previousValue = state.params[fieldKey];
      handleParamValueChange(operation, fieldKey, button.dataset.audioChannelMode, previousValue);
    });
  });
  els.paramsWrapper.querySelector("[data-open-crop-queue]")?.addEventListener("click", () => {
    openCropQueueModal();
  });
  setHidden(els.paramsContainer, false);
  if (helpModalOpen) {
    renderHelpModalContent();
  }
}

function renderAll() {
  renderCategories();
  renderParams();
  els.cpuLimitSelect.value = String(normalizeCpuLimitPercent(state.cpuLimitPercent));
  els.cpuLimitSelect.disabled = state.running;

  if (!state.inputFiles.length) {
    els.singleInputLabel.textContent = t("files.choosePlaceholder");
  } else if (state.inputFiles.length === 1) {
    els.singleInputLabel.textContent = state.inputFiles[0].name;
  } else {
    els.singleInputLabel.textContent = t("files.selectedCount", { count: state.inputFiles.length });
  }
  els.btnSingleInput.classList.toggle("has-value", state.inputFiles.length > 0);

  els.outputDirLabel.textContent = state.outputDir || t("output.choosePlaceholder");
  els.btnOutputDir.classList.toggle("has-value", Boolean(state.outputDir));
  applyStaticTranslations();
}

function applyStaticTranslations() {
  document.documentElement.lang = getLanguage();
  document.title = t("app.name");
  applyTranslations(document);
  refreshProgressStatusTranslation();
  if (!els.statusSuccess.classList.contains("is-hidden")) {
    els.statusSuccess.textContent = t("runtime.status.successBadge");
  }
  if (addMetadataCompatibilityNoticeVisible && !pendingNoticeState && !state.running) {
    maybeShowAddMetadataCompatibilityNotice();
  }
  if (cropQueueOpen) {
    renderCropQueueModal();
  }
  refreshCropModalText();
  if (metadataCoverModalOpen) {
    renderMetadataCoverModal();
  }
}

function syncLanguageSelect() {
  if (els.languageSelect) {
    els.languageSelect.value = getLanguage();
  }
}

function syncVideoCodecSelection() {
  const allowedCodecs = getSupportedVideoCodecOptions(state.params.videoFormat || FIELD_DEFS.videoFormat.default)
    .map((option) => option.value);
  if (!allowedCodecs.includes(state.params.videoCodec)) {
    state.params.videoCodec = allowedCodecs[0] || FIELD_DEFS.videoCodec.default;
  }
}

function formatDetectedVideoBitrateValue(kbps) {
  const numericKbps = Math.round(Number(kbps));
  if (!Number.isFinite(numericKbps) || numericKbps <= 0) {
    return null;
  }

  const mbps = numericKbps / 1000;
  const rounded = mbps >= 10
    ? Math.round(mbps)
    : Math.round(mbps * 10) / 10;

  return `${String(rounded).replace(/\.0$/, "")}M`;
}

function formatVideoBitrateLabel(value) {
  if (value === "source") {
    return t("options.videoBitrate.source");
  }

  const match = String(value || "").match(/^(\d+(?:\.\d+)?)M$/i);
  if (!match) {
    return value;
  }

  return `${match[1]} Mb/s`;
}

function getDetectedVideoBitrateValues() {
  return state.inputFiles
    .map((file) => formatDetectedVideoBitrateValue(state.videoProbeInfoByPath[file.path]?.videoBitrateKbps))
    .filter(Boolean);
}

function getVideoBitrateOptions(baseOptions) {
  const detectedValues = getDetectedVideoBitrateValues();
  const uniqueDetectedValues = [...new Set(detectedValues)];
  const shouldUseSourceOption = state.inputFiles.length > 1 && uniqueDetectedValues.length > 1;
  const options = shouldUseSourceOption
    ? [{ value: "source", label: t("options.videoBitrate.source") }]
    : [];
  const seenValues = new Set(options.map((option) => option.value));

  for (const value of uniqueDetectedValues) {
    if (!seenValues.has(value)) {
      options.push({ value, label: formatVideoBitrateLabel(value) });
      seenValues.add(value);
    }
  }

  for (const option of baseOptions) {
    if (!seenValues.has(option.value)) {
      options.push(option);
      seenValues.add(option.value);
    }
  }

  return options;
}

function getVideoToGifWarningMarkup(operation) {
  if (operation.id !== "video_to_gif") {
    return "";
  }

  const fps = Number(state.params.gifFpsPreset || 12);
  const resolution = state.params.gifResolutionPreset || "480p";
  const isWebp = Boolean(state.params.gifExportWebp);
  let level = 0;
  let message = "";

  if (isWebp) {
    level = 1;
    message = t("runtime.warnings.gifWebp");
  } else if (
    resolution === "original" ||
    ([50, 60].includes(fps) && ["720p", "1080p", "original"].includes(resolution))
  ) {
    level = 3;
    message = t("runtime.warnings.gifVeryHeavy");
  } else if (
    [50, 60].includes(fps) ||
    resolution === "1080p" ||
    (fps === 30 && resolution === "720p")
  ) {
    level = 2;
    message = t("runtime.warnings.gifHeavy");
  } else if ([24, 25, 30].includes(fps) || resolution === "720p") {
    level = 1;
    message = t("runtime.warnings.gifMedium");
  }

  return `
    <div class="gif-warning gif-warning--level-${level} ${message ? "" : "is-empty"}" aria-live="polite">
      ${escapeHtml(message)}
    </div>
  `;
}

function parseKbpsValue(value) {
  const match = String(value || "").match(/^(\d+)k$/i);
  return match ? Number(match[1]) : null;
}

function getDetectedExtractAudioBitratesKbps() {
  return state.inputFiles
    .flatMap((file) => state.extractAudioProbeInfoByPath[file.path]?.audioStreams || [])
    .map((stream) => Math.round(Number(stream.bitRate) / 1000))
    .filter((value) => Number.isFinite(value) && value > 0);
}

function getExtractAudioBitrateOptionsForUi(format) {
  const baseOptions = getExtractAudioBitrateOptions(format);
  if (!baseOptions.length) {
    return [];
  }

  const sourceBitrates = getDetectedExtractAudioBitratesKbps();
  const uniqueSourceBitrates = [...new Set(sourceBitrates)];
  const options = [];
  const seenValues = new Set();

  if (state.inputFiles.length > 1 && uniqueSourceBitrates.length > 1) {
    options.push({ value: "source", label: t("options.extractAudioBitrate.source") });
    seenValues.add("source");
  } else if (uniqueSourceBitrates.length === 1) {
    const sourceValue = `${uniqueSourceBitrates[0]}k`;
    if (!baseOptions.some((option) => option.value === sourceValue)) {
      options.push({ value: sourceValue, label: `${uniqueSourceBitrates[0]} kb/s` });
      seenValues.add(sourceValue);
    }
  } else if (state.inputFiles.length > 0) {
    options.push({ value: "source", label: t("options.extractAudioBitrate.source") });
    seenValues.add("source");
  }

  for (const option of baseOptions) {
    if (!seenValues.has(option.value)) {
      options.push(option);
      seenValues.add(option.value);
    }
  }

  return options;
}

function pickExtractAudioBitrateForSource(format) {
  const options = getExtractAudioBitrateOptions(format);
  if (!options.length) {
    return "";
  }

  const parsedOptions = options
    .map((option) => ({
      value: option.value,
      kbps: parseKbpsValue(option.value)
    }))
    .filter((option) => Number.isFinite(option.kbps));
  const minimumOption = parsedOptions[0];
  const sourceBitrates = getDetectedExtractAudioBitratesKbps();

  if (!sourceBitrates.length) {
    return state.inputFiles.length > 0 ? "source" : minimumOption.value;
  }

  const uniqueSourceBitrates = [...new Set(sourceBitrates)];
  if (state.inputFiles.length > 1 && uniqueSourceBitrates.length > 1) {
    return "source";
  }

  if (uniqueSourceBitrates.length === 1) {
    return `${uniqueSourceBitrates[0]}k`;
  }

  const choiceCounts = new Map();
  for (const sourceKbps of sourceBitrates) {
    const notHigherOptions = parsedOptions.filter((option) => option.kbps <= sourceKbps);
    const pickedOption = notHigherOptions.length ? notHigherOptions[notHigherOptions.length - 1] : minimumOption;
    choiceCounts.set(pickedOption.value, (choiceCounts.get(pickedOption.value) || 0) + 1);
  }

  return parsedOptions.reduce((best, option) => {
    const optionCount = choiceCounts.get(option.value) || 0;
    const bestCount = choiceCounts.get(best.value) || 0;
    if (optionCount > bestCount) {
      return option;
    }
    if (optionCount === bestCount && option.kbps > best.kbps) {
      return option;
    }
    return best;
  }, minimumOption).value;
}

function getExtractAudioWarningMarkup(operation) {
  if (operation.id !== "extract_audio") {
    return "";
  }
  if (state.params.extractAudioAction === "remove") {
    return "";
  }

  let message = "";
  if (
    state.params.extractAudioFormat !== "original" &&
    state.params.extractAudioBitrate !== "source" &&
    !state.autoExtractAudioBitrate
  ) {
    const selectedKbps = parseKbpsValue(state.params.extractAudioBitrate);
    const hasUpscale = selectedKbps && state.inputFiles.some((file) => {
      const streams = state.extractAudioProbeInfoByPath[file.path]?.audioStreams || [];
      return streams.some((stream) => {
        const originalKbps = Math.round(Number(stream.bitRate) / 1000);
        return Number.isFinite(originalKbps) && originalKbps > 0 && selectedKbps > originalKbps;
      });
    });
    if (hasUpscale) {
      message = t("runtime.warnings.extractAudioUpscale");
    }
  }

  return `
    <div class="gif-warning gif-warning--level-1 ${message ? "" : "is-empty"}" aria-live="polite">
      ${escapeHtml(message)}
    </div>
  `;
}

function getTrimVideoInfoMarkup(operation) {
  if (operation.id !== "trim_video") {
    return "";
  }

  const entries = state.inputFiles.map((file) => ({
    name: file.name,
    durationSeconds: state.videoProbeInfoByPath[file.path]?.durationSeconds
  }));

  if (!entries.length) {
    return "";
  }

  const hasMultipleFiles = entries.length > 1;
  const lines = entries.map((entry) => {
    if (!Number.isFinite(Number(entry.durationSeconds)) || Number(entry.durationSeconds) <= 0) {
      return t("runtime.info.trimVideoDurationReadFailed", { fileName: entry.name });
    }

    const timecode = formatSecondsToTimecode(entry.durationSeconds);
    return hasMultipleFiles
      ? `${entry.name}: ${timecode}`
      : t("runtime.info.trimVideoSingleDuration", { duration: timecode });
  });

  return `
    <div class="trim-video-info" aria-live="polite">
      ${hasMultipleFiles ? escapeHtml(t("runtime.info.trimVideoDurationsTitle")) : ""}
      ${escapeHtml(lines.join("\n"))}
    </div>
  `;
}

function renderAudioConvertSection(operation) {
  const audioFormatDefinition = getFieldDefinition(operation, "audioFormat");
  const normalizeDefinition = getFieldDefinition(operation, "normalizeLoudness");
  const volumeBoostDefinition = getFieldDefinition(operation, "volumeBoostPercent");
  const outputSampleRateDefinition = getFieldDefinition(operation, "outputSampleRate");
  const bitrateDefinition = getFieldDefinition(operation, "bitrate");
  const formatValue = state.params.audioFormat || audioFormatDefinition.default;
  const sampleRateOptions = getAllowedOutputSampleRateOptions(formatValue);
  const normalizeValue = Boolean(state.params.normalizeLoudness);
  const volumeBoostValue = String(Math.min(200, Math.max(0, Math.round(Number(state.params.volumeBoostPercent) || 0))));
  const sampleRateValue = sampleRateOptions.some((option) => option.value === state.params.outputSampleRate)
    ? state.params.outputSampleRate
    : getSafeOutputSampleRate(formatValue, state.params.outputSampleRate || outputSampleRateDefinition.default);
  const bitrateValue = state.params.bitrate || bitrateDefinition.default;
  const showBitrate = getAudioFormatConfig(formatValue).supportsBitrate;

  const renderSelectField = (fieldKey, definition, value, optionsOverride = null) => {
    const optionsList = localizeOptions(fieldKey, optionsOverride || definition.options || []);
    const options = optionsList
      .map((option) => `
        <button
          type="button"
          class="custom-select__option ${value === option.value ? "is-selected" : ""}"
          data-select-option="${fieldKey}"
          data-value="${escapeHtml(option.value)}"
        >
          ${escapeHtml(option.label)}
        </button>
      `)
      .join("");
    const selectedLabel = optionsList.find((option) => option.value === value)?.label || t("common.selectPlaceholder");

    return `
      <div class="field">
        <div class="field-label-row">
          <label class="field-label">${escapeHtml(definition.label)}</label>
        </div>
        <div class="custom-select" data-select="${fieldKey}">
          <button
            type="button"
            class="custom-select__trigger"
            data-select-trigger="${fieldKey}"
            aria-haspopup="listbox"
            aria-expanded="false"
          >
            <span class="custom-select__value">${escapeHtml(selectedLabel)}</span>
            <span class="custom-select__chevron" aria-hidden="true"></span>
          </button>
          <div class="custom-select__menu" role="listbox">
            ${options}
          </div>
        </div>
      </div>
    `;
  };

  return `
    <div class="audio-convert-panel">
      <div class="audio-convert-options-grid">
        ${renderSelectField("audioFormat", audioFormatDefinition, formatValue)}
        ${renderSelectField("outputSampleRate", outputSampleRateDefinition, sampleRateValue, sampleRateOptions)}
        ${showBitrate ? renderSelectField("bitrate", bitrateDefinition, bitrateValue) : ""}
      </div>

      <div class="audio-level-controls">
        <div class="field field--checkbox">
          <label class="field-label" for="field-normalizeLoudness">${escapeHtml(normalizeDefinition.label)}</label>
          <label class="checkbox-control" for="field-normalizeLoudness">
            <input
              id="field-normalizeLoudness"
              class="checkbox-control__input"
              type="checkbox"
              data-field="normalizeLoudness"
              ${normalizeValue ? "checked" : ""}
            >
            <span class="checkbox-control__text">${escapeHtml(normalizeDefinition.checkboxLabel || normalizeDefinition.label)}</span>
          </label>
        </div>
        <div class="field field--range field--range-with-meta">
          <div class="field-label-row">
            <label class="field-label">${escapeHtml(volumeBoostDefinition.label)}</label>
            <span class="field-meta" data-audio-boost-value-for="volumeBoostPercent">${escapeHtml(`${volumeBoostValue}%`)}</span>
          </div>
          <div class="range-field">
            <input
              class="range-field__slider"
              type="range"
              data-range-field="volumeBoostPercent"
              value="${escapeHtml(volumeBoostValue)}"
              min="${escapeHtml(volumeBoostDefinition.min)}"
              max="${escapeHtml(volumeBoostDefinition.max)}"
              step="${escapeHtml(volumeBoostDefinition.step || 1)}"
            >
            ${getRangeScaleMarkup("volumeBoostPercent", volumeBoostDefinition)}
            <input
              class="range-field__number"
              type="number"
              data-field="volumeBoostPercent"
              value="${escapeHtml(volumeBoostValue)}"
              min="${escapeHtml(volumeBoostDefinition.min)}"
              max="${escapeHtml(volumeBoostDefinition.max)}"
              step="${escapeHtml(volumeBoostDefinition.step || 1)}"
              required
            >
          </div>
        </div>
      </div>

    </div>
  `;
}

function renderAudioSettingsSection(operation) {
  const channelDefinition = getFieldDefinition(operation, "audioChannelMode");
  const reverseDefinition = getFieldDefinition(operation, "reverseAudioEnabled");
  const fadeInDefinition = getFieldDefinition(operation, "fadeInDuration");
  const fadeOutDefinition = getFieldDefinition(operation, "fadeOutDuration");
  const channelValue = state.params.audioChannelMode || channelDefinition.default || "keep";
  const reverseValue = Boolean(state.params.reverseAudioEnabled);
  const fadeInValue = String(Number(state.params.fadeInDuration) || 0);
  const fadeOutValue = String(Number(state.params.fadeOutDuration) || 0);
  const channelButtons = (channelDefinition.options || []).map((option) => `
    <button
      type="button"
      class="segmented-control__option ${channelValue === option.value ? "is-selected" : ""}"
      data-audio-channel-mode="${escapeHtml(option.value)}"
      aria-pressed="${channelValue === option.value ? "true" : "false"}"
    >
      ${escapeHtml(option.label)}
    </button>
  `).join("");

  const renderDurationField = (fieldKey, definition, value) => `
    <div class="field field--range field--range-with-meta">
      <div class="field-label-row">
        <label class="field-label">${escapeHtml(definition.label)}</label>
        <span class="field-meta" data-audio-settings-duration-for="${fieldKey}">${escapeHtml(`${value} s`)}</span>
      </div>
      <div class="range-field">
        <input
          class="range-field__slider"
          type="range"
          data-range-field="${fieldKey}"
          value="${escapeHtml(value)}"
          min="${escapeHtml(definition.min)}"
          max="${escapeHtml(definition.max)}"
          step="${escapeHtml(definition.step || 0.1)}"
        >
        ${getRangeScaleMarkup(fieldKey, definition)}
        <input
          class="range-field__number"
          type="number"
          data-field="${fieldKey}"
          value="${escapeHtml(value)}"
          min="${escapeHtml(definition.min)}"
          max="${escapeHtml(definition.max)}"
          step="${escapeHtml(definition.step || 0.1)}"
          required
        >
      </div>
    </div>
  `;

  return `
    <div class="audio-convert-panel audio-settings-panel">
      <div class="field">
        <div class="field-label-row">
          <label class="field-label">${escapeHtml(channelDefinition.label)}</label>
        </div>
        <div class="segmented-control" role="group" aria-label="${escapeHtml(channelDefinition.label)}">
          ${channelButtons}
        </div>
      </div>

      <div class="field field--checkbox audio-settings-toggle-field">
        <label class="checkbox-control audio-settings-toggle" for="field-reverseAudioEnabled">
          <input
            id="field-reverseAudioEnabled"
            class="checkbox-control__input"
            type="checkbox"
            data-field="reverseAudioEnabled"
            ${reverseValue ? "checked" : ""}
          >
          <span class="checkbox-control__text">${escapeHtml(reverseDefinition.checkboxLabel || reverseDefinition.label)}</span>
        </label>
      </div>

      <div class="audio-level-controls">
        ${renderDurationField("fadeInDuration", fadeInDefinition, fadeInValue)}
        ${renderDurationField("fadeOutDuration", fadeOutDefinition, fadeOutValue)}
      </div>
    </div>
  `;
}

function renderSpeedField(operation, fieldKey, definition, value) {
  const isAudioSpeed = operation?.id === "audio_speed" && fieldKey === "speed";
  const isVideoSpeed = operation?.id === "video_speed" && fieldKey === "speed";
  if (!isAudioSpeed && !isVideoSpeed) {
    return null;
  }

  const speedLabel = getSpeedValueText(operation, value);
  const sliderValue = isAudioSpeed
    ? audioSpeedTechnicalToUi(normalizeAudioSpeedTechnicalValue(value || definition.default))
    : value;
  const numberValue = isAudioSpeed
    ? normalizeAudioSpeedChangePercentValue(audioSpeedTechnicalToChangePercent(normalizeAudioSpeedTechnicalValue(value || definition.default)))
    : value;
  const sliderMin = isAudioSpeed ? AUDIO_SPEED_UI_BOUNDS.min : definition.min;
  const sliderMax = isAudioSpeed ? AUDIO_SPEED_UI_BOUNDS.max : definition.max;
  const sliderStep = isAudioSpeed ? AUDIO_SPEED_UI_BOUNDS.step : (definition.step || 0.1);
  const numberMin = isAudioSpeed ? AUDIO_SPEED_CHANGE_BOUNDS.min : definition.min;
  const numberMax = isAudioSpeed ? AUDIO_SPEED_CHANGE_BOUNDS.max : definition.max;
  const numberStep = isAudioSpeed ? AUDIO_SPEED_CHANGE_BOUNDS.step : (definition.step || 0.1);

  return `
    <div class="field field--range field--range-with-meta">
      <div class="field-label-row">
        <label class="field-label">${escapeHtml(definition.label)}</label>
        <span class="field-meta" data-speed-value-for="speed">${escapeHtml(speedLabel)}</span>
      </div>
      <div class="range-field">
        <input
          class="range-field__slider"
          type="range"
          data-range-field="${fieldKey}"
          value="${escapeHtml(sliderValue)}"
          min="${escapeHtml(sliderMin)}"
          max="${escapeHtml(sliderMax)}"
          step="${escapeHtml(sliderStep)}"
          aria-valuetext="${escapeHtml(speedLabel)}"
        >
        ${getRangeScaleMarkup(fieldKey, definition)}
        <input
          class="range-field__number"
          type="number"
          data-field="${fieldKey}"
          value="${escapeHtml(numberValue)}"
          min="${escapeHtml(numberMin)}"
          max="${escapeHtml(numberMax)}"
          step="${escapeHtml(numberStep)}"
          aria-label="${escapeHtml(speedLabel)}"
          required
        >
      </div>
    </div>
  `;
}

function normalizeAudioConvertNumericValue(fieldKey, rawValue) {
  const bounds = AUDIO_CONVERT_NUMERIC_BOUNDS[fieldKey];
  if (!bounds) {
    return String(rawValue ?? "");
  }

  const parsed = Number(rawValue);
  const numericValue = Number.isFinite(parsed) ? parsed : bounds.min;
  return Math.min(bounds.max, Math.max(bounds.min, Math.round(numericValue)));
}

function updateAudioConvertValueDisplays() {
  const value = normalizeAudioConvertNumericValue("volumeBoostPercent", state.params.volumeBoostPercent);
  els.paramsWrapper.querySelectorAll('[data-audio-boost-value-for="volumeBoostPercent"]').forEach((node) => {
    node.textContent = `${value}%`;
  });
}

function updateAudioSettingsValueDisplays() {
  AUDIO_SETTINGS_DURATION_FIELDS.forEach((fieldKey) => {
    const numericValue = Number(state.params[fieldKey]);
    const safeValue = Number.isFinite(numericValue) ? numericValue : 0;
    const label = `${Number(safeValue.toFixed(1))} s`.replace(".0 s", " s");
    els.paramsWrapper.querySelectorAll(`[data-audio-settings-duration-for="${fieldKey}"]`).forEach((node) => {
      node.textContent = label;
    });
  });
}

function sanitizeDigitsOnlyInput(value) {
  return String(value || "").replace(/\D+/g, "");
}

function shouldOpenMetadataBatchModalFromField(fieldKey) {
  return state.mediaType === "audio"
    && state.operationId === "add_metadata"
    && state.inputFiles.length > 1
    && ["coverImage", "metadataArtist", "metadataTitle", "metadataReleaseDate", "metadataGenre"].includes(fieldKey);
}

function getMetadataPerFileOptions() {
  return normalizeMetadataPerFileOptions(state.params.metadataPerFileOptions);
}

function setMetadataPerFileOptions(nextValue) {
  state.params.metadataPerFileOptions = normalizeMetadataPerFileOptions(nextValue);
}

function resetMetadataPerFileCovers() {
  setMetadataPerFileOptions({});
  state.metadataCoverDraft = {};
  state.metadataModalFieldErrors = {};
  state.metadataBatchConfirmed = false;
  state.metadataSingleNameConfirmed = false;
}

function hasMetadataPerFileCoverOverrides() {
  return Object.values(getMetadataPerFileOptions()).some((entry) =>
    entry.coverMode === "remove" || (entry.coverMode === "replace" && entry.coverPath)
  );
}

function getPerFileMetadataCoverEntry(filePath, source = null) {
  const covers = normalizeMetadataPerFileOptions(source || state.params.metadataPerFileOptions);
  const entry = covers[filePath] || {};
  return {
    coverMode: entry.coverMode || "inherit",
    coverPath: entry.coverPath || ""
  };
}

function getPerFileMetadataCoverSummary(filePath, source = null) {
  const entry = getPerFileMetadataCoverEntry(filePath, source);
  if (entry.coverMode === "replace" && entry.coverPath) {
    return entry.coverPath.split(/[\\/]/).pop() || t("runtime.metadata.coverSelectedFallback");
  }
  if (entry.coverMode === "remove") {
    return t("runtime.metadata.coverRemove");
  }
  return t("runtime.metadata.keepExisting");
}

function clearMetadataModalError() {
  if (!els.metadataCoverModalError) {
    return;
  }
  els.metadataCoverModalError.textContent = "";
  setHidden(els.metadataCoverModalError, true);
}

function showMetadataModalError(message) {
  if (!els.metadataCoverModalError) {
    showValidationError(message);
    return;
  }
  els.metadataCoverModalError.textContent = t("runtime.metadata.modalError", { message });
  setHidden(els.metadataCoverModalError, false);
}

function getMetadataModalFieldErrorKey(filePath, fieldKey) {
  return `${filePath}::${fieldKey}`;
}

function getMetadataModalFieldError(filePath, fieldKey) {
  return state.metadataModalFieldErrors[getMetadataModalFieldErrorKey(filePath, fieldKey)] || "";
}

function setMetadataModalFieldError(filePath, fieldKey, message) {
  const errorKey = getMetadataModalFieldErrorKey(filePath, fieldKey);
  if (message) {
    state.metadataModalFieldErrors = {
      ...state.metadataModalFieldErrors,
      [errorKey]: message
    };
    return;
  }
  if (!(errorKey in state.metadataModalFieldErrors)) {
    return;
  }
  const nextErrors = { ...state.metadataModalFieldErrors };
  delete nextErrors[errorKey];
  state.metadataModalFieldErrors = nextErrors;
}

function clearMetadataModalFieldErrors() {
  state.metadataModalFieldErrors = {};
}

function openMetadataCoverModal() {
  if (state.mediaType !== "audio" || state.operationId !== "add_metadata" || state.inputFiles.length <= 1) {
    return;
  }
  metadataCoverModalOpen = true;
  state.metadataCoverDraft = buildMetadataBatchDraft();
  clearMetadataModalFieldErrors();
  clearMetadataModalError();
  renderMetadataCoverModal();
  setHidden(els.metadataCoverModal, false);
}

function closeMetadataCoverModal(save = false, continueAfterSave = false) {
  if (!metadataCoverModalOpen && els.metadataCoverModal.classList.contains("is-hidden")) {
    return;
  }
  if (save) {
    const validationMessage = validateMetadataBatchDraft(state.metadataCoverDraft);
    if (validationMessage) {
      showMetadataModalError(validationMessage);
      return;
    }
    resetStatusAfterUserChange();
    setMetadataPerFileOptions(state.metadataCoverDraft);
    state.outputNameOverrides = {
      ...state.outputNameOverrides,
      ...Object.fromEntries(
        Object.entries(state.metadataCoverDraft)
          .filter(([, entry]) => entry.outputBaseName)
          .map(([filePath, entry]) => [filePath, entry.outputBaseName])
      )
    };
    if (state.inputFiles.length > 1 && !(state.params.removeAllMetadata === true || state.params.removeAllMetadata === "true")) {
      state.params.metadataArtist = "";
      state.params.metadataTitle = "";
      state.params.metadataReleaseDate = "";
      state.params.metadataGenre = "";
      clearSelectedMetadataCover();
      state.params.removeCover = false;
    }
    state.metadataBatchConfirmed = true;
    state.metadataSingleNameConfirmed = true;
    maybeShowAddMetadataCompatibilityNotice();
    renderParams();
  }
  metadataCoverModalOpen = false;
  state.metadataCoverDraft = {};
  clearMetadataModalFieldErrors();
  clearMetadataModalError();
  setHidden(els.metadataCoverModal, true);
  if (save && continueAfterSave) {
    void runTranscode();
  }
}

function getBaseNameFromFileName(fileName) {
  return String(fileName || "").replace(/\.[^.]+$/, "");
}

function buildMetadataBatchDraft() {
  const removeAllMetadata = state.params.removeAllMetadata === true || state.params.removeAllMetadata === "true";
  const removeCover = state.params.removeCover === true || state.params.removeCover === "true";
  const existing = getMetadataPerFileOptions();
  return Object.fromEntries(state.inputFiles.map((file) => {
    const previous = existing[file.path] || {};
    return [file.path, {
      outputBaseName: previous.outputBaseName || state.outputNameOverrides[file.path] || getBaseNameFromFileName(file.name),
      metadataArtist: previous.metadataArtist || "",
      metadataTitle: previous.metadataTitle || "",
      metadataReleaseDate: previous.metadataReleaseDate || "",
      metadataGenre: previous.metadataGenre || "",
      coverMode: removeAllMetadata
        ? "remove"
        : previous.coverMode || (removeCover ? "remove" : "inherit"),
      coverPath: previous.coverPath || ""
    }];
  }));
}

function validateOutputBaseName(value) {
  const trimmed = String(value || "").trim();
  if (!trimmed) {
    return t("runtime.outputName.empty");
  }
  if (/[<>:"/\\|?*]/.test(trimmed)) {
    return t("runtime.outputName.invalidCharacters");
  }
  return null;
}

function validateMetadataBatchDraft(draft) {
  const seenNames = new Set();
  for (const file of state.inputFiles) {
    const entry = draft[file.path] || {};
    const nameValidation = validateOutputBaseName(entry.outputBaseName);
    if (nameValidation) {
      return t("runtime.metadata.fileError", { fileName: file.name, message: nameValidation });
    }
    if (String(entry.metadataReleaseDate || "").trim() && !/^\d+$/.test(String(entry.metadataReleaseDate).trim())) {
      return t("runtime.metadata.releaseDateDigitsOnlyForFile", { fileName: file.name });
    }
    if (entry.coverMode === "replace" && !entry.coverPath) {
      return t("runtime.metadata.coverRequiredForFile", { fileName: file.name });
    }
    const extension = buildOutputFileName(file.path, getOperation(state.mediaType, state.operationId), entry.outputBaseName, normalizeParams(state.params)).split(".").pop()?.toLowerCase() || "";
    const outputKey = `${entry.outputBaseName.trim().toLowerCase()}.${extension}`;
    if (seenNames.has(outputKey)) {
      return t("runtime.metadata.duplicateOutputName");
    }
    seenNames.add(outputKey);
  }
  return null;
}

function confirmSingleMetadataOutputName() {
  const file = state.inputFiles[0];
  if (!file || state.metadataSingleNameConfirmed) {
    return false;
  }

  const initialValue = state.outputNameOverrides[file.path] || getBaseNameFromFileName(file.name);
  showRenameInputNotice(
    t("runtime.metadata.singleOutputNameQuestion"),
    initialValue,
    async () => {
      const rawValue = String(els.statusNoticeInput.value || "").trim();
      const nameValidation = validateOutputBaseName(rawValue);
      if (nameValidation) {
        showRenameInputNotice(nameValidation, rawValue || initialValue, pendingNoticeState.onConfirm);
        return;
      }
      const inputBaseName = getBaseNameFromFileName(file.name);
      if (rawValue && rawValue !== inputBaseName) {
        state.outputNameOverrides[file.path] = rawValue;
      } else {
        delete state.outputNameOverrides[file.path];
      }
      state.metadataSingleNameConfirmed = true;
      clearStatusNotice();
      await runTranscode();
    }
  );
  setNoticeButtonText(els.statusNoticeCancel, "runtime.notice.keepName");
  setNoticeButtonText(els.statusNoticeConfirm, "runtime.notice.saveNameAndContinue");
  pendingNoticeState.onCancel = async () => {
    state.metadataSingleNameConfirmed = true;
    clearStatusNotice();
    await runTranscode();
  };
  return true;
}

function renderMetadataCoverModal() {
  if (!metadataCoverModalOpen) {
    return;
  }

  const removeAllMetadata = state.params.removeAllMetadata === true || state.params.removeAllMetadata === "true";
  els.metadataCoverModalSummary.textContent = t("runtime.metadata.modalSummary");

  els.metadataCoverList.innerHTML = state.inputFiles.map((file) => {
    const entry = state.metadataCoverDraft[file.path] || {};
    const currentSummary = getPerFileMetadataCoverSummary(file.path, state.metadataCoverDraft);
    const releaseDateError = getMetadataModalFieldError(file.path, "metadataReleaseDate");
    return `
      <div class="metadata-cover-item">
        <div class="metadata-cover-item__main">
          <div class="metadata-cover-item__name">${escapeHtml(file.name)}</div>
          <div class="metadata-cover-item__meta">${escapeHtml(t("runtime.metadata.coverMeta", { summary: currentSummary }))}</div>
          <div class="metadata-cover-fields">
            <label class="metadata-cover-field">
              <span>${escapeHtml(t("runtime.metadata.outputName"))}</span>
              <input class="metadata-cover-input" type="text" data-metadata-file="${escapeHtml(file.path)}" data-metadata-field="outputBaseName" value="${escapeHtml(entry.outputBaseName || getBaseNameFromFileName(file.name))}" placeholder="${escapeHtml(getBaseNameFromFileName(file.name))}">
            </label>
            <label class="metadata-cover-field">
              <span>${escapeHtml(t("runtime.metadata.artist"))}</span>
              <input class="metadata-cover-input" type="text" data-metadata-file="${escapeHtml(file.path)}" data-metadata-field="metadataArtist" value="${escapeHtml(entry.metadataArtist || "")}" placeholder="${escapeHtml(t("runtime.metadata.noChangePlaceholder"))}" ${removeAllMetadata ? "disabled" : ""}>
            </label>
            <label class="metadata-cover-field">
              <span>${escapeHtml(t("runtime.metadata.title"))}</span>
              <input class="metadata-cover-input" type="text" data-metadata-file="${escapeHtml(file.path)}" data-metadata-field="metadataTitle" value="${escapeHtml(entry.metadataTitle || "")}" placeholder="${escapeHtml(t("runtime.metadata.noChangePlaceholder"))}" ${removeAllMetadata ? "disabled" : ""}>
            </label>
            <label class="metadata-cover-field">
              <span>${escapeHtml(t("runtime.metadata.releaseDate"))}</span>
              <input class="metadata-cover-input" type="text" data-metadata-file="${escapeHtml(file.path)}" data-metadata-field="metadataReleaseDate" value="${escapeHtml(entry.metadataReleaseDate || "")}" placeholder="${escapeHtml(t("runtime.metadata.noChangePlaceholder"))}" inputmode="numeric" pattern="[0-9]*" ${removeAllMetadata ? "disabled" : ""}>
              <span class="metadata-cover-field__error" aria-live="polite">${escapeHtml(releaseDateError)}</span>
            </label>
            <label class="metadata-cover-field">
              <span>${escapeHtml(t("runtime.metadata.genre"))}</span>
              <input class="metadata-cover-input" type="text" data-metadata-file="${escapeHtml(file.path)}" data-metadata-field="metadataGenre" value="${escapeHtml(entry.metadataGenre || "")}" placeholder="${escapeHtml(t("runtime.metadata.noChangePlaceholder"))}" ${removeAllMetadata ? "disabled" : ""}>
            </label>
          </div>
        </div>
        <div class="metadata-cover-item__actions">
          <button type="button" class="notice-button notice-button--secondary" data-metadata-cover-select="${escapeHtml(file.path)}" ${removeAllMetadata ? "disabled" : ""}>${escapeHtml(t("runtime.metadata.chooseCover"))}</button>
          <button type="button" class="notice-button notice-button--secondary" data-metadata-cover-remove="${escapeHtml(file.path)}" ${removeAllMetadata ? "disabled" : ""}>${escapeHtml(t("runtime.metadata.coverRemove"))}</button>
          <button type="button" class="notice-button notice-button--secondary" data-metadata-cover-inherit="${escapeHtml(file.path)}" ${removeAllMetadata ? "disabled" : ""}>${escapeHtml(t("runtime.metadata.clearSetting"))}</button>
        </div>
      </div>
    `;
  }).join("");
}

function applyAddMetadataUiStateInPlace() {
  if (state.mediaType !== "audio" || state.operationId !== "add_metadata") {
    return;
  }

  const uiState = getAddMetadataUiState();
  const coverButton = els.paramsWrapper.querySelector('[data-file-trigger="coverImage"]');
  const coverLabel = els.paramsWrapper.querySelector("#label-coverImage");
  const removeCoverInput = els.paramsWrapper.querySelector('[data-field="removeCover"]');
  const removeAllInput = els.paramsWrapper.querySelector('[data-field="removeAllMetadata"]');
  const metadataFieldKeys = ["metadataArtist", "metadataTitle", "metadataReleaseDate", "metadataGenre"];

  if (coverButton) {
    coverButton.disabled = uiState.disableCoverPicker;
    coverButton.classList.toggle("has-value", Boolean(state.params.coverImage));
  }
  if (coverLabel) {
    const definition = getFieldDefinition(getOperation(state.mediaType, state.operationId), "coverImage");
    coverLabel.textContent = state.params.coverImage || definition?.placeholder || t("runtime.files.chooseFile");
  }
  if (removeCoverInput) {
    removeCoverInput.checked = Boolean(state.params.removeCover);
    removeCoverInput.disabled = uiState.disableRemoveCover;
  }
  if (removeAllInput) {
    removeAllInput.checked = Boolean(state.params.removeAllMetadata);
    removeAllInput.disabled = uiState.disableRemoveAllMetadata;
  }
  metadataFieldKeys.forEach((fieldKey) => {
    const input = els.paramsWrapper.querySelector(`[data-field="${fieldKey}"]`);
    if (!input) {
      return;
    }
    input.disabled = uiState.disableMetadataFields;
    const nextValue = String(state.params[fieldKey] || "");
    if (input.value !== nextValue) {
      input.value = nextValue;
    }
  });
}

function getAddMetadataUiState() {
  const hasCoverSelected = Boolean(state.paramFiles.coverImage?.path || state.params.coverImage);
  const hasTextValues = Boolean(
    String(state.params.metadataArtist || "").trim() ||
    String(state.params.metadataTitle || "").trim() ||
    String(state.params.metadataReleaseDate || "").trim() ||
    String(state.params.metadataGenre || "").trim()
  );
  const hasPerFileCoverOverrides = hasMetadataPerFileCoverOverrides();
  const removeCover = state.params.removeCover === true || state.params.removeCover === "true";
  const removeAllMetadata = state.params.removeAllMetadata === true || state.params.removeAllMetadata === "true";

  return {
    hasCoverSelected,
    hasTextValues,
    hasPerFileCoverOverrides,
    removeCover,
    removeAllMetadata,
    disableCoverPicker: removeCover || removeAllMetadata,
    disableRemoveCover: hasCoverSelected || removeAllMetadata,
    disableRemoveAllMetadata: hasCoverSelected || hasTextValues || hasPerFileCoverOverrides,
    disableMetadataFields: removeAllMetadata,
    disablePerFileCoverButton: removeCover || removeAllMetadata
  };
}

function clearSelectedMetadataCover() {
  delete state.paramFiles.coverImage;
  state.params.coverImage = "";
}

function reconcileAddMetadataState(changedFieldKey = "") {
  if (state.mediaType !== "audio" || state.operationId !== "add_metadata") {
    return;
  }

  if (state.params.removeAllMetadata === true || state.params.removeAllMetadata === "true") {
    state.params.metadataArtist = "";
    state.params.metadataTitle = "";
    state.params.metadataReleaseDate = "";
    state.params.metadataGenre = "";
    clearSelectedMetadataCover();
    resetMetadataPerFileCovers();
    state.params.removeCover = false;
    return;
  }

  if (state.params.removeCover === true || state.params.removeCover === "true") {
    clearSelectedMetadataCover();
    resetMetadataPerFileCovers();
  }

  const hasCoverSelected = Boolean(state.paramFiles.coverImage?.path || state.params.coverImage);
  if (hasCoverSelected) {
    state.params.removeCover = false;
    state.params.removeAllMetadata = false;
  }

  const hasTextValues = Boolean(
    String(state.params.metadataArtist || "").trim() ||
    String(state.params.metadataTitle || "").trim() ||
    String(state.params.metadataReleaseDate || "").trim() ||
    String(state.params.metadataGenre || "").trim()
  );
  if (hasTextValues && changedFieldKey !== "removeAllMetadata") {
    state.params.removeAllMetadata = false;
  }
}

function normalizeColorStyleNumericValue(fieldKey, rawValue) {
  const bounds = COLOR_STYLE_NUMERIC_BOUNDS[fieldKey];
  if (!bounds) {
    return String(rawValue ?? "");
  }

  const parsed = Number(rawValue);
  const numericValue = Number.isFinite(parsed) ? parsed : bounds.min;
  return String(Math.min(Math.max(Math.round(numericValue), bounds.min), bounds.max));
}

function normalizeColorStyleUiValue(fieldKey, rawValue) {
  const bounds = COLOR_STYLE_UI_BOUNDS[fieldKey] || COLOR_STYLE_NUMERIC_BOUNDS[fieldKey];
  if (!bounds) {
    return String(rawValue ?? "");
  }

  const parsed = Number(rawValue);
  const numericValue = Number.isFinite(parsed) ? parsed : bounds.min;
  return String(Math.min(Math.max(Math.round(numericValue), bounds.min), bounds.max));
}

function mapColorStyleTechnicalToUiValue(fieldKey, rawValue) {
  const technicalValue = Number(normalizeColorStyleNumericValue(fieldKey, rawValue));
  if (fieldKey === "contrastAdjust") {
    return normalizeColorStyleUiValue(fieldKey, technicalValue < 0 ? technicalValue * 2 : technicalValue);
  }
  if (COLOR_STYLE_PERCENT_FIELDS.has(fieldKey)) {
    return normalizeColorStyleUiValue(fieldKey, technicalValue);
  }
  return normalizeColorStyleNumericValue(fieldKey, rawValue);
}

function mapColorStyleUiToTechnicalValue(fieldKey, rawValue) {
  const uiValue = Number(normalizeColorStyleUiValue(fieldKey, rawValue));
  if (fieldKey === "contrastAdjust") {
    return normalizeColorStyleNumericValue(fieldKey, uiValue < 0 ? uiValue * 0.5 : uiValue);
  }
  if (COLOR_STYLE_PERCENT_FIELDS.has(fieldKey)) {
    return normalizeColorStyleNumericValue(fieldKey, uiValue);
  }
  return normalizeColorStyleNumericValue(fieldKey, rawValue);
}

function formatSignedPercent(value) {
  const numericValue = Number(value) || 0;
  if (numericValue > 0) {
    return `+${numericValue}%`;
  }
  if (numericValue < 0) {
    return `${numericValue}%`;
  }
  return "0%";
}

function getSpeedValueText(operation, rawValue) {
  if (operation?.id === "audio_speed") {
    return `${t("runtime.misc.speedPrefix")}: ${formatAudioSpeedPercent(rawValue)}`;
  }
  if (operation?.id === "video_speed") {
    return `${t("runtime.misc.speedPrefix")}: ${formatSignedPercent(Number(rawValue) || 0)}`;
  }
  return String(rawValue ?? "");
}

function updateSpeedValueDisplays(operation) {
  const label = getSpeedValueText(operation, state.params.speed);
  els.paramsWrapper.querySelectorAll('[data-speed-value-for="speed"]').forEach((node) => {
    node.textContent = label;
  });
}

function getColorStyleValueText(fieldKey, rawValue) {
  const value = COLOR_STYLE_PERCENT_FIELDS.has(fieldKey)
    ? mapColorStyleTechnicalToUiValue(fieldKey, rawValue)
    : normalizeColorStyleNumericValue(fieldKey, rawValue);
  switch (fieldKey) {
    case "styleIntensity":
      return `${t("runtime.misc.intensityPrefix")}: ${value}%`;
    case "brightnessAdjust":
      return `${t("runtime.misc.brightnessPrefix")}: ${formatSignedPercent(value)}`;
    case "contrastAdjust":
      return `${t("runtime.misc.contrastPrefix")}: ${formatSignedPercent(value)}`;
    case "saturationAdjust":
      return `${t("runtime.misc.saturationPrefix")}: ${formatSignedPercent(value)}`;
    default:
      return String(value);
  }
}

function normalizeBlackWhiteNumericValue(fieldKey, rawValue) {
  const bounds = BLACK_WHITE_NUMERIC_BOUNDS[fieldKey];
  if (!bounds) {
    return String(rawValue ?? "");
  }

  const parsed = Number(rawValue);
  const numericValue = Number.isFinite(parsed) ? parsed : bounds.min;
  return String(Math.min(Math.max(Math.round(numericValue), bounds.min), bounds.max));
}

function getBlackWhiteValueText(fieldKey, rawValue) {
  const value = normalizeBlackWhiteNumericValue(fieldKey, rawValue);
  if (fieldKey === "blackWhiteContrast" || fieldKey === "blackWhiteBrightness") {
    const numericValue = Number(value);
    const signedValue = numericValue > 0 ? `+${numericValue}` : String(numericValue);
    return `${signedValue}%`;
  }

  return `${value}%`;
}

function updateBlackWhiteValueDisplays() {
  BLACK_WHITE_NUMERIC_FIELDS.forEach((fieldKey) => {
    const label = getBlackWhiteValueText(fieldKey, state.params[fieldKey]);
    els.paramsWrapper.querySelectorAll(`[data-black-white-value-for="${fieldKey}"]`).forEach((node) => {
      node.textContent = label;
    });
  });
}

function normalizeSharpnessNumericValue(fieldKey, rawValue) {
  const bounds = SHARPNESS_NUMERIC_BOUNDS[fieldKey];
  if (!bounds) {
    return String(rawValue ?? "");
  }

  const parsed = Number(rawValue);
  const numericValue = Number.isFinite(parsed) ? parsed : bounds.min;
  return String(Math.min(Math.max(Math.round(numericValue), bounds.min), bounds.max));
}

function getSharpnessValueText(fieldKey, rawValue) {
  const value = normalizeSharpnessNumericValue(fieldKey, rawValue);
  return `${value}%`;
}

function updateSharpnessValueDisplays() {
  SHARPNESS_NUMERIC_FIELDS.forEach((fieldKey) => {
    const label = getSharpnessValueText(fieldKey, state.params[fieldKey]);
    els.paramsWrapper.querySelectorAll(`[data-sharpness-value-for="${fieldKey}"]`).forEach((node) => {
      node.textContent = label;
    });
  });
}

function showAddMetadataReport(results) {
  const warnings = results.filter((item) => item.status === "warning");
  const failed = results.filter((item) => item.status === "error");
  const parts = [];

  if (warnings.length) {
    parts.push(
      t("runtime.reports.metadataWarnings", {
        details: warnings.map((item) => `${item.name}: ${item.message}`).join(" ")
      })
    );
  }
  if (failed.length) {
    parts.push(failed.length === 1
      ? t("runtime.reports.oneFileFailed")
      : t("runtime.reports.someFilesFailed"));
  }

  if (parts.length) {
    showStatusNotice(parts.join(" | "));
  }
}

function getAddMetadataCompatibilityReport() {
  if (state.mediaType !== "audio" || state.operationId !== "add_metadata" || !state.inputFiles.length) {
    return null;
  }

  const hasTextMetadata = getAudioMetadataEntries(state.params).length > 0;
  const removeAllMetadata = state.params.removeAllMetadata === true || state.params.removeAllMetadata === "true";
  const blocked = [];
  const partial = [];
  const hasAnyRequestedCoverChange = state.inputFiles.some((file) => {
    const coverPlan = resolveAudioMetadataCoverPlanForFile(state.params, Object.fromEntries(
      Object.entries(state.paramFiles).map(([key, value]) => [key, value?.path || ""])
    ), file.path);
    return coverPlan.mode !== "keep";
  });

  if (!removeAllMetadata && !hasTextMetadata && !hasAnyRequestedCoverChange) {
    return null;
  }

  state.inputFiles.forEach((file) => {
    const profile = getAudioMetadataSupportProfile(file.path);
    if (removeAllMetadata) {
      return;
    }
    const coverPlan = resolveAudioMetadataCoverPlanForFile(state.params, Object.fromEntries(
      Object.entries(state.paramFiles).map(([key, value]) => [key, value?.path || ""])
    ), file.path);
    const hasCover = coverPlan.mode === "replace";
    const removeCover = coverPlan.mode === "remove";

    const missingParts = [];
    const canWriteText = !hasTextMetadata || profile.text;
    const canWriteCover = !hasCover || profile.addCover;
    const canRemoveCover = !removeCover || profile.removeCover;

    if (hasTextMetadata && !profile.text) {
      missingParts.push(t("runtime.reports.metadataMissingTextFields"));
    }
    if (hasCover && !profile.addCover) {
      missingParts.push(t("runtime.reports.metadataMissingCover"));
    }
    if (removeCover && !profile.removeCover) {
      missingParts.push(t("runtime.reports.metadataMissingCoverRemoval"));
    }

    if (!canWriteText && !canWriteCover && !canRemoveCover) {
      blocked.push({ name: file.name, missingParts });
    } else if (missingParts.length) {
      partial.push({ name: file.name, missingParts });
    }
  });

  if (!blocked.length && !partial.length) {
    return null;
  }

  return { blocked, partial };
}

function getAddMetadataCompatibilityMessage(report, { compact = false } = {}) {
  if (!report) {
    return "";
  }

  const parts = [];
  if (report.blocked.length) {
    const names = report.blocked.map((item) => item.name).join(", ");
    parts.push(compact
      ? t("runtime.compatibility.metadataBlockedCompact", { names })
      : t("runtime.compatibility.metadataBlockedFull", { names }));
  }
  if (report.partial.length) {
    const details = report.partial
      .map((item) => t("runtime.compatibility.metadataPartialItem", {
        fileName: item.name,
        parts: item.missingParts.join(getLanguage() === "pl" ? " i " : " and ")
      }))
      .join(", ");
    parts.push(compact
      ? t("runtime.compatibility.metadataPartialCompact", { details })
      : t("runtime.compatibility.metadataPartialFull", { details }));
  }

  return parts.join(" ");
}

function maybeShowAddMetadataCompatibilityNotice() {
  const report = getAddMetadataCompatibilityReport();
  if (!report) {
    if (addMetadataCompatibilityNoticeVisible && !state.running) {
      clearStatusNotice();
    }
    return;
  }

  showStatusNotice(getAddMetadataCompatibilityMessage(report, { compact: false }));
  addMetadataCompatibilityNoticeVisible = true;
}

function updateColorStyleValueDisplays() {
  COLOR_STYLE_NUMERIC_FIELDS.forEach((fieldKey) => {
    const label = getColorStyleValueText(fieldKey, state.params[fieldKey]);
    els.paramsWrapper.querySelectorAll(`[data-style-value-for="${fieldKey}"]`).forEach((node) => {
      node.textContent = label;
    });
  });
}

function resetColorStyleAdvancedControls() {
  state.params.brightnessAdjust = "0";
  state.params.contrastAdjust = "0";
  state.params.saturationAdjust = "0";
}

function renderBlackWhiteImageSection(operation) {
  const modeDefinition = getFieldDefinition(operation, "blackWhiteMode");
  const intensityDefinition = getFieldDefinition(operation, "blackWhiteIntensity");
  const contrastDefinition = getFieldDefinition(operation, "blackWhiteContrast");
  const brightnessDefinition = getFieldDefinition(operation, "blackWhiteBrightness");

  const modeValue = state.params.blackWhiteMode || modeDefinition.default;
  const intensityValue = normalizeBlackWhiteNumericValue("blackWhiteIntensity", state.params.blackWhiteIntensity || intensityDefinition.default);
  const contrastValue = normalizeBlackWhiteNumericValue("blackWhiteContrast", state.params.blackWhiteContrast || contrastDefinition.default);
  const brightnessValue = normalizeBlackWhiteNumericValue("blackWhiteBrightness", state.params.blackWhiteBrightness || brightnessDefinition.default);
  const modeOptions = localizeOptions("blackWhiteMode", modeDefinition.options || []);
  const selectedModeLabel = modeOptions.find((option) => option.value === modeValue)?.label || t("common.selectPlaceholder");
  const modeOptionsMarkup = modeOptions
    .map((option) => `
      <button
        type="button"
        class="custom-select__option ${modeValue === option.value ? "is-selected" : ""}"
        data-select-option="blackWhiteMode"
        data-value="${escapeHtml(option.value)}"
      >
        ${escapeHtml(option.label)}
      </button>
    `)
    .join("");

  const renderRangeField = (fieldKey, definition, value) => `
    <div class="field field--range field--range-with-meta">
      <div class="field-label-row">
        <label class="field-label">${escapeHtml(definition.label)}</label>
        <span class="field-meta" data-black-white-value-for="${fieldKey}">${escapeHtml(getBlackWhiteValueText(fieldKey, value))}</span>
      </div>
      <div class="range-field">
        <input
          class="range-field__slider"
          type="range"
          data-range-field="${fieldKey}"
          value="${escapeHtml(value)}"
          min="${escapeHtml(definition.min)}"
          max="${escapeHtml(definition.max)}"
          step="${escapeHtml(definition.step || 1)}"
        >
        ${getRangeScaleMarkup(fieldKey, definition)}
        <input
          class="range-field__number"
          type="number"
          data-field="${fieldKey}"
          value="${escapeHtml(value)}"
          min="${escapeHtml(definition.min)}"
          max="${escapeHtml(definition.max)}"
          step="${escapeHtml(definition.step || 1)}"
          required
        >
      </div>
    </div>
  `;

  return `
    <div class="color-style-panel">
      <div class="color-style-main-row">
        <div class="field color-style-mode-field">
          <div class="field-label-row">
            <label class="field-label">${escapeHtml(modeDefinition.label)}</label>
          </div>
          <div class="custom-select" data-select="blackWhiteMode">
            <button
              type="button"
              class="custom-select__trigger"
              data-select-trigger="blackWhiteMode"
              aria-haspopup="listbox"
              aria-expanded="false"
            >
              <span class="custom-select__value">${escapeHtml(selectedModeLabel)}</span>
              <span class="custom-select__chevron" aria-hidden="true"></span>
            </button>
            <div class="custom-select__menu" role="listbox">
              ${modeOptionsMarkup}
            </div>
          </div>
        </div>

        ${renderRangeField("blackWhiteIntensity", intensityDefinition, intensityValue)}
      </div>

      <div class="style-advanced-panel">
        <div class="style-advanced-grid">
          ${renderRangeField("blackWhiteContrast", contrastDefinition, contrastValue)}
          ${renderRangeField("blackWhiteBrightness", brightnessDefinition, brightnessValue)}
        </div>
      </div>
    </div>
  `;
}

function renderSharpnessImageSection(operation) {
  const sharpenDefinition = getFieldDefinition(operation, "sharpenAmount");
  const blurDefinition = getFieldDefinition(operation, "blurStrength");
  const sharpenValue = normalizeSharpnessNumericValue("sharpenAmount", state.params.sharpenAmount || sharpenDefinition.default);
  const blurValue = normalizeSharpnessNumericValue("blurStrength", state.params.blurStrength || blurDefinition.default);

  const renderRangeField = (fieldKey, definition, value) => `
    <div class="field field--range field--range-with-meta">
      <div class="field-label-row">
        <label class="field-label">${escapeHtml(definition.label)}</label>
        <span class="field-meta" data-sharpness-value-for="${fieldKey}">${escapeHtml(getSharpnessValueText(fieldKey, value))}</span>
      </div>
      <div class="range-field">
        <input
          class="range-field__slider"
          type="range"
          data-range-field="${fieldKey}"
          value="${escapeHtml(value)}"
          min="${escapeHtml(definition.min)}"
          max="${escapeHtml(definition.max)}"
          step="${escapeHtml(definition.step || 1)}"
        >
        ${getRangeScaleMarkup(fieldKey, definition)}
        <input
          class="range-field__number"
          type="number"
          data-field="${fieldKey}"
          value="${escapeHtml(value)}"
          min="${escapeHtml(definition.min)}"
          max="${escapeHtml(definition.max)}"
          step="${escapeHtml(definition.step || 1)}"
          required
        >
      </div>
    </div>
  `;

  return `
    <div class="color-style-panel">
      <div class="style-advanced-panel">
        <div class="style-advanced-grid">
          ${renderRangeField("sharpenAmount", sharpenDefinition, sharpenValue)}
          ${renderRangeField("blurStrength", blurDefinition, blurValue)}
        </div>
      </div>
    </div>
  `;
}

function renderColorStyleSection(operation) {
  const styleModeDefinition = getFieldDefinition(operation, "styleMode");
  const styleIntensityDefinition = getFieldDefinition(operation, "styleIntensity");
  const brightnessDefinition = getFieldDefinition(operation, "brightnessAdjust");
  const contrastDefinition = getFieldDefinition(operation, "contrastAdjust");
  const saturationDefinition = getFieldDefinition(operation, "saturationAdjust");

  const modeValue = state.params.styleMode || styleModeDefinition.default;
  const intensityValue = normalizeColorStyleNumericValue("styleIntensity", state.params.styleIntensity || styleIntensityDefinition.default);
  const brightnessValue = normalizeColorStyleNumericValue("brightnessAdjust", state.params.brightnessAdjust || brightnessDefinition.default);
  const contrastValue = normalizeColorStyleNumericValue("contrastAdjust", state.params.contrastAdjust || contrastDefinition.default);
  const saturationValue = normalizeColorStyleNumericValue("saturationAdjust", state.params.saturationAdjust || saturationDefinition.default);
  const brightnessUiValue = mapColorStyleTechnicalToUiValue("brightnessAdjust", brightnessValue);
  const contrastUiValue = mapColorStyleTechnicalToUiValue("contrastAdjust", contrastValue);
  const saturationUiValue = mapColorStyleTechnicalToUiValue("saturationAdjust", saturationValue);
  const styleModeOptions = localizeOptions("styleMode", styleModeDefinition.options || []);
  const selectedModeLabel = styleModeOptions.find((option) => option.value === modeValue)?.label || t("common.selectPlaceholder");
  const modeOptionsMarkup = styleModeOptions
    .map((option) => `
      <button
        type="button"
        class="custom-select__option ${modeValue === option.value ? "is-selected" : ""}"
        data-select-option="styleMode"
        data-value="${escapeHtml(option.value)}"
      >
        ${escapeHtml(option.label)}
      </button>
    `)
    .join("");

  const renderRangeField = (fieldKey, definition, technicalValue, displayValue = technicalValue) => `
    <div class="field field--range field--range-with-meta">
      <div class="field-label-row">
        <label class="field-label">${escapeHtml(definition.label)}</label>
        <span class="field-meta" data-style-value-for="${fieldKey}">${escapeHtml(getColorStyleValueText(fieldKey, technicalValue))}</span>
      </div>
      <div class="range-field">
        <input
          class="range-field__slider"
          type="range"
          data-range-field="${fieldKey}"
          value="${escapeHtml(displayValue)}"
          min="${escapeHtml(COLOR_STYLE_UI_BOUNDS[fieldKey]?.min ?? definition.min)}"
          max="${escapeHtml(COLOR_STYLE_UI_BOUNDS[fieldKey]?.max ?? definition.max)}"
          step="${escapeHtml(COLOR_STYLE_UI_BOUNDS[fieldKey]?.step ?? (definition.step || 1))}"
        >
        ${COLOR_STYLE_PERCENT_FIELDS.has(fieldKey) ? "" : getRangeScaleMarkup(fieldKey, definition)}
        <input
          class="range-field__number"
          type="number"
          data-field="${fieldKey}"
          value="${escapeHtml(displayValue)}"
          min="${escapeHtml(COLOR_STYLE_UI_BOUNDS[fieldKey]?.min ?? definition.min)}"
          max="${escapeHtml(COLOR_STYLE_UI_BOUNDS[fieldKey]?.max ?? definition.max)}"
          step="${escapeHtml(COLOR_STYLE_UI_BOUNDS[fieldKey]?.step ?? (definition.step || 1))}"
          required
        >
      </div>
    </div>
  `;

  return `
    <div class="color-style-panel">
      <div class="color-style-main-row">
        <div class="field color-style-mode-field">
          <div class="field-label-row">
            <label class="field-label">${escapeHtml(styleModeDefinition.label)}</label>
          </div>
          <div class="custom-select" data-select="styleMode">
            <button
              type="button"
              class="custom-select__trigger"
              data-select-trigger="styleMode"
              aria-haspopup="listbox"
              aria-expanded="false"
            >
              <span class="custom-select__value">${escapeHtml(selectedModeLabel)}</span>
              <span class="custom-select__chevron" aria-hidden="true"></span>
            </button>
            <div class="custom-select__menu" role="listbox">
              ${modeOptionsMarkup}
            </div>
          </div>
        </div>

        ${renderRangeField("styleIntensity", styleIntensityDefinition, intensityValue)}
      </div>

      <div class="style-advanced-panel">
        <div class="style-advanced-grid">
          ${renderRangeField("brightnessAdjust", brightnessDefinition, brightnessValue, brightnessUiValue)}
          ${renderRangeField("contrastAdjust", contrastDefinition, contrastValue, contrastUiValue)}
          ${renderRangeField("saturationAdjust", saturationDefinition, saturationValue, saturationUiValue)}
        </div>
      </div>
    </div>
  `;
}

function applyDetectedVideoBitrate() {
  const detectedValues = getDetectedVideoBitrateValues();
  const uniqueDetectedValues = [...new Set(detectedValues)];

  if (state.inputFiles.length > 1 && uniqueDetectedValues.length > 1) {
    state.params.videoBitrate = "source";
    return;
  }

  if (uniqueDetectedValues.length === 1) {
    state.params.videoBitrate = uniqueDetectedValues[0];
    return;
  }

  state.params.videoBitrate = getRecommendedVideoBitrate(
    state.videoProbeInfo,
    state.params.videoFormat || FIELD_DEFS.videoFormat.default,
    state.params.videoCodec || FIELD_DEFS.videoCodec.default
  );
}

async function refreshVideoProbeInfo() {
  const probeVersion = state.probeVersion;
  const inputPaths = state.inputFiles.map((file) => file.path);
  if (!state.inputFiles.length) {
    state.videoProbeInfo = null;
    state.videoProbeInfoByPath = {};
    if (state.autoVideoBitrate) {
      applyDetectedVideoBitrate();
    }
    if (state.mediaType === "video" && ["convert_video", "trim_video"].includes(state.operationId)) {
      renderParams();
    }
    return;
  }

  try {
    const mediaInfo = await nativeApi.probeMediaFiles(inputPaths, { language: getLanguage() });
    if (probeVersion !== state.probeVersion || inputPaths.join("\n") !== state.inputFiles.map((file) => file.path).join("\n")) {
      return;
    }
    state.videoProbeInfoByPath = Object.fromEntries(
      mediaInfo
        .filter((item) => item && item.path)
        .map((item) => [item.path, item])
    );
    state.videoProbeInfo = mediaInfo[0] || null;
  } catch (error) {
    console.error(error);
    state.videoProbeInfo = null;
    state.videoProbeInfoByPath = {};
  }

  if (state.autoVideoBitrate) {
    applyDetectedVideoBitrate();
  }

  if (state.mediaType === "video" && ["convert_video", "trim_video"].includes(state.operationId)) {
    renderParams();
  }
}

async function refreshImageProbeInfo() {
  const probeVersion = state.probeVersion;
  const inputPaths = state.inputFiles.map((file) => file.path);
  if (!state.inputFiles.length) {
    state.imageProbeInfo = null;
    state.imageProbeInfoByPath = {};
    return;
  }

  try {
    const mediaInfo = await nativeApi.probeMediaFiles(inputPaths, { language: getLanguage() });
    if (probeVersion !== state.probeVersion || inputPaths.join("\n") !== state.inputFiles.map((file) => file.path).join("\n")) {
      return;
    }
    state.imageProbeInfoByPath = Object.fromEntries(
      mediaInfo
        .filter((item) => item && item.path)
        .map((item) => [item.path, item])
    );
    state.imageProbeInfo = mediaInfo[0] || null;
  } catch (error) {
    console.error(error);
    state.imageProbeInfo = null;
    state.imageProbeInfoByPath = {};
  }

  if (state.mediaType === "image" && state.operationId === "resize_image") {
    applyDetectedImageDefaults();
    renderParams();
    scheduleImageCropCheck(100);
  }
}

async function refreshExtractAudioProbeInfo() {
  const probeVersion = state.probeVersion;
  const inputPaths = state.inputFiles.map((file) => file.path);
  if (!state.inputFiles.length) {
    state.extractAudioProbeInfoByPath = {};
    return;
  }

  try {
    const mediaInfo = await nativeApi.probeAudioStreams(inputPaths, { language: getLanguage() });
    if (probeVersion !== state.probeVersion || inputPaths.join("\n") !== state.inputFiles.map((file) => file.path).join("\n")) {
      return;
    }
    state.extractAudioProbeInfoByPath = Object.fromEntries(
      mediaInfo
        .filter((item) => item && item.path)
        .map((item) => [item.path, item])
    );
    if (
      state.mediaType === "video" &&
      state.operationId === "extract_audio" &&
      state.params.extractAudioAction !== "remove" &&
      state.params.extractAudioFormat !== "original" &&
      state.autoExtractAudioBitrate
    ) {
      state.params.extractAudioBitrate = pickExtractAudioBitrateForSource(state.params.extractAudioFormat);
    }
  } catch (error) {
    console.error(error);
    state.extractAudioProbeInfoByPath = {};
  }

  if (state.mediaType === "video" && state.operationId === "extract_audio" && state.params.extractAudioAction !== "remove") {
    renderParams();
  }
}

function isBlank(value) {
  return typeof value !== "string" || value.trim() === "";
}

function isValidTimecode(value) {
  if (!TIMECODE_PATTERN.test(value)) {
    return false;
  }

  const [, hours, minutes, seconds] = value.match(TIMECODE_PATTERN);
  return Number(hours) >= 0 && Number(minutes) <= 59 && Number(seconds) <= 59;
}

function normalizeTimecodeValue(value) {
  const digits = String(value ?? "")
    .replace(/[^\d]/g, "")
    .padEnd(6, "0")
    .slice(0, 6);
  return `${digits.slice(0, 2)}:${digits.slice(2, 4)}:${digits.slice(4, 6)}`;
}

function getTimecodeDigits(value) {
  return String(value ?? "")
    .replace(/[^\d]/g, "")
    .padEnd(6, "0")
    .slice(0, 6);
}

function displayPosToDigitIndex(displayPos) {
  const position = Math.max(0, Math.min(8, Number(displayPos) || 0));
  let digitIndex = 0;
  for (let index = 0; index < position; index += 1) {
    if (index !== 2 && index !== 5) {
      digitIndex += 1;
    }
  }
  return Math.min(6, digitIndex);
}

function digitIndexToDisplayPos(digitIndex) {
  const map = [0, 1, 3, 4, 6, 7, 8];
  return map[Math.max(0, Math.min(6, Number(digitIndex) || 0))];
}

function commitTimecodeFieldValue(fieldKey, nextValue, { resetStatus = true } = {}) {
  const normalizedValue = normalizeTimecodeValue(nextValue);
  const previousValue = state.params[fieldKey];

  if (resetStatus && normalizedValue !== previousValue) {
    resetStatusAfterUserChange();
  }

  state.params[fieldKey] = normalizedValue;
  return normalizedValue;
}

function setTimecodeCursor(input, digitIndex) {
  const pos = digitIndexToDisplayPos(digitIndex);
  input.setSelectionRange(pos, pos);
}

function snapTimecodeCursor(input) {
  if (!(input instanceof HTMLInputElement)) {
    return;
  }
  const currentPos = input.selectionStart ?? 0;
  setTimecodeCursor(input, displayPosToDigitIndex(currentPos));
}

function applyTimecodeEdit(input, fieldKey, digits, startDigitIndex, insertDigits) {
  const nextDigits = digits.split("");
  let cursor = Math.max(0, Math.min(6, startDigitIndex));

  for (const digit of insertDigits) {
    if (cursor >= 6) {
      break;
    }
    nextDigits[cursor] = digit;
    cursor += 1;
  }

  const nextValue = commitTimecodeFieldValue(fieldKey, nextDigits.join(""));
  input.value = nextValue;
  requestAnimationFrame(() => setTimecodeCursor(input, cursor));
}

function handleTimecodePaste(input, fieldKey, event) {
  const pastedText = event.clipboardData?.getData("text") || "";
  const digits = pastedText.replace(/[^\d]/g, "");
  if (!digits) {
    return;
  }

  event.preventDefault();
  const currentDigits = getTimecodeDigits(input.value);
  const startDigitIndex = displayPosToDigitIndex(input.selectionStart ?? 0);
  applyTimecodeEdit(input, fieldKey, currentDigits, startDigitIndex, digits);
}

function handleTimecodeKeydown(input, fieldKey, event) {
  if (event.ctrlKey || event.metaKey || event.altKey) {
    return;
  }

  const key = event.key;
  const currentDigits = getTimecodeDigits(input.value);
  const selectionStart = input.selectionStart ?? 0;
  const selectionEnd = input.selectionEnd ?? selectionStart;
  const startDigitIndex = displayPosToDigitIndex(selectionStart);
  const endDigitIndex = displayPosToDigitIndex(selectionEnd);

  if (/^\d$/.test(key)) {
    event.preventDefault();
    const digits = currentDigits.split("");
    let cursor = startDigitIndex;

    if (startDigitIndex !== endDigitIndex) {
      for (let index = startDigitIndex; index < endDigitIndex && index < digits.length; index += 1) {
        digits[index] = "0";
      }
    }

    if (cursor < 6) {
      digits[cursor] = key;
      cursor += 1;
    }

    const nextValue = commitTimecodeFieldValue(fieldKey, digits.join(""));
    input.value = nextValue;
    requestAnimationFrame(() => setTimecodeCursor(input, cursor));
    return;
  }

  if (key === "Backspace") {
    event.preventDefault();
    const digits = currentDigits.split("");

    if (startDigitIndex !== endDigitIndex) {
      for (let index = startDigitIndex; index < endDigitIndex && index < digits.length; index += 1) {
        digits[index] = "0";
      }
      const nextValue = commitTimecodeFieldValue(fieldKey, digits.join(""));
      input.value = nextValue;
      requestAnimationFrame(() => setTimecodeCursor(input, startDigitIndex));
      return;
    }

    if (startDigitIndex <= 0) {
      return;
    }

    digits[startDigitIndex - 1] = "0";
    const nextValue = commitTimecodeFieldValue(fieldKey, digits.join(""));
    input.value = nextValue;
    requestAnimationFrame(() => setTimecodeCursor(input, startDigitIndex - 1));
    return;
  }

  if (key === "Delete") {
    event.preventDefault();
    const digits = currentDigits.split("");

    if (startDigitIndex !== endDigitIndex) {
      for (let index = startDigitIndex; index < endDigitIndex && index < digits.length; index += 1) {
        digits[index] = "0";
      }
    } else if (startDigitIndex < 6) {
      digits[startDigitIndex] = "0";
    }

    const nextValue = commitTimecodeFieldValue(fieldKey, digits.join(""));
    input.value = nextValue;
    requestAnimationFrame(() => setTimecodeCursor(input, startDigitIndex));
  }
}

function handleTimecodeInput(input, fieldKey) {
  const currentDigits = getTimecodeDigits(input.value);
  const normalizedValue = commitTimecodeFieldValue(fieldKey, currentDigits);
  input.value = normalizedValue;
  requestAnimationFrame(() => setTimecodeCursor(input, displayPosToDigitIndex(input.selectionStart ?? 0)));
}

function validateFieldValue(operation, fieldKey) {
  const definition = getFieldDefinition(operation, fieldKey);
  if (!definition) {
    return null;
  }

  const rawValue = state.params[fieldKey];
  const fieldLabel = definition.label || fieldKey;

  if (definition.type === "file") {
    if (definition.required && !state.paramFiles[fieldKey]) {
      return t("runtime.validation.selectFileForField", { fieldLabel });
    }
    return null;
  }

  if (definition.type === "rangeNumber") {
    const fallbackValue = definition.default ?? definition.min ?? 0;
    const parsedValue = Number(rawValue);
    const numericValue = Number.isFinite(parsedValue) ? parsedValue : Number(fallbackValue);
    const safeValue = Number.isFinite(numericValue) ? numericValue : 0;
    const min = definition.min ?? safeValue;
    const max = definition.max ?? safeValue;
    const clampedValue = Math.min(max, Math.max(min, safeValue));

    state.params[fieldKey] = AUDIO_CONVERT_NUMERIC_BOUNDS[fieldKey]
      ? normalizeAudioConvertNumericValue(fieldKey, clampedValue)
      : String(clampedValue);

    return null;
  }

  if (definition.required && isBlank(rawValue)) {
    return t("runtime.validation.requiredField", { fieldLabel });
  }

  if (isBlank(rawValue)) {
    return null;
  }

  if (definition.format === "timecode" && !isValidTimecode(rawValue.trim())) {
    return t("runtime.validation.invalidTimecode", { fieldLabel });
  }

  if (definition.type === "number" || definition.min != null || definition.max != null) {
    const numericValue = Number(rawValue);
    if (!Number.isFinite(numericValue)) {
      return t("runtime.validation.invalidNumber", { fieldLabel });
    }
    if (definition.min != null && numericValue < definition.min) {
      return t("runtime.validation.minValue", { fieldLabel, min: definition.min });
    }
    if (definition.max != null && numericValue > definition.max) {
      return t("runtime.validation.maxValue", { fieldLabel, max: definition.max });
    }
  }

  return null;
}

function validateBeforeRun(operation) {
  if (!operation) return t("runtime.validation.noOperation");
  if (!state.inputFiles.length) return t("runtime.validation.noInputFiles");
  if (!state.outputDir) return t("runtime.validation.noOutputDir");

  if (operation.id === "audio_speed") {
    const speedValue = Number(state.params.speed);
    if (!Number.isFinite(speedValue) || speedValue < 0.5 || speedValue > 2) {
      return t("runtime.validation.audioSpeedRange", {
        operation: getLocalizedOperationLabel(operation),
        min: "0.5",
        max: "2"
      });
    }
  }

  if (operation.id === "convert_audio") {
    const audioValidationMessage = validateAudioConversionParams(state.params, { language: getLanguage() });
    if (audioValidationMessage) {
      return audioValidationMessage;
    }
  }

  if (operation.id === "audio_settings") {
    const audioSettingsValidationMessage = validateAudioSettingsParams(state.params, null, { language: getLanguage() });
    if (audioSettingsValidationMessage) {
      return audioSettingsValidationMessage;
    }
  }

  if (operation.id === "add_metadata") {
    const addMetadataValidationMessage = validateAddMetadataParams(state.params, state.paramFiles, { language: getLanguage() });
    if (addMetadataValidationMessage) {
      return addMetadataValidationMessage;
    }
  }

  if (operation.id === "video_to_gif") {
    if (!["8", "10", "12", "15", "24", "25", "30", "50", "60"].includes(state.params.gifFpsPreset)) {
      return t("runtime.validation.invalidGifFps");
    }
    if (!["240p", "360p", "480p", "720p", "1080p", "original"].includes(state.params.gifResolutionPreset)) {
      return t("runtime.validation.invalidGifResolution");
    }
  }

  for (const fieldKey of getVisibleOperationFields(operation)) {
    const validationMessage = validateFieldValue(operation, fieldKey);
    if (validationMessage) {
      return validationMessage;
    }
  }

  if (operation.id === "trim_video") {
    const trimValidation = validateTrimVideoParams(state.params, state.inputFiles.map((file) => ({
      name: file.name,
      durationSeconds: state.videoProbeInfoByPath[file.path]?.durationSeconds
    })), { language: getLanguage() });
    if (trimValidation) {
      return trimValidation;
    }
  }

  if (state.mediaType === "image" && operation.id === "resize_image") {
    const missingCropFiles = getMissingCropFiles();
    if (missingCropFiles.length > 0) {
      if (state.inputFiles.length > 1) {
        openCropQueueModal();
      } else {
        scheduleImageCropCheck(100);
      }
      return missingCropFiles.length === 1
        ? t("runtime.validation.cropRequiredForFile", { fileName: missingCropFiles[0].name })
        : t("runtime.validation.cropRequiredCount", { count: missingCropFiles.length });
    }
  }

  return null;
}

async function runElectronTranscode(operation) {
  let inputMediaInfoByPath = {};

  if (
    state.inputFiles.length &&
    (
      (state.mediaType === "image" && operation.id === "resize_image") ||
      (state.mediaType === "audio" && operation.id === "audio_settings") ||
      (state.mediaType === "video" && ["convert_video", "video_speed", "trim_video", "grayscale_video", "add_watermark"].includes(operation.id))
    )
  ) {
    try {
      const mediaInfo = await nativeApi.probeMediaFiles(state.inputFiles.map((file) => file.path), { language: getLanguage() });
      inputMediaInfoByPath = Object.fromEntries(
        mediaInfo
          .filter((item) => item && item.path)
          .map((item) => [item.path, {
            width: item.width || null,
            height: item.height || null,
            videoBitrateKbps: item.videoBitrateKbps || null,
            totalBitrateKbps: item.totalBitrateKbps || null,
            frameRate: item.frameRate || null,
            videoCodecName: item.videoCodecName || "",
            videoProfile: item.videoProfile || "",
            pixelFormat: item.pixelFormat || "",
            durationSeconds: item.durationSeconds || null,
            hasAudio: Boolean(item.hasAudio),
            audioCodecName: item.audioCodecName || "",
            audioBitrateKbps: item.audioBitrateKbps || null,
            audioSampleRate: item.audioSampleRate || null,
            audioChannels: item.audioChannels || null,
            audioChannelLayout: item.audioChannelLayout || "",
            cropData: state.imageCropDataByPath[item.path] || null
          }])
      );
    } catch (error) {
      console.error(error);
    }
  }

  const payload = {
    language: getLanguage(),
    mediaType: state.mediaType,
    operationId: operation.id,
    inputPaths: state.inputFiles.map((file) => file.path),
    outputDir: state.outputDir,
    cpuLimitPercent: normalizeCpuLimitPercent(state.cpuLimitPercent),
    params: normalizeParams(state.params),
    extraInputPaths: Object.fromEntries(
      Object.entries(state.paramFiles).map(([key, file]) => [key, file.path || ""])
    ),
    outputNameOverrides: state.outputNameOverrides,
    inputMediaInfoByPath
  };

  const results = await nativeApi.runNativeBatch(payload);
  stopProgressCreep();
  stopProgressAnimation();
  setProgress(100, getRuntimeStatusText("success"), { key: "runtime.status.success" });
  if (!currentRunHadConflict) {
    showSuccessStatus();
  }
  if (operation.id === "extract_audio" && state.params.extractAudioAction !== "remove" && Array.isArray(results)) {
    showExtractAudioReport(results);
  }
  if (operation.id === "add_metadata" && Array.isArray(results)) {
    showAddMetadataReport(results);
  }
}

async function getResizeOrientationWarning(operation) {
  if (operation.id !== "resize_video") {
    return null;
  }

  return null;
}

function updateProgressFromNative(payload) {
  const totalFiles = Math.max(1, payload.totalFiles || 1);
  const completedFiles = Math.max(0, payload.completedFiles || 0);
  const perFileShare = 100 / totalFiles;
  const completedShare = completedFiles * perFileShare;

  let currentFileShare = 0;
  if (payload.inputDurationSeconds && payload.inputDurationSeconds > 0) {
    currentFileShare = Math.min(payload.progressSeconds || 0, payload.inputDurationSeconds) / payload.inputDurationSeconds;
  }

  const rawProgress = completedShare + (currentFileShare * perFileShare);
  const boundedProgress = Math.max(6, Math.min(rawProgress, 99));
  const current = Math.min(totalFiles, completedFiles + 1);
  const statusParams = {
    current,
    total: totalFiles,
    fileName: payload.currentFile || ""
  };
  const statusKey = payload.currentFile
    ? (totalFiles > 1 ? "processingFileProgress" : "processingFile")
    : "processing";
  const statusText = getRuntimeStatusText(statusKey, statusParams);

  animateProgressTo(boundedProgress, statusText, {
    key: `runtime.status.${statusKey}`,
    params: statusParams
  });
}

async function runTranscode() {
  const operation = getOperation(state.mediaType, state.operationId);
  const validationError = validateBeforeRun(operation);
  if (validationError) {
    showValidationError(validationError);
    return;
  }

  currentRunHadConflict = false;
  let orientationWarning = null;
  try {
    orientationWarning = await getResizeOrientationWarning(operation);
  } catch (error) {
    console.error(error);
    showValidationError(t("runtime.error.readOrientationFailed"));
    return;
  }

  if (orientationWarning) {
    currentRunHadConflict = true;
    showConfirmNotice(orientationWarning, () => {
      clearStatusNotice();
      void executeTranscode(operation);
    });
    return;
  }

  if (operation.id === "add_metadata") {
    const removeCoverRequested = state.params.removeCover === true || state.params.removeCover === "true";
    const removeAllMetadataRequested = state.params.removeAllMetadata === true || state.params.removeAllMetadata === "true";
    const shouldOpenMetadataBatchModal = state.inputFiles.length > 1
      && !state.metadataBatchConfirmed
      && !removeCoverRequested
      && !removeAllMetadataRequested;

    if (shouldOpenMetadataBatchModal) {
      openMetadataCoverModal();
      return;
    }
    if (state.inputFiles.length === 1 && confirmSingleMetadataOutputName()) {
      return;
    }
    const compatibilityReport = getAddMetadataCompatibilityReport();
    if (compatibilityReport) {
      currentRunHadConflict = true;
      showConfirmNotice(
        t("runtime.compatibility.metadataContinueQuestion", {
          message: getAddMetadataCompatibilityMessage(compatibilityReport, { compact: false })
        }),
        () => {
          clearStatusNotice();
          void executeTranscode(operation);
        }
      );
      return;
    }
  }

  const conflictsResolved = await resolveOutputConflicts(operation);
  if (!conflictsResolved) {
    return;
  }

  clearStatusNotice();
  await executeTranscode(operation);
}

async function executeTranscode(operation) {
  setRunning(true);
  hideSuccessStatus();
  startProgressCreep();
  stopProgressAnimation();
  setProgress(0, getRuntimeStatusText("preparing"), { key: "runtime.status.preparing" });

  try {
    animateProgressTo(6, getRuntimeStatusText("starting"), { key: "runtime.status.starting" });
    await runElectronTranscode(operation);
  } catch (error) {
    stopProgressCreep();
    stopProgressAnimation();
    console.error(error);
    if (error && error.message) {
      showStatusMessageI18n("runtime.error.processingFailedWithDetails", { error: error.message }, 0);
    } else {
      showStatusMessageI18n("runtime.error.processingFailed", {}, 0);
    }
  } finally {
    stopProgressCreep();
    setRunning(false);
  }
}

els.btnSingleInput.addEventListener("click", async () => {
  try {
    const selectionVersion = state.inputSelectionVersion;
    const files = await nativeApi.selectFiles({
      language: getLanguage(),
      mediaType: state.mediaType
    });
    if (selectionVersion !== state.inputSelectionVersion) {
      return;
    }
    if (!files.length) return;

    state.inputSelectionVersion += 1;
    state.probeVersion += 1;
    resetStatusAfterUserChange();
    clearImageCropData();
    closeCropQueueModal();
    closeMetadataCoverModal(false);
    if (cropModalState) {
      closeCropModal();
    }
    const selectedFiles = files.map((filePath) => ({
      path: filePath,
      name: filePath.split(/[\\/]/).pop()
    }));
    const detectedType = getMediaTypeFromFileName(selectedFiles[0]?.name);
    if (detectedType && detectedType !== state.mediaType) {
      state.inputFilesByType[detectedType] = selectedFiles;
      setActiveMediaType(detectedType);
      state.operationId = OPERATIONS[detectedType][0].id;
      initParams();
    } else {
      state.inputFilesByType[state.mediaType] = selectedFiles;
      state.inputFiles = selectedFiles;
    }
    if (state.mediaType === "audio" && state.operationId === "add_metadata") {
      resetMetadataPerFileCovers();
    }
    if (state.mediaType === "video" && state.operationId === "grayscale_video") {
      resetColorStyleAdvancedControls();
    }
    state.videoProbeInfoByPath = {};
    state.videoProbeInfo = null;
    if (state.mediaType === "video" && state.operationId === "extract_audio") {
      initParams();
    }
    void refreshVideoProbeInfo();
    void refreshImageProbeInfo();
    void refreshExtractAudioProbeInfo();
    renderAll();
    if (state.mediaType === "audio" && state.operationId === "add_metadata") {
      maybeShowAddMetadataCompatibilityNotice();
    }
    if (files.length > 1 && !(state.mediaType === "audio" && state.operationId === "add_metadata")) {
      showStatusMessageI18n("runtime.crop.queueResetAfterFiles", {}, 3500);
    }
  } catch (error) {
    showStatusMessage(error && error.message ? error.message : t("runtime.files.pickFailed"), 0);
  }
});

els.btnOutputDir.addEventListener("click", async () => {
  try {
    const selectionVersion = state.outputSelectionVersion;
    const selectedDir = await nativeApi.selectOutputDir({
      language: getLanguage()
    });
    if (selectionVersion !== state.outputSelectionVersion) {
      return;
    }
    if (!selectedDir) return;

    state.outputSelectionVersion += 1;
    resetStatusAfterUserChange();
    state.outputDir = selectedDir;
    renderAll();
  } catch (error) {
    showStatusMessage(error && error.message ? error.message : t("runtime.output.pickFolderFailed"), 0);
  }
});

els.cpuLimitSelect.addEventListener("change", (event) => {
  if (state.running) {
    event.target.value = String(state.cpuLimitPercent);
    return;
  }

  state.cpuLimitPercent = normalizeCpuLimitPercent(event.target.value);
  event.target.value = String(state.cpuLimitPercent);
});

els.languageSelect?.addEventListener("change", () => {
  setLanguage(els.languageSelect.value);
  syncLanguageSelect();
  renderAll();
});
els.paramsHelpBtn.addEventListener("click", openHelpModal);
els.paramsResetBtn.addEventListener("click", resetCurrentOperationSettings);
els.startBtn.addEventListener("click", runTranscode);
els.helpModalClose.addEventListener("click", closeHelpModal);
els.helpModal.addEventListener("click", (event) => {
  if (event.target === els.helpModal) {
    closeHelpModal();
  }
});
els.cropModalConfirm.addEventListener("click", confirmCropModal);
els.cropModalCancel.addEventListener("click", cancelCropModal);
els.cropModalClose.addEventListener("click", cancelCropModal);
els.cropModal.addEventListener("click", (event) => {
  if (event.target === els.cropModal) {
    cancelCropModal();
  }
});
els.cropQueueModalClose.addEventListener("click", closeCropQueueModal);
els.cropQueueModalCloseSecondary.addEventListener("click", closeCropQueueModal);
els.cropQueueCropNext.addEventListener("click", openNextCropFromQueue);
els.cropQueueModal.addEventListener("click", (event) => {
  if (event.target === els.cropQueueModal) {
    closeCropQueueModal();
  }
});
els.metadataCoverModalClose.addEventListener("click", () => closeMetadataCoverModal(false));
els.metadataCoverModalCancel.addEventListener("click", () => closeMetadataCoverModal(false));
els.metadataCoverModalSave.addEventListener("click", () => closeMetadataCoverModal(true, true));
els.metadataCoverModal.addEventListener("click", (event) => {
  if (event.target === els.metadataCoverModal) {
    closeMetadataCoverModal(false);
  }
});
els.metadataCoverList.addEventListener("click", async (event) => {
  const selectButton = event.target.closest("[data-metadata-cover-select]");
  const removeButton = event.target.closest("[data-metadata-cover-remove]");
  const inheritButton = event.target.closest("[data-metadata-cover-inherit]");

  const filePath = selectButton?.dataset.metadataCoverSelect
    || removeButton?.dataset.metadataCoverRemove
    || inheritButton?.dataset.metadataCoverInherit;

  if (!filePath || !metadataCoverModalOpen) {
    return;
  }
  clearMetadataModalError();

  if (removeButton) {
    state.metadataCoverDraft = {
      ...state.metadataCoverDraft,
      [filePath]: {
        ...(state.metadataCoverDraft[filePath] || {}),
        coverMode: "remove",
        coverPath: ""
      }
    };
    renderMetadataCoverModal();
    return;
  }

  if (inheritButton) {
    state.metadataCoverDraft = {
      ...state.metadataCoverDraft,
      [filePath]: {
        ...(state.metadataCoverDraft[filePath] || {}),
        coverMode: "inherit",
        coverPath: ""
      }
    };
    renderMetadataCoverModal();
    return;
  }

  if (selectButton) {
    try {
      const selectedPath = await nativeApi.selectSupportFile({
        title: t("runtime.metadata.selectCoverDialogTitle"),
        accept: "image/*",
        language: getLanguage(),
        mediaType: "image"
      });
      if (!selectedPath) {
        return;
      }
      state.metadataCoverDraft = {
        ...state.metadataCoverDraft,
        [filePath]: {
          ...(state.metadataCoverDraft[filePath] || {}),
          coverMode: "replace",
          coverPath: selectedPath
        }
      };
      renderMetadataCoverModal();
    } catch (error) {
      showMetadataModalError(error && error.message ? error.message : t("runtime.metadata.chooseCoverFailed"));
    }
  }
});
els.metadataCoverList.addEventListener("input", (event) => {
  const input = event.target.closest("[data-metadata-file][data-metadata-field]");
  if (!input || !metadataCoverModalOpen) {
    return;
  }
  clearMetadataModalError();

  const filePath = input.dataset.metadataFile;
  const fieldKey = input.dataset.metadataField;
  let nextValue = input.value;
  if (fieldKey === "metadataReleaseDate") {
    const sanitizedValue = sanitizeDigitsOnlyInput(nextValue);
    if (sanitizedValue !== nextValue) {
      input.value = sanitizedValue;
      setMetadataModalFieldError(filePath, fieldKey, t("runtime.metadata.digitsOnly"));
    } else {
      setMetadataModalFieldError(filePath, fieldKey, "");
    }
    nextValue = sanitizedValue;
    const errorElement = input.parentElement?.querySelector(".metadata-cover-field__error");
    if (errorElement) {
      errorElement.textContent = getMetadataModalFieldError(filePath, fieldKey);
    }
  }

  state.metadataCoverDraft = {
    ...state.metadataCoverDraft,
    [filePath]: {
      ...(state.metadataCoverDraft[filePath] || {}),
      [fieldKey]: nextValue
    }
  };
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && helpModalOpen) {
    closeHelpModal();
  } else if (event.key === "Escape" && cropModalState) {
    cancelCropModal();
  } else if (event.key === "Escape" && cropQueueOpen) {
    closeCropQueueModal();
  } else if (event.key === "Escape" && metadataCoverModalOpen) {
    closeMetadataCoverModal(false);
  }
});
els.statusNoticeCancel.addEventListener("click", () => {
  if (!pendingNoticeState) {
    clearStatusNotice();
    return;
  }

  if (pendingNoticeState.mode === "choice" && typeof pendingNoticeState.onPrimary === "function") {
    pendingNoticeState.onPrimary();
    return;
  }

  if (pendingNoticeState.mode === "input" && typeof pendingNoticeState.onCancel === "function") {
    pendingNoticeState.onCancel();
    return;
  }

  clearStatusNotice();
});
els.statusNoticeInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter" && pendingNoticeState?.mode === "input") {
    event.preventDefault();
    if (typeof pendingNoticeState.onConfirm === "function") {
      pendingNoticeState.onConfirm();
    }
  }
});
els.statusNoticeConfirm.addEventListener("click", () => {
  if (!pendingNoticeState) {
    return;
  }

  if ((pendingNoticeState.mode === "confirm" || pendingNoticeState.mode === "input") && typeof pendingNoticeState.onConfirm === "function") {
    pendingNoticeState.onConfirm();
    return;
  }

  if (pendingNoticeState.mode === "choice" && typeof pendingNoticeState.onSecondary === "function") {
    pendingNoticeState.onSecondary();
  }
});
document.addEventListener("click", () => {
  closeCustomSelects();
});
window.addEventListener("resize", () => {
  positionCustomSelectMenu(openCustomSelect);
});
document.addEventListener(
  "scroll",
  () => {
    positionCustomSelectMenu(openCustomSelect);
  },
  true
);
nativeApi.onTranscodeProgress(updateProgressFromNative);

initParams();
syncVideoCodecSelection();
syncImageResizePresetSelection();
applyDetectedVideoBitrate();
syncLanguageSelect();
renderAll();
setProgress(0, getRuntimeStatusText("ready"), { key: "runtime.status.ready" });
