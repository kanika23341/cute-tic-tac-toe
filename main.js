const { app, BrowserWindow } = require("electron");
function createWindow() {
  const win = new BrowserWindow({
    width: 600,
    height: 700,
    resizable: false,
    webPreferences: {
      contextIsolation: true
    }
  });
  win.loadFile("index.html");
}

app.whenReady().then(createWindow);