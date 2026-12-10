// Exposes the small API the Angular app needs (see src/services/platform.service.ts).
'use strict';

const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('ewElectron', {
  platform: 'electron',
  openExternal: (url) => ipcRenderer.invoke('ew:open-external', String(url)),
});
