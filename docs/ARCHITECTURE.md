# Architecture

## Processes

`electron/main.cjs` creates the Electron window, owns native dialogs, validates batch payloads, resolves packaged tools, and starts FFmpeg/FFprobe with `spawn`. `electron/preload.cjs` exposes a narrow `window.electron` API through `contextBridge`. `src/renderer.js` implements the user interface and sends requests through that API.

## IPC

The preload bridge exposes file selection, output-directory selection, support-file selection, media probing, audio-stream probing, output-conflict checks, native batch execution, and FFmpeg progress events. Main-process handlers are named `dialog:select-files`, `dialog:select-output-dir`, `dialog:select-support-file`, `media:probe-batch`, `media:probe-audio-batch`, `ffmpeg:check-output-conflicts`, and `ffmpeg:run-native-batch`.

## Processing flow

The renderer collects input files, selected operation, parameters, optional support files, and output directory. The main process validates the payload, normalizes parameters from `src/shared/ffmpeg-config.js`, builds argument arrays, and starts a separate FFmpeg or FFprobe process. Progress is sent back over IPC. Output names are sanitized before being joined with the selected output directory.

## Media configuration

`src/shared/ffmpeg-config.js` defines supported video, audio, and image operations, field definitions, output formats, validation, and FFmpeg argument builders. The renderer uses the same module for UI configuration.

## Binary resolution

In development, FFmpeg and FFprobe resolve from their installed npm packages. In a packaged app, the main process first expects `resources/bin/ffmpeg.exe` and `resources/bin/ffprobe.exe`, supplied by electron-builder `extraResources`.

## Security boundaries

The window uses `contextIsolation: true`, `nodeIntegration: false`, `sandbox: true`, `webSecurity: true`, and `allowRunningInsecureContent: false`. The renderer has no direct Node.js access; native access passes through the preload API. A restrictive CSP limits local content, IPC payloads are validated before file operations, navigation and new windows are denied, and Chromium permission requests are denied. These controls reduce risk but do not guarantee complete security.
