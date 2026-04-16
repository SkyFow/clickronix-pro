var electron = require('electron');
var app = electron.app;
var BrowserWindow = electron.BrowserWindow;

const { autoUpdater } = require('electron-updater');
const path = require('path');

var win = null;

function createWindow() {
  win = new BrowserWindow({
    width: 1100,
    height: 700,
    backgroundColor: "#020617",
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false
    }
  });

  win.loadURL('file://' + __dirname + '/index.html');

  win.setMenu(null);

  win.on('closed', function () {
    win = null;
  });
}

app.on('ready', function () {
  createWindow();

  // 🔄 CHECK UPDATE
  autoUpdater.checkForUpdatesAndNotify();
});

// 🔔 UPDATE EVENTS
autoUpdater.on('update-available', () => {
  console.log("🔄 Mise à jour disponible...");
});

autoUpdater.on('update-downloaded', () => {
  console.log("✅ Mise à jour téléchargée, redémarrage...");
  autoUpdater.quitAndInstall();
});

app.on('window-all-closed', function () {
  app.quit();
});