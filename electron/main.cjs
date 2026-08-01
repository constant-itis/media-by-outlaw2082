const { app, BrowserWindow, dialog, ipcMain, nativeImage, screen, session } = require("electron");
const ffmpegPathFromPackage = require("ffmpeg-static");
const ffmpegProbeStatic = require("ffmpeg-ffprobe-static");
const { spawn } = require("node:child_process");
const path = require("node:path");
const os = require("node:os");
const { randomUUID } = require("node:crypto");
const { pathToFileURL } = require("node:url");
const fsSync = require("node:fs");
const fs = require("node:fs/promises");
const { normalizeMainLanguage, tMain } = require("./main-i18n.cjs");
const { assertPlainObject, validateBatchPaths, validateOutputDirectory, validateProbePayload } = require("./ipc-validation.cjs");

const appRoot = path.resolve(__dirname, "..");
const sharedConfigUrl = pathToFileURL(path.join(appRoot, "src/shared/ffmpeg-config.js")).href;
const MAX_STDERR_BUFFER_CHARS = 64 * 1024;
const DEFAULT_WINDOW_SIZE = { width: 1440, height: 900 };
const MIN_READABLE_WINDOW_SIZE = { width: 920, height: 680 };
const WINDOW_SCREEN_MARGIN = 16;
const SILENT_AUDIO_MAX_VOLUME_DB = -60;
const MIN_REASONABLE_AUDIO_BITRATE = 16_000;
const CPU_LIMIT_OPTIONS = new Set([10, 20, 30, 40, 50, 60, 70, 80, 90, 100]);
const isLayoutSmoke = process.argv.includes("--layout-smoke");
const appIconPath = path.join(appRoot, "ico.png");

if (process.platform === "win32") {
  app.setAppUserModelId("com.outlaw2082.media");
}

async function loadSharedConfig() {
  return import(sharedConfigUrl);
}

function parseTimeToSeconds(value) {
  if (!value) return null;
  const match = String(value).trim().match(/^(\d+):(\d{2}):(\d{2})(?:\.(\d+))?$/);
  if (!match) return null;

  const [, hours, minutes, seconds, fraction = "0"] = match;
  return (Number(hours) * 3600) + (Number(minutes) * 60) + Number(seconds) + Number(`0.${fraction}`);
}

function parseDurationFromStderr(stderr) {
  const match = stderr.match(/Duration:\s*(\d+:\d{2}:\d{2}(?:\.\d+)?)/);
  return match ? parseTimeToSeconds(match[1]) : null;
}

function parseProgressTime(stderrChunk) {
  const matches = stderrChunk.match(/time=(\d+:\d{2}:\d{2}(?:\.\d+)?)/g);
  if (!matches || matches.length === 0) return null;

  const lastMatch = matches[matches.length - 1].match(/time=(\d+:\d{2}:\d{2}(?:\.\d+)?)/);
  return lastMatch ? parseTimeToSeconds(lastMatch[1]) : null;
}

