const { app, BrowserWindow } = require('electron');
const { autoUpdater } = require('electron-updater');
const path = require('path');

let win;

function createWindow() {
  win = new BrowserWindow({
    width: 1100,
    height: 700,
    backgroundColor: "#020617",
    resizable: true,
    autoHideMenuBar: true,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false
    }
  });

  // 🔥 PLUS PROPRE QUE loadURL
  win.loadFile(path.join(__dirname, 'index.html'));

  win.on('closed', () => {
    win = null;
  });
}

/* APP READY */
app.whenReady().then(() => {
  createWindow();

  // 🔄 AUTO UPDATE CHECK
  try {
    autoUpdater.checkForUpdatesAndNotify();
  } catch (err) {
    console.log("Update system disabled or error:", err.message);
  }
});

/* UPDATE EVENTS */
autoUpdater.on('update-available', () => {
  console.log("🔄 Mise à jour disponible...");
});

autoUpdater.on('update-downloaded', () => {
  console.log("✅ Mise à jour téléchargée → redémarrage...");
  autoUpdater.quitAndInstall();
});

/* MAC SUPPORT (optionnel mais propre) */
app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow();
  }
});

/* CLOSE APP */
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});