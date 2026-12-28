const { app, BrowserWindow, ipcMain } = require("electron");
const path = require("node:path");
const { scanFile } = require("./scanner.cjs");

function createWindow() {
  const win = new BrowserWindow({
    width: 1180,
    height: 780,
    minWidth: 980,
    minHeight: 650,
    backgroundColor: "#0b1220",
    title: "Aegis Security Pro",
    webPreferences: {
      preload: path.join(__dirname, "preload.cjs"),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true
    }
  });

  if (!app.isPackaged) {
    win.loadURL("http://127.0.0.1:5173");
  } else {
    win.loadFile(path.join(__dirname, "../dist/index.html"));
  }
}

ipcMain.handle("aegis:scan-file", async (_event, filePath) => {
  if (typeof filePath !== "string" || filePath.length > 32768) {
    throw new Error("无效的文件路径");
  }
  return scanFile(filePath);
});

app.whenReady().then(() => {
  createWindow();
  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});
