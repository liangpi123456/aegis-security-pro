const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("aegis", {
  scanFile: (filePath) => ipcRenderer.invoke("aegis:scan-file", filePath)
});
