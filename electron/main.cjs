const { app, BrowserWindow, ipcMain, dialog, shell, session } = require('electron');
const fs = require('fs');
const path = require('path');

const DATA_FILE_NAME = 'galle-staff-data.json';

function getDataFilePath() {
  return path.join(app.getPath('userData'), DATA_FILE_NAME);
}

function createWindow() {
  const win = new BrowserWindow({
    width: 1380,
    height: 880,
    minWidth: 1024,
    minHeight: 680,
    title: 'Galle Compass — Staff Management',
    icon: path.join(__dirname, 'icon.png'),
    backgroundColor: '#161412',
    autoHideMenuBar: true,
    webPreferences: {
      preload: path.join(__dirname, 'preload.cjs'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: false,
    },
  });

  // Open external links (Google Maps, Wikimedia, etc.) in default Windows browser
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (url.startsWith('http://') || url.startsWith('https://')) {
      shell.openExternal(url);
      return { action: 'deny' };
    }
    return { action: 'allow' };
  });

  const devUrl = process.env.VITE_DEV_SERVER_URL;
  if (devUrl) {
    win.loadURL(devUrl);
  } else {
    win.loadFile(path.join(__dirname, '../dist-desktop/index.html'));
  }
}

app.whenReady().then(() => {
  // Ensure OpenStreetMap tile requests from file:// include a valid Referer & User-Agent
  session.defaultSession.webRequest.onBeforeSendHeaders(
    { urls: ['https://*.tile.openstreetmap.org/*', 'https://tile.openstreetmap.org/*'] },
    (details, callback) => {
      details.requestHeaders['Referer'] = 'https://yasirumadhuwantha.github.io/gallecompass/';
      details.requestHeaders['User-Agent'] = 'GalleCompassStaff/1.0 (Windows Desktop)';
      callback({ requestHeaders: details.requestHeaders });
    }
  );
  ipcMain.handle('staff:getAppInfo', () => ({
    appVersion: app.getVersion(),
    userDataPath: app.getPath('userData'),
    dataFilePath: getDataFilePath(),
    platform: process.platform,
  }));

  ipcMain.handle('staff:loadData', () => {
    const filePath = getDataFilePath();
    if (!fs.existsSync(filePath)) {
      return null;
    }
    try {
      const raw = fs.readFileSync(filePath, 'utf-8');
      return JSON.parse(raw);
    } catch (err) {
      console.error('Failed to read staff data:', err);
      return null;
    }
  });

  ipcMain.handle('staff:saveData', (_event, payload) => {
    const filePath = getDataFilePath();
    const dir = path.dirname(filePath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    const tmpPath = `${filePath}.tmp`;
    fs.writeFileSync(tmpPath, JSON.stringify(payload, null, 2), 'utf-8');
    fs.renameSync(tmpPath, filePath);
    return { ok: true, savedAt: new Date().toISOString(), filePath };
  });

  ipcMain.handle('staff:exportJson', async (_event, payload) => {
    const { canceled, filePath } = await dialog.showSaveDialog({
      title: 'Export Galle Compass Staff Backup',
      defaultPath: `galle-compass-backup-${new Date().toISOString().slice(0, 10)}.json`,
      filters: [{ name: 'JSON Backup', extensions: ['json'] }],
    });
    if (canceled || !filePath) {
      return { canceled: true };
    }
    fs.writeFileSync(filePath, JSON.stringify(payload, null, 2), 'utf-8');
    return { canceled: false, filePath };
  });

  ipcMain.handle('staff:importJson', async () => {
    const { canceled, filePaths } = await dialog.showOpenDialog({
      title: 'Import Galle Compass Backup',
      filters: [{ name: 'JSON Backup', extensions: ['json'] }],
      properties: ['openFile'],
    });
    if (canceled || !filePaths || filePaths.length === 0) {
      return { canceled: true };
    }
    const raw = fs.readFileSync(filePaths[0], 'utf-8');
    return { canceled: false, filePath: filePaths[0], data: JSON.parse(raw) };
  });

  ipcMain.handle('staff:exportCsv', async (_event, { filename, csvContent }) => {
    const { canceled, filePath } = await dialog.showSaveDialog({
      title: 'Export CSV Report',
      defaultPath: filename || `galle-compass-export-${new Date().toISOString().slice(0, 10)}.csv`,
      filters: [{ name: 'CSV (Excel)', extensions: ['csv'] }],
    });
    if (canceled || !filePath) {
      return { canceled: true };
    }
    // Prepend UTF-8 BOM so Microsoft Excel opens special characters cleanly
    fs.writeFileSync(filePath, '\uFEFF' + csvContent, 'utf-8');
    return { canceled: false, filePath };
  });

  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});
