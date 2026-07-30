const { contextBridge, ipcRenderer } = require("electron/renderer");

contextBridge.exposeInMainWorld("electron", {
  selectFiles: (payload) => ipcRenderer.invoke("dialog:select-files", payload),
  selectOutputDir: (payload) => ipcRenderer.invoke("dialog:select-output-dir", payload),
  selectSupportFile: (payload) => ipcRenderer.invoke("dialog:select-support-file", payload),
  probeMediaFiles: (inputPaths, payload) => ipcRenderer.invoke("media:probe-batch", inputPaths, payload),
  probeAudioStreams: (inputPaths, payload) => ipcRenderer.invoke("media:probe-audio-batch", inputPaths, payload),
  checkOutputConflicts: (payload) => ipcRenderer.invoke("ffmpeg:check-output-conflicts", payload),
  runNativeBatch: (payload) => ipcRenderer.invoke("ffmpeg:run-native-batch", payload),
  onTranscodeProgress: (callback) => {
    const listener = (_event, payload) => callback(payload);
    ipcRenderer.on("ffmpeg:progress", listener);
    return () => ipcRenderer.removeListener("ffmpeg:progress", listener);
  }
});