function parseVideoDimensions(stderrText) {
  const match = stderrText.match(/Video:.*?(\d{2,5})x(\d{2,5})(?:[\s,[]|$)/);
  if (!match) {
    return null;
  }

  return {
    width: Number(match[1]),
    height: Number(match[2])
  };
}

function parseVideoBitrateKbps(stderrText) {
  const videoStreamLine = stderrText
    .split(/\r?\n/)
    .find((line) => /Stream #\d+:\d+.*Video:/i.test(line));
  const videoMatch = videoStreamLine?.match(/,\s*(\d+(?:\.\d+)?)\s*kb\/s(?:,|\s|$)/i);
  const fallbackMatch = stderrText.match(/bitrate:\s*(\d+(?:\.\d+)?)\s*kb\/s/i);
  const parsed = Number(videoMatch?.[1] || fallbackMatch?.[1]);

  return Number.isFinite(parsed) && parsed > 0 ? Math.round(parsed) : null;
}

function parseHasAudioStream(stderrText) {
  return /Stream #\d+:\d+.*Audio:/i.test(stderrText);
}

function isImagePath(inputPath) {
  return [".jpg", ".jpeg", ".png", ".webp", ".bmp", ".gif", ".tif", ".tiff"].includes(path.extname(inputPath).toLowerCase());
}

function readExifUInt16(buffer, offset, littleEndian) {
  return littleEndian ? buffer.readUInt16LE(offset) : buffer.readUInt16BE(offset);
}

function readExifUInt32(buffer, offset, littleEndian) {
  return littleEndian ? buffer.readUInt32LE(offset) : buffer.readUInt32BE(offset);
}

function parseTiffExifOrientation(buffer, tiffStart, tiffEnd) {
  if (tiffStart < 0 || tiffStart + 8 > tiffEnd) {
    return null;
  }

  const byteOrder = buffer.toString("ascii", tiffStart, tiffStart + 2);
  const littleEndian = byteOrder === "II";
  if (!littleEndian && byteOrder !== "MM") {
    return null;
  }

  if (readExifUInt16(buffer, tiffStart + 2, littleEndian) !== 42) {
    return null;
  }

  const ifdOffset = readExifUInt32(buffer, tiffStart + 4, littleEndian);
  const ifdStart = tiffStart + ifdOffset;
  if (ifdStart < tiffStart || ifdStart + 2 > tiffEnd) {
    return null;
  }

  const entryCount = readExifUInt16(buffer, ifdStart, littleEndian);
  for (let index = 0; index < entryCount; index += 1) {
    const entryOffset = ifdStart + 2 + index * 12;
    if (entryOffset + 12 > tiffEnd) {
      return null;
    }

    const tag = readExifUInt16(buffer, entryOffset, littleEndian);
    if (tag !== 0x0112) {
      continue;
    }

    const type = readExifUInt16(buffer, entryOffset + 2, littleEndian);
    const count = readExifUInt32(buffer, entryOffset + 4, littleEndian);
    if (type !== 3 || count < 1) {
      return null;
    }

    const orientation = readExifUInt16(buffer, entryOffset + 8, littleEndian);
    return orientation >= 1 && orientation <= 8 ? orientation : null;
  }

  return null;
}

function parseJpegExifOrientation(buffer) {
  if (buffer.length < 4 || buffer[0] !== 0xff || buffer[1] !== 0xd8) {
    return null;
  }

  let offset = 2;
  while (offset + 4 <= buffer.length) {
    if (buffer[offset] !== 0xff) {
      return null;
    }

    const marker = buffer[offset + 1];
    if (marker === 0xda || marker === 0xd9) {
      return null;
    }

    const segmentLength = buffer.readUInt16BE(offset + 2);
    const segmentStart = offset + 4;
    const segmentEnd = offset + 2 + segmentLength;
    if (segmentLength < 2 || segmentEnd > buffer.length) {
      return null;
    }

    if (
      marker === 0xe1 &&
      segmentStart + 6 <= segmentEnd &&
      buffer.toString("ascii", segmentStart, segmentStart + 6) === "Exif\0\0"
    ) {
      return parseTiffExifOrientation(buffer, segmentStart + 6, segmentEnd);
    }

    offset = segmentEnd;
  }

  return null;
}

async function readImageExifOrientation(inputPath) {
  const extension = path.extname(inputPath).toLowerCase();
  if (![".jpg", ".jpeg", ".tif", ".tiff"].includes(extension)) {
    return null;
  }

  const handle = await fs.open(inputPath, "r");
  try {
    const buffer = Buffer.alloc(256 * 1024);
    const { bytesRead } = await handle.read(buffer, 0, buffer.length, 0);
    const header = buffer.subarray(0, bytesRead);
    if (extension === ".jpg" || extension === ".jpeg") {
      return parseJpegExifOrientation(header);
    }

    return parseTiffExifOrientation(header, 0, header.length);
  } catch {
    return null;
  } finally {
    await handle.close();
  }
}

function shouldSwapImageDimensionsForOrientation(orientation) {
  return orientation >= 5 && orientation <= 8;
}

function getAudioCodecFromCommandArgs(commandArgs) {
  const normalizedArgs = Array.isArray(commandArgs)
    ? commandArgs.map((arg) => String(arg || "").toLowerCase())
    : [];

  const codecIndex = normalizedArgs.findIndex((arg) => arg === "-c:a");
  if (codecIndex < 0 || codecIndex + 1 >= normalizedArgs.length) {
    return "";
  }

  return normalizedArgs[codecIndex + 1];
}

function getAudioSampleRateFromCommandArgs(commandArgs) {
  const normalizedArgs = Array.isArray(commandArgs)
    ? commandArgs.map((arg) => String(arg || "").toLowerCase())
    : [];
  const sampleRateIndex = normalizedArgs.lastIndexOf("-ar");
  if (sampleRateIndex < 0 || sampleRateIndex + 1 >= normalizedArgs.length) {
    return "";
  }

  return normalizedArgs[sampleRateIndex + 1];
}

function getAudioFormatFromOutputPath(outputPath) {
  return String(path.extname(outputPath) || "").replace(/^\./, "").toLowerCase();
}

function getAudioSampleRateValidationMessage(validateOutputSampleRateForAudioFormat, commandArgs, outputPath, language = "pl") {
  const codecName = getAudioCodecFromCommandArgs(commandArgs);
  const sampleRate = getAudioSampleRateFromCommandArgs(commandArgs);
  if (!sampleRate) {
    return null;
  }

  return validateOutputSampleRateForAudioFormat(getAudioFormatFromOutputPath(outputPath), sampleRate, codecName, { language });
}

function applyMetadataPreservationPolicy(commandArgs, { preserveSourceMetadata = true } = {}) {
  if (!Array.isArray(commandArgs) || commandArgs.length === 0) {
    return commandArgs;
  }

  const outputPath = commandArgs[commandArgs.length - 1];
  if (typeof outputPath !== "string" || !outputPath.trim()) {
    return commandArgs;
  }

  const argsWithoutOutput = commandArgs.slice(0, -1);
  const hasMapMetadata = argsWithoutOutput.some((arg) => String(arg || "").toLowerCase() === "-map_metadata");
  const hasMapChapters = argsWithoutOutput.some((arg) => String(arg || "").toLowerCase() === "-map_chapters");
  const hasFflags = argsWithoutOutput.some((arg) => String(arg || "").toLowerCase() === "-fflags");
  const hasAudioFlags = argsWithoutOutput.some((arg) => String(arg || "").toLowerCase() === "-flags:a");
  const hasVideoFlags = argsWithoutOutput.some((arg) => String(arg || "").toLowerCase() === "-flags:v");
  const extraArgs = [];

  if (preserveSourceMetadata && !hasMapMetadata) {
    extraArgs.push("-map_metadata", "0");
  }
  if (preserveSourceMetadata && !hasMapChapters) {
    extraArgs.push("-map_chapters", "0");
  }
  if (!hasFflags) {
    extraArgs.push("-fflags", "+bitexact");
  }
  if (!hasAudioFlags) {
    extraArgs.push("-flags:a", "+bitexact");
  }
  if (!hasVideoFlags) {
    extraArgs.push("-flags:v", "+bitexact");
  }

  extraArgs.push(
    "-metadata", "encoder=",
    "-metadata:s:a:0", "encoder=",
    "-metadata:s:v:0", "encoder="
  );

  return argsWithoutOutput.concat(extraArgs, outputPath);
}

function getOutputExtension(filePath) {
  return path.extname(String(filePath || "")).toLowerCase();
}

function getArtworkPreservationConfig(outputPath) {
  const extension = getOutputExtension(outputPath);
  if (extension === ".mp3") {
    return {
      codecArgs: ["-c:v", "mjpeg"],
      extraArgs: ["-id3v2_version", "3"]
    };
  }
  if (extension === ".flac" || extension === ".m4a") {
    return {
      codecArgs: ["-c:v", "copy"],
      extraArgs: []
    };
  }

  return null;
}

function hasCommandFlag(args, flag) {
  const normalizedFlag = String(flag || "").toLowerCase();
  return args.some((arg) => String(arg || "").toLowerCase() === normalizedFlag);
}

function applyEmbeddedArtworkPreservation(commandArgs, artworkInfo) {
  if (!Array.isArray(commandArgs) || commandArgs.length === 0 || !artworkInfo) {
    return commandArgs;
  }

  const outputPath = commandArgs[commandArgs.length - 1];
  const artworkConfig = getArtworkPreservationConfig(outputPath);
  if (!artworkConfig) {
    return commandArgs;
  }

  const argsWithoutOutput = commandArgs.slice(0, -1);
  const artworkMapArg = `0:${artworkInfo.streamIndex}?`;
  const hasArtworkMap = argsWithoutOutput.some((arg) => String(arg || "") === artworkMapArg);
  if (hasArtworkMap || hasCommandFlag(argsWithoutOutput, "-c:v")) {
    return commandArgs;
  }

  return argsWithoutOutput.concat(
    [
      "-map", artworkMapArg,
      ...artworkConfig.codecArgs,
      "-disposition:v:0", "attached_pic",
      ...artworkConfig.extraArgs
    ],
    outputPath
  );
}

async function probeImageFile(inputPath) {
  const image = nativeImage.createFromPath(inputPath);
  if (image.isEmpty()) {
    return null;
  }

  const size = image.getSize();
  if (!size.width || !size.height) {
    return null;
  }

  let width = size.width;
  let height = size.height;
  const orientation = await readImageExifOrientation(inputPath);
  if (shouldSwapImageDimensionsForOrientation(orientation)) {
    [width, height] = [height, width];
  }

  return {
    path: inputPath,
    width,
    height,
    orientation: orientation || null
  };
}

function trimStderrBuffer(stderrText) {
  if (stderrText.length <= MAX_STDERR_BUFFER_CHARS) {
    return stderrText;
  }

  return stderrText.slice(-MAX_STDERR_BUFFER_CHARS);
}

function buildDialogFilters(accept, language = "pl") {
  if (!ensureNonEmptyString(accept)) {
    return [];
  }

  if (accept === "image/*") {
    return [{ name: tMain(language, "dialogs.filters.images"), extensions: ["png", "jpg", "jpeg", "webp", "bmp", "gif"] }];
  }

  if (accept.startsWith(".")) {
    const extensions = accept
      .split(",")
      .map((item) => item.trim().replace(/^\./, ""))
      .filter(Boolean);
    return [{ name: tMain(language, "dialogs.filters.allowedFiles"), extensions }];
  }

  return [];
}

function ensureNonEmptyString(value) {
  return typeof value === "string" && value.trim().length > 0;
}

function getDefaultInputDir(mediaType) {
  const fallbackByType = {
    video: path.join(os.homedir(), "Videos"),
    audio: path.join(os.homedir(), "Music"),
    image: path.join(os.homedir(), "Pictures")
  };

  const appPathByType = {
    video: "videos",
    audio: "music",
    image: "pictures"
  };

  const appPathName = appPathByType[mediaType];
  let candidate = null;

  try {
    if (appPathName) {
      candidate = app.getPath(appPathName);
    }
  } catch {
    candidate = null;
  }

  if (!candidate) {
    candidate = fallbackByType[mediaType];
  }

  if (candidate && fsSync.existsSync(candidate)) {
    return candidate;
  }

  return undefined;
}

function clampNumber(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function getInitialWindowSize() {
  const display = screen.getDisplayNearestPoint(screen.getCursorScreenPoint());
  const workArea = display.workAreaSize;
  const maxWidth = Math.max(640, workArea.width - WINDOW_SCREEN_MARGIN);
  const maxHeight = Math.max(520, workArea.height - WINDOW_SCREEN_MARGIN);

  return {
    width: Math.round(clampNumber(DEFAULT_WINDOW_SIZE.width, Math.min(MIN_READABLE_WINDOW_SIZE.width, maxWidth), maxWidth)),
    height: Math.round(clampNumber(DEFAULT_WINDOW_SIZE.height, Math.min(MIN_READABLE_WINDOW_SIZE.height, maxHeight), maxHeight))
  };
}

function validateBatchPayload(payload) {
  validateBatchPaths(payload);
  const language = normalizeMainLanguage(payload?.language);

  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
    throw new Error(tMain(language, "main.errors.invalidJobPayload"));
  }

  if (!ensureNonEmptyString(payload.mediaType)) {
    throw new Error(tMain(language, "main.errors.invalidMediaType"));
  }

  if (!ensureNonEmptyString(payload.operationId)) {
    throw new Error(tMain(language, "main.errors.invalidOperation"));
  }

  if (!Array.isArray(payload.inputPaths) || payload.inputPaths.length === 0) {
    throw new Error(tMain(language, "main.errors.emptyInputList"));
  }

  if (payload.inputPaths.some((inputPath) => !ensureNonEmptyString(inputPath))) {
    throw new Error(tMain(language, "main.errors.invalidInputPaths"));
  }

  if (!ensureNonEmptyString(payload.outputDir)) {
    throw new Error(tMain(language, "main.errors.missingOutputDir"));
  }

  if (
    payload.extraInputPaths != null &&
    (typeof payload.extraInputPaths !== "object" || Array.isArray(payload.extraInputPaths))
  ) {
    throw new Error(tMain(language, "main.errors.invalidExtraInputs"));
  }

  if (
    payload.outputNameOverrides != null &&
    (typeof payload.outputNameOverrides !== "object" || Array.isArray(payload.outputNameOverrides))
  ) {
    throw new Error(tMain(language, "main.errors.invalidOutputNameOverrides"));
  }

  if (
    payload.inputMediaInfoByPath != null &&
    (typeof payload.inputMediaInfoByPath !== "object" || Array.isArray(payload.inputMediaInfoByPath))
  ) {
    throw new Error(tMain(language, "main.errors.invalidInputMediaInfo"));
  }

  if (!CPU_LIMIT_OPTIONS.has(Number(payload.cpuLimitPercent ?? 100))) {
    throw new Error(tMain(language, "main.errors.invalidCpuLimit"));
  }
}

// Packaged ffmpeg/ffprobe binaries carry a ".exe" suffix on Windows only, and
// the ffmpeg null sink is "NUL" on Windows but "/dev/null" elsewhere.
const TOOL_BINARY_EXTENSION = process.platform === "win32" ? ".exe" : "";
const NULL_DEVICE = process.platform === "win32" ? "NUL" : "/dev/null";

function resolveFfmpegPath(language = "pl") {
  if (!ffmpegPathFromPackage) {
    throw new Error(tMain(language, "main.errors.processingModuleMissing"));
  }

  if (!app.isPackaged) {
    return ffmpegPathFromPackage;
  }

  return resolvePackagedToolPath(`ffmpeg${TOOL_BINARY_EXTENSION}`, "ffmpeg-static", ffmpegPathFromPackage);
}

function resolveFfprobePath(language = "pl") {
  const ffprobePathFromPackage = ffmpegProbeStatic?.ffprobePath;
  if (!ffprobePathFromPackage) {
    throw new Error(tMain(language, "main.errors.audioAnalysisModuleMissing"));
  }

  if (!app.isPackaged) {
    return ffprobePathFromPackage;
  }

  return resolvePackagedToolPath(`ffprobe${TOOL_BINARY_EXTENSION}`, "ffmpeg-ffprobe-static", ffprobePathFromPackage);
}

function resolvePackagedToolPath(binaryName, packageDir, packagePath) {
  const candidates = [
    path.join(process.resourcesPath, "bin", binaryName),
    path.join(
      process.resourcesPath,
      "app.asar.unpacked",
      "node_modules",
      packageDir,
      path.basename(packagePath)
    )
  ];

  return candidates.find((candidate) => fsSync.existsSync(candidate)) || candidates[0];
}

function createWindow() {
  const initialSize = getInitialWindowSize();
  const window = new BrowserWindow({
    width: initialSize.width,
    height: initialSize.height,
    useContentSize: true,
    minWidth: initialSize.width,
    minHeight: initialSize.height,
    resizable: false,
    maximizable: false,
    fullscreenable: false,
    center: true,
    backgroundColor: "#0b0d14",
    autoHideMenuBar: true,
    icon: appIconPath,
    webPreferences: {
      preload: path.join(__dirname, "preload.cjs"),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      webSecurity: true,
      allowRunningInsecureContent: false,
      webviewTag: false
    }
  });

  window.webContents.setWindowOpenHandler(() => ({ action: "deny" }));
  window.webContents.on("will-navigate", (event, navigationUrl) => {
    if (navigationUrl !== window.webContents.getURL()) event.preventDefault();
  });
  window.loadFile(path.join(appRoot, "index.html"));
  return window;
}

function normalizeCpuLimitPercent(value) {
  const parsed = Number(value);
  return CPU_LIMIT_OPTIONS.has(parsed) ? parsed : 100;
}

function getFfmpegProcessPriority(cpuLimitPercent) {
  if (cpuLimitPercent <= 30) {
    return os.constants.priority.PRIORITY_LOW;
  }

  if (cpuLimitPercent <= 70) {
    return os.constants.priority.PRIORITY_BELOW_NORMAL;
  }

  return os.constants.priority.PRIORITY_NORMAL;
}

function buildFfmpegRuntimeArgs(baseArgs, cpuLimitPercent) {
  const normalizedCpuLimit = normalizeCpuLimitPercent(cpuLimitPercent);
  if (normalizedCpuLimit === 100) {
    return [...baseArgs];
  }

  const cpuCount = Math.max(1, os.cpus()?.length || 1);
  const threadCount = cpuCount === 1
    ? 1
    : Math.max(1, Math.min(cpuCount - 1, Math.floor((cpuCount * normalizedCpuLimit) / 100)));

  return ["-threads", String(threadCount), ...baseArgs];
}

function runFfmpegProcess(ffmpegPath, commandArgs, progressCallback, cpuLimitPercent = 100, language = "pl") {
  return new Promise((resolve, reject) => {
    const normalizedCpuLimit = normalizeCpuLimitPercent(cpuLimitPercent);
    const child = spawn(ffmpegPath, buildFfmpegRuntimeArgs(commandArgs, normalizedCpuLimit), {
      windowsHide: true,
      stdio: ["ignore", "ignore", "pipe"]
    });

    if (normalizedCpuLimit < 100) {
      try {
        os.setPriority(child.pid, getFfmpegProcessPriority(normalizedCpuLimit));
      } catch {
        // Ignore priority changes if the OS rejects them.
      }
    }

    let stderr = "";
    let inputDurationSeconds = null;
    let lastProgressSeconds = 0;

    child.stderr.on("data", (chunk) => {
      const chunkText = chunk.toString();
      stderr = trimStderrBuffer(stderr + chunkText);

      if (inputDurationSeconds == null) {
        inputDurationSeconds = parseDurationFromStderr(stderr);
      }

      const progressSeconds = parseProgressTime(chunkText);
      if (progressSeconds != null) {
        lastProgressSeconds = progressSeconds;
      }

      if (typeof progressCallback === "function") {
        progressCallback({
          inputDurationSeconds,
          progressSeconds: lastProgressSeconds
        });
      }
    });

    child.on("error", reject);
    child.on("close", (code) => {
      if (code === 0) {
        resolve();
        return;
      }

      const tail = stderr.trim().split(/\r?\n/).slice(-8).join("\n");
      reject(new Error(tail || tMain(language, "main.results.ffmpeg.exitedWithCode", { code })));
    });
  });
}

function runFfmpegAnalysis(ffmpegPath, commandArgs, language = "pl") {
  return new Promise((resolve, reject) => {
    const child = spawn(ffmpegPath, commandArgs, {
      windowsHide: true,
      stdio: ["ignore", "ignore", "pipe"]
    });

    let stderr = "";

    child.stderr.on("data", (chunk) => {
      stderr = trimStderrBuffer(stderr + chunk.toString());
    });

    child.on("error", reject);
    child.on("close", (code) => {
      if (code !== 0) {
        const tail = stderr.trim().split(/\r?\n/).slice(-8).join("\n");
        reject(new Error(tail || tMain(language, "main.errors.audioAnalyzeFailed")));
        return;
      }

      resolve(stderr);
    });
  });
}

function parseMaxVolumeDb(stderrText) {
  const match = stderrText.match(/max_volume:\s*(-?inf|-?\d+(?:\.\d+)?)\s*dB/i);
  if (!match) {
    return null;
  }

  return match[1].toLowerCase() === "-inf" ? Number.NEGATIVE_INFINITY : Number(match[1]);
}

async function analyzeAudioStreamActivity(ffmpegPath, globalArgs, inputPath, streamIndex, language = "pl") {
  const stderr = await runFfmpegAnalysis(ffmpegPath, [
    ...globalArgs,
    "-i", inputPath,
    "-map", `0:a:${streamIndex}`,
    "-vn",
    "-af", "volumedetect",
    "-f", "null",
    NULL_DEVICE
  ], language);
  const maxVolumeDb = parseMaxVolumeDb(stderr);
  const hasAudibleSignal = Number.isFinite(maxVolumeDb) && maxVolumeDb > SILENT_AUDIO_MAX_VOLUME_DB;

  return {
    maxVolumeDb,
    hasAudibleSignal
  };
}

function runFfprobeJson(ffprobePath, inputPath, language = "pl") {
  return new Promise((resolve, reject) => {
    const child = spawn(ffprobePath, [
      "-v", "error",
      "-show_entries", "stream=index,codec_type,codec_name,profile,pix_fmt,bit_rate,duration,avg_frame_rate,r_frame_rate,width,height,sample_rate,channels,channel_layout:stream_disposition=attached_pic:stream_tags=language,DURATION:format=bit_rate,duration",
      "-of", "json",
      inputPath
    ], {
      windowsHide: true,
      stdio: ["ignore", "pipe", "pipe"]
    });

    let stdout = "";
    let stderr = "";

    child.stdout.on("data", (chunk) => {
      stdout += chunk.toString();
    });
    child.stderr.on("data", (chunk) => {
      stderr = trimStderrBuffer(stderr + chunk.toString());
    });
    child.on("error", reject);
    child.on("close", (code) => {
      if (code !== 0) {
        reject(new Error(stderr.trim() || tMain(language, "main.errors.audioTracksAnalyzeFailed")));
        return;
      }

      try {
        resolve(JSON.parse(stdout || "{}"));
      } catch {
        reject(new Error(tMain(language, "main.errors.audioAnalyzeDataReadFailed")));
      }
    });
  });
}

function runFfprobeText(ffprobePath, args, language = "pl") {
  return new Promise((resolve, reject) => {
    const child = spawn(ffprobePath, args, {
      windowsHide: true,
      stdio: ["ignore", "pipe", "pipe"]
    });

    let stdout = "";
    let stderr = "";

    child.stdout.on("data", (chunk) => {
      stdout += chunk.toString();
    });
    child.stderr.on("data", (chunk) => {
      stderr = trimStderrBuffer(stderr + chunk.toString());
    });
    child.on("error", reject);
    child.on("close", (code) => {
      if (code !== 0) {
        reject(new Error(stderr.trim() || tMain(language, "main.errors.audioBitrateAnalyzeFailed")));
        return;
      }

      resolve(stdout);
    });
  });
}

function parseProbeDurationValue(value) {
  if (value == null) {
    return null;
  }

  const directNumber = Number(value);
  if (Number.isFinite(directNumber) && directNumber > 0) {
    return directNumber;
  }

  const match = String(value).match(/^(\d+):(\d{2}):(\d{2})(?:\.(\d+))?$/);
  if (!match) {
    return null;
  }

  const [, hours, minutes, seconds, fraction = "0"] = match;
  return (Number(hours) * 3600) + (Number(minutes) * 60) + Number(seconds) + Number(`0.${fraction}`);
}

function getProbeDurationSeconds(stream, formatDuration) {
  const rawDuration = parseProbeDurationValue(stream.duration) ||
    parseProbeDurationValue(stream.tags?.DURATION) ||
    parseProbeDurationValue(formatDuration);
  return Number.isFinite(rawDuration) && rawDuration > 0 ? rawDuration : null;
}

async function estimateAudioStreamBitrate(ffprobePath, inputPath, audioIndex, durationSeconds, language = "pl") {
  const packetJson = await runFfprobeText(ffprobePath, [
    "-v", "error",
    "-select_streams", `a:${audioIndex}`,
    "-show_entries", "packet=size,pts_time,dts_time,duration_time",
    "-of", "json",
    inputPath
  ], language);
  const parsed = JSON.parse(packetJson || "{}");
  const packets = Array.isArray(parsed.packets) ? parsed.packets : [];
  let firstTime = null;
  let lastTime = null;
  let packetBytes = 0;

  for (const packet of packets) {
    const packetSize = Number(packet.size);
    if (Number.isFinite(packetSize) && packetSize > 0) {
      packetBytes += packetSize;
    }

    const startTime = Number(packet.pts_time ?? packet.dts_time);
    const packetDuration = Number(packet.duration_time) || 0;
    if (Number.isFinite(startTime)) {
      firstTime = firstTime == null ? startTime : Math.min(firstTime, startTime);
      lastTime = lastTime == null ? startTime + packetDuration : Math.max(lastTime, startTime + packetDuration);
    }
  }

  if (packetBytes <= 0) {
    return null;
  }

  const packetDurationSeconds = firstTime != null && lastTime != null && lastTime > firstTime
    ? lastTime - firstTime
    : null;
  const effectiveDuration = packetDurationSeconds || durationSeconds;
  if (!effectiveDuration) {
    return null;
  }

  return Math.round((packetBytes * 8) / effectiveDuration);
}

function normalizeAudioBitrate(bitRate) {
  const numericBitRate = Number(bitRate);
  if (!Number.isFinite(numericBitRate) || numericBitRate <= 0) {
    return null;
  }

  const kbps = numericBitRate / 1000;
  const commonKbps = [24, 32, 48, 64, 80, 96, 112, 128, 160, 192, 224, 256, 320, 384, 512];
  const closest = commonKbps.reduce((best, current) => (
    Math.abs(current - kbps) < Math.abs(best - kbps) ? current : best
  ), commonKbps[0]);

  if (Math.abs(closest - kbps) / closest <= 0.08) {
    return closest * 1000;
  }

  return Math.round(kbps) * 1000;
}

async function probeAudioStreamsForFile(ffprobePath, inputPath, language = "pl") {
  const data = await runFfprobeJson(ffprobePath, inputPath, language);
  const allStreams = Array.isArray(data.streams) ? data.streams : [];
  const rawAudioStreams = allStreams.filter((stream) => stream.codec_type === "audio");
  const hasVideoStream = allStreams.some((stream) => stream.codec_type === "video");
  const formatBitRate = Number(data.format?.bit_rate) || null;
  const formatDuration = Number(data.format?.duration) || null;
  const audioStreams = [];

  for (let audioIndex = 0; audioIndex < rawAudioStreams.length; audioIndex += 1) {
    const stream = rawAudioStreams[audioIndex];
    const metadataBitRate = Number(stream.bit_rate) || null;
    const durationSeconds = getProbeDurationSeconds(stream, formatDuration);
    let estimatedBitRate = null;

    try {
      estimatedBitRate = await estimateAudioStreamBitrate(ffprobePath, inputPath, audioIndex, durationSeconds, language);
    } catch {
      estimatedBitRate = null;
    }

    const bitrateCandidates = [
      estimatedBitRate,
      metadataBitRate && metadataBitRate >= MIN_REASONABLE_AUDIO_BITRATE ? metadataBitRate : null,
      !hasVideoStream && rawAudioStreams.length === 1 ? formatBitRate : null
    ].filter((value) => Number.isFinite(value) && value > 0);
    const selectedBitRate = bitrateCandidates.length ? normalizeAudioBitrate(bitrateCandidates[0]) : null;

    audioStreams.push({
      audioIndex,
      codecName: stream.codec_name || "",
      bitRate: selectedBitRate,
      metadataBitRate,
      estimatedBitRate,
      language: stream.tags?.language || ""
    });
  }

  return {
    path: inputPath,
    audioStreams
  };
}

async function probeAttachedPictureStream(ffprobePath, inputPath, language = "pl") {
  const data = await runFfprobeJson(ffprobePath, inputPath, language);
  const allStreams = Array.isArray(data.streams) ? data.streams : [];
  const attachedPictureStream = allStreams.find((stream) => (
    stream.codec_type === "video" &&
    Number(stream?.disposition?.attached_pic) === 1
  ));

  if (!attachedPictureStream || !Number.isInteger(Number(attachedPictureStream.index))) {
    return null;
  }

  return {
    streamIndex: Number(attachedPictureStream.index),
    codecName: String(attachedPictureStream.codec_name || "").toLowerCase()
  };
}

function pickFirstFiniteNumber(...values) {
  for (const value of values) {
    const numericValue = Number(value);
    if (Number.isFinite(numericValue) && numericValue > 0) {
      return numericValue;
    }
  }

  return null;
}

function parseRationalNumber(value) {
  if (typeof value !== "string" || !value.trim()) {
    return null;
  }

  const [numeratorText, denominatorText] = value.split("/", 2);
  const numerator = Number(numeratorText);
  const denominator = Number(denominatorText);
  if (!Number.isFinite(numerator) || !Number.isFinite(denominator) || denominator === 0) {
    return null;
  }

  const result = numerator / denominator;
  return Number.isFinite(result) && result > 0 ? result : null;
}

async function probeVideoMetadataForFile(ffprobePath, inputPath, language = "pl") {
  const data = await runFfprobeJson(ffprobePath, inputPath, language);
  const allStreams = Array.isArray(data.streams) ? data.streams : [];
  const videoStream = allStreams.find((stream) => stream.codec_type === "video") || null;
  const audioStream = allStreams.find((stream) => stream.codec_type === "audio") || null;
  const durationSeconds = pickFirstFiniteNumber(
    videoStream?.duration,
    videoStream?.tags?.DURATION,
    data.format?.duration
  );
  const videoBitrateBits = pickFirstFiniteNumber(videoStream?.bit_rate, data.format?.bit_rate);
  const audioBitrateBits = pickFirstFiniteNumber(audioStream?.bit_rate);
  const totalBitrateBits = pickFirstFiniteNumber(data.format?.bit_rate);
  const width = Number(videoStream?.width) || null;
  const height = Number(videoStream?.height) || null;
  const frameRate = pickFirstFiniteNumber(
    parseRationalNumber(videoStream?.avg_frame_rate),
    parseRationalNumber(videoStream?.r_frame_rate)
  );

  return {
    path: inputPath,
    width,
    height,
    durationSeconds,
    videoBitrateKbps: videoBitrateBits ? Math.round(videoBitrateBits / 1000) : null,
    totalBitrateKbps: totalBitrateBits ? Math.round(totalBitrateBits / 1000) : null,
    frameRate,
    videoCodecName: videoStream?.codec_name || "",
    videoProfile: videoStream?.profile || "",
    pixelFormat: videoStream?.pix_fmt || "",
    hasAudio: Boolean(audioStream),
    audioCodecName: audioStream?.codec_name || "",
    audioBitrateKbps: audioBitrateBits ? Math.round(audioBitrateBits / 1000) : null,
    audioSampleRate: Number(audioStream?.sample_rate) || null,
    audioChannels: Number(audioStream?.channels) || null,
    audioChannelLayout: audioStream?.channel_layout || ""
  };
}

async function assertOutputFile(outputPath, outputFileName, language = "pl") {
  try {
    await fs.access(outputPath);
  } catch {
    throw new Error(tMain(language, "main.results.ffmpeg.outputMissing"));
  }

  return {
    name: outputFileName,
    path: outputPath
  };
}

async function runGifTwoPassNativeJob(ffmpegPath, globalArgs, inputPath, outputPath, outputFileName, params, progressCallback, cpuLimitPercent, language = "pl") {
  const { buildGifPaletteArgs, buildGifOutputArgs } = await loadSharedConfig();
  const tempDir = path.join(os.tmpdir(), "ffmpeg-by-outlaw2082-gif");
  const palettePath = path.join(tempDir, `palette-${process.pid}-${Date.now()}-${randomUUID()}.png`);

  await fs.mkdir(tempDir, { recursive: true });

  try {
    await runFfmpegProcess(
      ffmpegPath,
      [...globalArgs, ...buildGifPaletteArgs(inputPath, palettePath, params)],
      null,
      cpuLimitPercent,
      language
    );
    await runFfmpegProcess(
      ffmpegPath,
      applyMetadataPreservationPolicy([...globalArgs, ...buildGifOutputArgs(inputPath, palettePath, outputPath, params)]),
      (progress) => {
        if (typeof progressCallback === "function") {
          progressCallback({
            outputPath,
            ...progress
          });
        }
      },
      cpuLimitPercent,
      language
    );

    return assertOutputFile(outputPath, outputFileName, language);
  } finally {
    await fs.rm(palettePath, { force: true }).catch(() => {});
  }
}

async function runExtractAudioNativeJob(ffmpegPath, ffprobePath, inputPath, outputDir, params, customBaseName, progressCallback, cpuLimitPercent, language = "pl") {
  const {
    buildExtractAudioArgs,
    buildExtractAudioOutputFileName,
    getExtractAudioFormatConfig,
    getOriginalAudioExtension,
    FFMPEG_GLOBAL_ARGS,
    validateOutputSampleRateForAudioFormat
  } = await loadSharedConfig();
  const probeInfo = await probeAudioStreamsForFile(ffprobePath, inputPath, language);
  const audioStreams = probeInfo.audioStreams || [];

  if (audioStreams.length === 0) {
    return [{
      name: path.basename(inputPath),
      path: inputPath,
      status: "skipped",
      message: tMain(language, "main.results.extractAudio.noAudioTrack")
    }];
  }

  const results = [];
  await fs.mkdir(outputDir, { recursive: true });
  const attachedArtworkInfo = await probeAttachedPictureStream(ffprobePath, inputPath, language).catch(() => null);
  const activeStreams = [];

  for (const stream of audioStreams) {
    let activity;
    try {
      activity = await analyzeAudioStreamActivity(ffmpegPath, FFMPEG_GLOBAL_ARGS, inputPath, stream.audioIndex, language);
    } catch {
      activity = { hasAudibleSignal: true };
    }

    if (!activity.hasAudibleSignal) {
      results.push({
        name: path.basename(inputPath),
        path: inputPath,
        status: "skipped",
        message: tMain(language, "main.results.extractAudio.noAudioTrack")
      });
      continue;
    }

    activeStreams.push(stream);
  }

  for (const stream of activeStreams) {
    const extension = params.extractAudioFormat === "original"
      ? getOriginalAudioExtension(stream.codecName)
      : getExtractAudioFormatConfig(params.extractAudioFormat)?.ext;

    if (!extension) {
      results.push({
        name: path.basename(inputPath),
        path: inputPath,
        status: "error",
        message: tMain(language, "main.results.extractAudio.unsupportedOriginalCodec")
      });
      continue;
    }

    const outputFileName = buildExtractAudioOutputFileName(
      inputPath,
      customBaseName,
      activeStreams.indexOf(stream),
      extension,
      activeStreams.length
    );
    const outputPath = path.join(outputDir, outputFileName);

    try {
      const commandArgs = applyEmbeddedArtworkPreservation(applyMetadataPreservationPolicy(
        [...FFMPEG_GLOBAL_ARGS, ...buildExtractAudioArgs(inputPath, outputPath, params, stream.audioIndex, stream.bitRate)]
      ), attachedArtworkInfo);
      const sampleRateValidationMessage = getAudioSampleRateValidationMessage(validateOutputSampleRateForAudioFormat, commandArgs, outputPath, language);
      if (sampleRateValidationMessage) {
        throw new Error(sampleRateValidationMessage);
      }
      await runFfmpegProcess(
        ffmpegPath,
        commandArgs,
        (progress) => {
          if (typeof progressCallback === "function") {
            progressCallback({
              outputPath,
              ...progress
            });
          }
        },
        cpuLimitPercent,
        language
      );
      results.push(await assertOutputFile(outputPath, outputFileName, language));
    } catch (error) {
      results.push({
        name: outputFileName,
        path: outputPath,
        status: "error",
        message: error?.message || tMain(language, "main.results.extractAudio.failed")
      });
    }
  }

  return results;
}

async function copyFileWithoutMetadataChanges(inputPath, outputPath) {
  await fs.copyFile(inputPath, outputPath);
  return outputPath;
}

async function runAddMetadataNativeJob(ffmpegPath, operation, inputPath, outputDir, params, extraInputPaths, customBaseName, progressCallback, cpuLimitPercent, language = "pl") {
  const {
    buildOutputFileName,
    buildAddMetadataArgs,
    getAudioMetadataEntries,
    getAudioMetadataSupportProfile,
    normalizeMetadataPerFileOptions,
    resolveAudioMetadataCoverPlanForFile,
    validateAddMetadataParams,
    FFMPEG_GLOBAL_ARGS
  } = await loadSharedConfig();

  const outputFileName = buildOutputFileName(inputPath, operation, customBaseName, params);
  const outputPath = path.join(outputDir, outputFileName);
  await fs.mkdir(outputDir, { recursive: true });

  const validationMessage = validateAddMetadataParams(params, extraInputPaths, { language });
  if (validationMessage) {
    throw new Error(validationMessage);
  }

  const perFileOptions = normalizeMetadataPerFileOptions(params.metadataPerFileOptions);
  const perFileParams = perFileOptions[inputPath] || {};
  const effectiveTextParams = {
    ...params,
    metadataArtist: perFileParams.metadataArtist || params.metadataArtist || "",
    metadataTitle: perFileParams.metadataTitle || params.metadataTitle || "",
    metadataReleaseDate: perFileParams.metadataReleaseDate || params.metadataReleaseDate || "",
    metadataGenre: perFileParams.metadataGenre || params.metadataGenre || ""
  };
  const supportProfile = getAudioMetadataSupportProfile(inputPath);
  const metadataEntries = getAudioMetadataEntries(effectiveTextParams);
  const hasTextMetadata = metadataEntries.length > 0;
  const removeAllMetadata = params.removeAllMetadata === true || params.removeAllMetadata === "true";
  const coverPlan = resolveAudioMetadataCoverPlanForFile(params, extraInputPaths, inputPath);
  const hasCover = coverPlan.mode === "replace" && Boolean(coverPlan.path);
  const removeCover = coverPlan.mode === "remove";
  const hasAnyRequestedChange = hasTextMetadata || hasCover || removeCover || removeAllMetadata;
  const canWriteText = supportProfile.text && hasTextMetadata && !removeAllMetadata;
  const canWriteCover = supportProfile.addCover && hasCover && !removeAllMetadata;
  const canRemoveCover = supportProfile.removeCover && removeCover && !removeAllMetadata;
  const effectiveParams = {
    ...effectiveTextParams,
    removeCover
  };
  const effectiveExtraInputs = {
    ...extraInputPaths,
    coverImage: hasCover ? coverPlan.path : ""
  };

  if (!hasAnyRequestedChange) {
    await copyFileWithoutMetadataChanges(inputPath, outputPath);
    return {
      name: outputFileName,
      path: outputPath
    };
  }

  if (!canWriteText && !canWriteCover && !canRemoveCover && !removeAllMetadata) {
    await copyFileWithoutMetadataChanges(inputPath, outputPath);
    const unsupportedParts = [];
    if (hasTextMetadata) {
      unsupportedParts.push(tMain(language, "main.results.metadata.textFields"));
    }
    if (hasCover) {
      unsupportedParts.push(tMain(language, "main.results.metadata.cover"));
    }
    if (removeCover) {
      unsupportedParts.push(tMain(language, "main.results.metadata.removeCover"));
    }
    const unsupportedItems = unsupportedParts.join(tMain(language, "main.results.listJoiner"));

    return {
      name: outputFileName,
      path: outputPath,
      status: "warning",
      message: unsupportedParts.length
        ? tMain(language, "main.results.metadata.noneAddedWithItems", { items: unsupportedItems })
        : tMain(language, "main.results.metadata.noneAdded")
    };
  }

  const args = buildAddMetadataArgs(inputPath, outputPath, effectiveParams, effectiveExtraInputs, supportProfile, { language });
  const commandArgs = applyMetadataPreservationPolicy([...FFMPEG_GLOBAL_ARGS, ...args], {
    preserveSourceMetadata: !removeAllMetadata
  });
  await runFfmpegProcess(ffmpegPath, commandArgs, (progress) => {
    if (typeof progressCallback === "function") {
      progressCallback({
        outputPath,
        ...progress
      });
    }
  }, cpuLimitPercent, language);

  const result = await assertOutputFile(outputPath, outputFileName, language);
  const warningParts = [];
  if (hasTextMetadata && !supportProfile.text) {
    warningParts.push(tMain(language, "main.results.metadata.textFields"));
  }
  if (hasCover && !supportProfile.addCover) {
    warningParts.push(tMain(language, "main.results.metadata.cover"));
  }
  if (removeCover && !supportProfile.removeCover) {
    warningParts.push(tMain(language, "main.results.metadata.removeCover"));
  }

  if (warningParts.length) {
    const skippedItems = warningParts.join(tMain(language, "main.results.listJoiner"));
    result.status = "warning";
    result.message = tMain(language, "main.results.metadata.partiallyAdded", { items: skippedItems });
  }

  return result;
}

async function runSingleNativeJob(ffmpegPath, ffprobePath, operation, inputPath, outputDir, params, extraInputPaths, customBaseName, inputInfo, progressCallback, cpuLimitPercent, language = "pl") {
  const { buildOutputFileName, FFMPEG_GLOBAL_ARGS, validateOutputSampleRateForAudioFormat } = await loadSharedConfig();
  const outputFileName = buildOutputFileName(inputPath, operation, customBaseName, params);
  const outputPath = path.join(outputDir, outputFileName);

  await fs.mkdir(outputDir, { recursive: true });

  if (operation.id === "video_to_gif" && !params.gifExportWebp) {
    return runGifTwoPassNativeJob(
      ffmpegPath,
      FFMPEG_GLOBAL_ARGS,
      inputPath,
      outputPath,
      outputFileName,
      params,
      progressCallback,
      cpuLimitPercent,
      language
    );
  }

  if (operation.id === "add_metadata") {
    return runAddMetadataNativeJob(
      ffmpegPath,
      operation,
      inputPath,
      outputDir,
      params,
      extraInputPaths,
      customBaseName,
      progressCallback,
      cpuLimitPercent,
      language
    );
  }

  const args = operation.buildArgs({
    inputPath,
    outputPath,
    params,
    extraInputs: extraInputPaths,
    inputInfo,
    language
  });
  const attachedArtworkInfo = getArtworkPreservationConfig(outputPath)
    ? await probeAttachedPictureStream(ffprobePath, inputPath, language).catch(() => null)
    : null;
  const commandArgs = applyEmbeddedArtworkPreservation(
    applyMetadataPreservationPolicy([...FFMPEG_GLOBAL_ARGS, ...args]),
    attachedArtworkInfo
  );
  const sampleRateValidationMessage = getAudioSampleRateValidationMessage(validateOutputSampleRateForAudioFormat, commandArgs, outputPath, language);
  if (sampleRateValidationMessage) {
    throw new Error(sampleRateValidationMessage);
  }

  await runFfmpegProcess(ffmpegPath, commandArgs, (progress) => {
    if (typeof progressCallback === "function") {
      progressCallback({
        outputPath,
        ...progress
      });
    }
  }, cpuLimitPercent, language);
  return assertOutputFile(outputPath, outputFileName, language);
}

async function findFirstOutputConflict(payload) {
  const language = normalizeMainLanguage(payload?.language);
  const {
    getOperation,
    buildOutputFileName,
    buildExtractAudioOutputFileName,
    getExtractAudioFormatConfig,
    getOriginalAudioExtension,
    normalizeParams
  } = await loadSharedConfig();
  const operation = getOperation(payload.mediaType, payload.operationId);
  if (!operation) {
    throw new Error(tMain(language, "main.errors.noOperationSelected"));
  }

  const seenOutputPaths = new Set();
  const outputNameOverrides = payload.outputNameOverrides || {};
  const params = normalizeParams(payload.params || {});
  const candidateOutputs = [];

  if (operation.id === "extract_audio" && params.extractAudioAction !== "remove") {
    const ffprobePath = resolveFfprobePath(language);
    await fs.access(ffprobePath);
    for (const inputPath of payload.inputPaths) {
      const probeInfo = await probeAudioStreamsForFile(ffprobePath, inputPath, language);
      const audioStreams = probeInfo.audioStreams || [];
      for (const stream of audioStreams) {
        const extension = params.extractAudioFormat === "original"
          ? getOriginalAudioExtension(stream.codecName)
          : getExtractAudioFormatConfig(params.extractAudioFormat)?.ext;
        if (!extension) {
          continue;
        }
        candidateOutputs.push({
          inputPath,
          outputFileName: buildExtractAudioOutputFileName(
            inputPath,
            outputNameOverrides[inputPath] || "",
            stream.audioIndex,
            extension,
            audioStreams.length
          )
        });
      }
    }
  } else {
    for (const inputPath of payload.inputPaths) {
      candidateOutputs.push({
        inputPath,
        outputFileName: buildOutputFileName(inputPath, operation, outputNameOverrides[inputPath] || "", params)
      });
    }
  }

  for (const candidate of candidateOutputs) {
    const { inputPath, outputFileName } = candidate;
    const outputPath = path.join(payload.outputDir, outputFileName);
    const normalizedOutputPath = outputPath.toLowerCase();

    if (seenOutputPaths.has(normalizedOutputPath)) {
      return {
        inputPath,
        outputFileName,
        outputPath,
        reason: "batch"
      };
    }

    seenOutputPaths.add(normalizedOutputPath);

    try {
      await fs.access(outputPath);
      return {
        inputPath,
        outputFileName,
        outputPath,
        reason: "existing"
      };
    } catch {
      // File does not exist yet, so there is no conflict on disk.
    }
  }

  return null;
}

async function probeSingleMediaFile(ffmpegPath, ffprobePath, inputPath, language = "pl") {
  if (isImagePath(inputPath)) {
    return probeImageFile(inputPath).then((imageProbe) => {
      if (imageProbe) {
        return imageProbe;
      }

      return new Promise((resolve, reject) => {
        const child = spawn(ffmpegPath, ["-i", inputPath], {
          windowsHide: true,
          stdio: ["ignore", "ignore", "pipe"]
        });

        let stderr = "";
        child.stderr.on("data", (chunk) => {
          stderr = trimStderrBuffer(stderr + chunk.toString());
        });

        child.on("error", reject);
        child.on("close", () => {
          const dimensions = parseVideoDimensions(stderr);
          resolve({
            path: inputPath,
            width: dimensions?.width || null,
            height: dimensions?.height || null,
            videoBitrateKbps: parseVideoBitrateKbps(stderr),
            totalBitrateKbps: parseVideoBitrateKbps(stderr),
            frameRate: null,
            videoCodecName: "",
            videoProfile: "",
            pixelFormat: "",
            hasAudio: parseHasAudioStream(stderr),
            audioCodecName: "",
            audioBitrateKbps: null,
            audioSampleRate: null,
            audioChannels: null,
            audioChannelLayout: "",
            durationSeconds: parseDurationFromStderr(stderr)
          });
        });
      });
    });
  }

  try {
    return await probeVideoMetadataForFile(ffprobePath, inputPath, language);
  } catch {
    return new Promise((resolve, reject) => {
      const child = spawn(ffmpegPath, ["-i", inputPath], {
        windowsHide: true,
        stdio: ["ignore", "ignore", "pipe"]
      });

      let stderr = "";
      child.stderr.on("data", (chunk) => {
        stderr = trimStderrBuffer(stderr + chunk.toString());
      });

      child.on("error", reject);
      child.on("close", () => {
        const dimensions = parseVideoDimensions(stderr);
        resolve({
          path: inputPath,
          width: dimensions?.width || null,
          height: dimensions?.height || null,
          videoBitrateKbps: parseVideoBitrateKbps(stderr),
          totalBitrateKbps: parseVideoBitrateKbps(stderr),
          frameRate: null,
          videoCodecName: "",
          videoProfile: "",
          pixelFormat: "",
          hasAudio: parseHasAudioStream(stderr),
          audioCodecName: "",
          audioBitrateKbps: null,
          audioSampleRate: null,
          audioChannels: null,
          audioChannelLayout: "",
          durationSeconds: parseDurationFromStderr(stderr)
        });
      });
    });
  }
}

ipcMain.handle("dialog:select-files", async (_event, payload) => {
  if (payload != null) assertPlainObject(payload, "dialog payload");
  const mediaType = ensureNonEmptyString(payload?.mediaType) ? payload.mediaType : null;
  const defaultPath = getDefaultInputDir(mediaType);
  const dialogOptions = {
    properties: ["openFile", "multiSelections"]
  };

  if (defaultPath) {
    dialogOptions.defaultPath = defaultPath;
  }

  const result = await dialog.showOpenDialog(BrowserWindow.getFocusedWindow() ?? undefined, dialogOptions);

  return result.canceled ? [] : result.filePaths;
});

ipcMain.handle("dialog:select-output-dir", async (_event, payload) => {
  if (payload != null) assertPlainObject(payload, "dialog payload");
  const language = normalizeMainLanguage(payload?.language);
  const result = await dialog.showOpenDialog(BrowserWindow.getFocusedWindow() ?? undefined, {
    title: tMain(language, "dialogs.outputDir.title"),
    buttonLabel: tMain(language, "dialogs.outputDir.button"),
    defaultPath: app.getPath("downloads"),
    properties: ["openDirectory"]
  });

  return result.canceled ? "" : result.filePaths[0];
});

ipcMain.handle("dialog:select-support-file", async (_event, payload) => {
  if (payload != null) assertPlainObject(payload, "dialog payload");
  const mediaType = ensureNonEmptyString(payload?.mediaType) ? payload.mediaType : null;
  const language = normalizeMainLanguage(payload?.language);
  const defaultPath = mediaType === "image" ? app.getPath("pictures") : undefined;
  const fallbackTitle = ensureNonEmptyString(payload?.fieldLabel)
    ? tMain(language, "dialogs.supportFile.titleForField", { fieldLabel: payload.fieldLabel })
    : tMain(language, "dialogs.supportFile.title");
  const result = await dialog.showOpenDialog(BrowserWindow.getFocusedWindow() ?? undefined, {
    title: ensureNonEmptyString(payload?.title) ? payload.title : fallbackTitle,
    buttonLabel: tMain(language, "dialogs.supportFile.button"),
    defaultPath,
    properties: ["openFile"],
    filters: buildDialogFilters(payload?.accept, language)
  });

  return result.canceled ? "" : result.filePaths[0];
});
ipcMain.handle("media:probe-batch", async (_event, inputPaths, payload) => {
  validateProbePayload(inputPaths, payload);
  const language = normalizeMainLanguage(payload?.language);
  if (!Array.isArray(inputPaths) || inputPaths.some((inputPath) => !ensureNonEmptyString(inputPath))) {
    throw new Error(tMain(language, "main.errors.invalidProbeFileList"));
  }

  const ffmpegPath = resolveFfmpegPath(language);
  const ffprobePath = resolveFfprobePath(language);
  await fs.access(ffmpegPath);
  await fs.access(ffprobePath);

  return Promise.all(inputPaths.map((inputPath) => probeSingleMediaFile(ffmpegPath, ffprobePath, inputPath, language)));
});

ipcMain.handle("media:probe-audio-batch", async (_event, inputPaths, payload) => {
  validateProbePayload(inputPaths, payload);
  const language = normalizeMainLanguage(payload?.language);
  if (!Array.isArray(inputPaths) || inputPaths.some((inputPath) => !ensureNonEmptyString(inputPath))) {
    throw new Error(tMain(language, "main.errors.invalidAudioProbeFileList"));
  }

  const ffprobePath = resolveFfprobePath(language);
  await fs.access(ffprobePath);

  return Promise.all(inputPaths.map((inputPath) => probeAudioStreamsForFile(ffprobePath, inputPath, language)));
});

ipcMain.handle("ffmpeg:check-output-conflicts", async (_event, payload) => {
  validateBatchPayload(payload);
  await validateOutputDirectory(payload.outputDir);
  return findFirstOutputConflict(payload);
});

ipcMain.handle("ffmpeg:run-native-batch", async (event, payload) => {
  validateBatchPayload(payload);
  await validateOutputDirectory(payload.outputDir);
  const language = normalizeMainLanguage(payload?.language);

  const { FIELD_DEFS, getOperation, normalizeParams, validateVideoToGifParams, validateExtractAudioParams, validateTrimVideoParams } = await loadSharedConfig();
  const operation = getOperation(payload.mediaType, payload.operationId);
  if (!operation) {
    throw new Error(tMain(language, "main.errors.noOperationSelected"));
  }

  const ffmpegPath = resolveFfmpegPath(language);
  await fs.access(ffmpegPath);

  const results = [];
  if (operation.id === "video_to_gif") {
    const validationMessage = validateVideoToGifParams(payload.params || {}, { language });
    if (validationMessage) {
      throw new Error(validationMessage);
    }
  }
  if (operation.id === "extract_audio") {
    const validationMessage = validateExtractAudioParams(payload.params || {}, { language });
    if (validationMessage) {
      throw new Error(validationMessage);
    }
  }

  const params = normalizeParams(payload.params || {});
  const cpuLimitPercent = normalizeCpuLimitPercent(payload.cpuLimitPercent);
  const extraInputPaths = payload.extraInputPaths || {};
  const outputNameOverrides = payload.outputNameOverrides || {};
  const inputMediaInfoByPath = payload.inputMediaInfoByPath || {};
  const ffprobePath = resolveFfprobePath(language);

  for (const inputPath of payload.inputPaths) {
    try {
      await fs.access(inputPath);
    } catch {
      throw new Error(tMain(language, "main.errors.unreadableInputFile", { fileName: path.basename(inputPath) }));
    }
  }

  await fs.access(ffprobePath);

  for (const fieldKey of operation.fields) {
    const fieldDefinition = FIELD_DEFS[fieldKey];
    if (fieldDefinition?.type !== "file") {
      continue;
    }

    const helperPath = extraInputPaths[fieldKey];
    if (operation.id === "add_metadata" && fieldKey === "coverImage" && !ensureNonEmptyString(helperPath)) {
      continue;
    }
    if (!ensureNonEmptyString(helperPath)) {
      throw new Error(tMain(language, "main.errors.missingSupportFile", { fieldLabel: fieldDefinition.label }));
    }

    try {
      await fs.access(helperPath);
    } catch {
      throw new Error(tMain(language, "main.errors.unreadableSupportFile", { fieldLabel: fieldDefinition.label }));
    }
  }

  if (operation.id === "add_metadata") {
    const perFileCovers = params.metadataPerFileOptions && typeof params.metadataPerFileOptions === "object"
      ? params.metadataPerFileOptions
      : {};
    for (const coverEntry of Object.values(perFileCovers)) {
      if (coverEntry?.coverMode !== "replace") {
        continue;
      }
      if (!ensureNonEmptyString(coverEntry.coverPath)) {
        throw new Error(tMain(language, "main.errors.missingCoverFile"));
      }
      try {
        await fs.access(coverEntry.coverPath);
      } catch {
        throw new Error(tMain(language, "main.errors.unreadableCoverFile"));
      }
    }
  }

  if (operation.id === "trim_video") {
    const trimEntries = [];
    for (const inputPath of payload.inputPaths) {
      const probeInfo = inputMediaInfoByPath[inputPath];
      let durationSeconds = Number(probeInfo?.durationSeconds);
      if (!Number.isFinite(durationSeconds) || durationSeconds <= 0) {
        try {
          const probedInfo = await probeVideoMetadataForFile(ffprobePath, inputPath, language);
          durationSeconds = Number(probedInfo?.durationSeconds);
        } catch {
          durationSeconds = null;
        }
      }

      trimEntries.push({
        name: path.basename(inputPath),
        durationSeconds
      });
    }

    const trimValidationMessage = validateTrimVideoParams(params, trimEntries, { language });
    if (trimValidationMessage) {
      throw new Error(trimValidationMessage);
    }
  }

  for (let index = 0; index < payload.inputPaths.length; index += 1) {
    const inputPath = payload.inputPaths[index];
    if (operation.id === "extract_audio" && params.extractAudioAction !== "remove") {
      try {
        const extractResults = await runExtractAudioNativeJob(
          ffmpegPath,
          ffprobePath,
          inputPath,
          payload.outputDir,
          params,
          outputNameOverrides[inputPath] || "",
          ({ inputDurationSeconds, progressSeconds }) => {
            event.sender.send("ffmpeg:progress", {
              completedFiles: index,
              totalFiles: payload.inputPaths.length,
              currentFile: path.basename(inputPath),
              inputDurationSeconds,
              progressSeconds
            });
          },
          cpuLimitPercent,
          language
        );
        results.push(...extractResults);
      } catch (error) {
        results.push({
          name: path.basename(inputPath),
          path: inputPath,
          status: "error",
          message: error?.message || tMain(language, "main.results.extractAudio.failed")
        });
      }
    } else {
      const result = await runSingleNativeJob(
        ffmpegPath,
        ffprobePath,
        operation,
        inputPath,
        payload.outputDir,
        params,
        extraInputPaths,
        outputNameOverrides[inputPath] || "",
        inputMediaInfoByPath[inputPath] || null,
        ({ inputDurationSeconds, progressSeconds }) => {
          event.sender.send("ffmpeg:progress", {
            completedFiles: index,
            totalFiles: payload.inputPaths.length,
            currentFile: path.basename(inputPath),
            inputDurationSeconds,
            progressSeconds
          });
        },
        cpuLimitPercent,
        language
      );
      results.push(result);
    }

    event.sender.send("ffmpeg:progress", {
      completedFiles: index + 1,
      totalFiles: payload.inputPaths.length,
      currentFile: path.basename(inputPath),
      inputDurationSeconds: 1,
      progressSeconds: 1
    });
  }

  return results;
});

app.whenReady().then(() => {
  session.defaultSession.setPermissionRequestHandler((_webContents, _permission, callback) => callback(false));
  if (isLayoutSmoke) {
    const { runLayoutSmoke } = require("../scripts/layout-smoke.cjs");
    runLayoutSmoke()
      .then(() => {
        app.quit();
      })
      .catch((error) => {
        console.error(error);
        app.exit(1);
      });
    return;
  }

  createWindow();

  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on("window-all-closed", () => {
  if (!isLayoutSmoke && process.platform !== "darwin") {
    app.quit();
  }
});
