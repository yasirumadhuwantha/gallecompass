const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  isDesktop: true,
  getAppInfo: () => ipcRenderer.invoke('staff:getAppInfo'),
  loadData: () => ipcRenderer.invoke('staff:loadData'),
  saveData: (payload) => ipcRenderer.invoke('staff:saveData', payload),
  exportJson: (payload) => ipcRenderer.invoke('staff:exportJson', payload),
  importJson: () => ipcRenderer.invoke('staff:importJson'),
  exportCsv: (filename, csvContent) =>
    ipcRenderer.invoke('staff:exportCsv', { filename, csvContent }),
});
