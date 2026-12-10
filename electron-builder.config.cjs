// electron-builder configuration for the desktop packages.
// Usage: npm run electron:build -- --linux snap AppImage --x64
// The app itself lives in electron/ (two package.json structure), the Angular
// "mobile" build (www/) is shipped as an extra resource.
const { version } = require('./package.json');

const snapBase = process.env.EW_SNAP_BASE === 'core24' ? 'core24' : 'core22';
const snapOptions = {
  grade: 'stable',
  confinement: 'strict',
  summary: 'Online strategy game in ancient Greece',
};

/** @type {import('electron-builder').Configuration} */
module.exports = {
  appId: 'com.ellaswar.ewnext',
  productName: 'EllasWar',
  copyright: 'Copyright © Ellas War Team',
  extraMetadata: { version },
  directories: {
    app: 'electron',
    buildResources: 'res/electron',
    output: 'dist/electron',
  },
  // The app has no runtime dependency: never pack the Angular node_modules
  files: ['main.cjs', 'preload.cjs', 'package.json', '!**/node_modules/**/*'],
  extraResources: [
    { from: 'www', to: 'www' },
    { from: 'res/electron/icon@2x.png', to: 'icon.png' },
  ],
  artifactName: '${name}-${version}-${arch}.${ext}',
  publish: null,

  linux: {
    icon: 'res/electron/icon@2x.png',
    category: 'Game',
    syncDesktopName: true,
    target: ['AppImage'],
    desktop: {
      entry: { Name: 'Ellas War' },
    },
  },
  // Snap name comes from electron/package.json ("ellaswar", as on snapcraft.io)
  // EW_SNAP_BASE=core24 builds with snapcraft in LXD (x64, arm64), otherwise
  // core22 with electron-builder's prebuilt template (armv7l)
  snapcraft: {
    base: snapBase,
    core22: snapOptions,
    core24: {
      ...snapOptions,
      useLXD: true,
      // The gnome extension adds the desktop/display/GPU plugs, but not the
      // network one needed to reach the game server
      plugs: ['browser-support', 'network', 'audio-playback'],
    },
  },
  flatpak: {
    baseVersion: '24.08',
    runtimeVersion: '24.08',
  },

  win: {
    icon: 'res/electron/icon.png',
    target: ['msi'],
  },
  appx: {
    applicationId: 'PearlDev.EllasWar',
    publisher: 'CN=6A55B1A5-FF3A-4B18-99CD-333287DB569A',
    publisherDisplayName: 'PearlDev',
    identityName: '61206PearlDev.EllasWar',
    displayName: 'Ellas War',
    languages: ['en-US', 'fr-FR'],
  },

  mac: {
    icon: 'res/electron/icon@2x.png',
    category: 'public.app-category.games',
    target: ['dmg'],
  },
};
