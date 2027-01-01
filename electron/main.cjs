// Electron main process for the Ellas War desktop application.
//
// The Angular "mobile" build (www/) is served through a privileged custom
// protocol (app://ellaswar/) instead of file://, so that:
// - the Angular router works with path URLs (unknown paths fall back to
//   index.html, like a web server would),
// - the page has a stable, secure origin for localStorage and websockets,
// - the renderer cannot read arbitrary local files.
'use strict';

const { app, BrowserWindow, Menu, ipcMain, net, protocol, shell } = require('electron');
const fs = require('node:fs');
const path = require('node:path');
const { pathToFileURL } = require('node:url');

const SCHEME = 'app';
const HOST = 'ellaswar';
const APP_URL = `${SCHEME}://${HOST}/`;

// Packaged: www/ is shipped as an extra resource. Dev: use the Angular build.
const WWW_DIR = app.isPackaged
  ? path.join(process.resourcesPath, 'www')
  : path.join(__dirname, '..', 'www');
const ICON = app.isPackaged
  ? path.join(process.resourcesPath, 'icon.png')
  : path.join(__dirname, '..', 'res', 'electron', 'icon@2x.png');

protocol.registerSchemesAsPrivileged([
  {
    scheme: SCHEME,
    privileges: {
      standard: true,
      secure: true,
      supportFetchAPI: true,
      corsEnabled: true,
      stream: true,
    },
  },
]);

/** Map an app:// URL to a file of www/, falling back to index.html */
function resolveFile(requestUrl) {
  const { pathname } = new URL(requestUrl);
  let decoded;
  try {
    decoded = decodeURIComponent(pathname);
  } catch {
    // Malformed escape such as %E0: answer 404
    return null;
  }
  const file = path.normalize(path.join(WWW_DIR, decoded));

  // Never serve anything outside www/
  if (file !== WWW_DIR && !file.startsWith(WWW_DIR + path.sep)) {
    return null;
  }
  try {
    if (fs.statSync(file).isFile()) {
      return file;
    }
  } catch {
    // Not a file: client side route
  }
  return path.join(WWW_DIR, 'index.html');
}

function isExternal(url) {
  return /^(https?|mailto):/i.test(url);
}

function openExternal(url) {
  if (isExternal(url)) {
    void shell.openExternal(url);
  }
}

function createWindow() {
  const win = new BrowserWindow({
    width: 1280,
    height: 800,
    minWidth: 360,
    minHeight: 480,
    title: 'Ellas War',
    icon: fs.existsSync(ICON) ? ICON : undefined,
    autoHideMenuBar: true,
    backgroundColor: '#000000',
    show: false,
    webPreferences: {
      preload: path.join(__dirname, 'preload.cjs'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
    },
  });

  win.once('ready-to-show', () => win.show());

  // Links with target="_blank" / window.open go to the system browser
  win.webContents.setWindowOpenHandler(({ url }) => {
    openExternal(url);
    return { action: 'deny' };
  });

  // Never navigate the app window away from the application
  win.webContents.on('will-navigate', (event, url) => {
    if (!url.startsWith(APP_URL)) {
      event.preventDefault();
      openExternal(url);
    }
  });

  if (process.env.EW_DEBUG) {
    win.webContents.on('console-message', (event) => {
      console.log(`[renderer:${event.level}] ${event.message}`);
    });
    win.webContents.openDevTools({ mode: 'detach' });
  }

  void win.loadURL(APP_URL);
  return win;
}

// Only one instance: focus the existing window instead
if (!app.requestSingleInstanceLock()) {
  app.quit();
} else {
  app.on('second-instance', () => {
    const [win] = BrowserWindow.getAllWindows();
    if (win) {
      if (win.isMinimized()) {
        win.restore();
      }
      win.focus();
    }
  });

  // Windows shows no notification without it (appId of electron-builder)
  app.setAppUserModelId('com.ellaswar.ewnext');

  app.whenReady().then(() => {
    protocol.handle(SCHEME, (request) => {
      const file = resolveFile(request.url);
      if (!file) {
        return new Response('Not found', { status: 404 });
      }
      return net.fetch(pathToFileURL(file).toString());
    });

    ipcMain.handle('ew:open-external', (_event, url) => {
      if (typeof url === 'string') {
        openExternal(url);
      }
    });

    if (!process.env.EW_DEBUG) {
      Menu.setApplicationMenu(null);
    }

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
}
