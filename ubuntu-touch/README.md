# Ellas War for Ubuntu Touch

Native Ubuntu Touch app (QtWebEngine through Morph.Web) for the
[OpenStore](https://open-store.io).

## How it works

```
ellaswar (C++, src/main.cpp)
├── LocalServer  http://127.0.0.1:47613/  serves www/ (Angular "ubuntutouch" build)
│                 └── injects <script src="/__ew/bridge.js"> in index.html
└── QML: qml/Main.qml > Morph.Web WebView loading that URL
```

- **Local server**: the same one as the Sailfish OS app
  (`../sailfish/src/localserver.cpp`, compiled by `CMakeLists.txt`), for
  the same reasons: path URLs for the Angular router and a stable origin,
  so the `localStorage` login token survives restarts.
  **Never change the port** (`src/main.cpp`): every player would be logged out.
- **Bridge** (`bridge/bridge.js`): defines `window.ewUbuntuTouch`, detected by
  `src/services/platform.service.ts` (platform `ubuntutouch`, stylesheet
  `platform-ubuntutouch.css`, `.no-ubuntutouch` class).
- **External links** (other sites, `mailto:`, `target="_blank"`,
  `window.open()`) are caught by the WebView in `qml/Main.qml` and opened in
  the system browser.
- **Google login** uses the server side OAuth flow in the system browser,
  like the desktop and Sailfish OS apps.
- **Chromium 87**: QtWebEngine 5.15 is based on Chromium 87. The build lowers
  the syntax (`BROWSERSLIST="Chrome >= 87"`) and `src/polyfills/ubuntutouch.ts`
  adds the missing APIs. Angular prints a warning about the old browser,
  which is expected.
- **Package name** `ellaswar.ellaswar` (`manifest.json`, `src/main.cpp`): it is
  the app id on the OpenStore and the name of its data folder. Never change it.

## Build

1. Angular build, from the repository root:

   ```sh
   npm run ubuntutouch:build   # -> ubuntu-touch/www, sets the version in manifest.json
   ```

2. Click packages, with [clickable](https://clickable-ut.dev) and Docker,
   from this folder:

   ```sh
   clickable build --arch arm64   # or armhf, amd64
   ```

   The package is written in `build/<arch triplet>/app/`. clickable mounts the
   whole repository (`root_dir: ..` in `clickable.yaml`) because the app uses
   `../sailfish/src` and `../res/electron/icon@2x.png`.

## Run

```sh
npm run ubuntutouch:run                       # on this computer
DEVICE=miragem npm run ubuntutouch:run        # Miragem emulator
DEVICE=usb npm run ubuntutouch:run            # phone connected by USB
DEVICE=192.168.1.42 npm run ubuntutouch:run   # phone over SSH
```

Builds www/, then runs the app with its logs in the terminal (Ctrl+C stops it).

- **Ubuntu Touch has no emulator.** By default the app runs on this computer
  in the `clickable desktop` container, which has the Ubuntu Touch libraries
  (Morph.Web, QtWebEngine). It is not confined, and it has no browser:
  external links and Google login do not open.
- **Miragem** ([gitlab.com/miralab/miragem](https://gitlab.com/miralab/miragem),
  experimental) emulates a full Ubuntu Touch 24.04 phone with QEMU/KVM, like
  the Sailfish OS emulator. Install it once with `pipx install miragem` and its
  prerequisites (README of the project), start `miragem`, download the
  `ubports/24.04-2.x` image and create a device. It runs amd64 packages only
  and does not work with the proprietary NVIDIA driver.
- **On a phone**: turn on the developer mode (Settings > About > Developer
  mode). Over SSH, enable it on the phone first (`clickable` docs: "Connecting
  to a device"). `ARCH=armhf` for 32-bit phones (default `arm64`).

## CI

`.github/workflows/workflow-release-ubuntutouch.yml` (called by "Release all")
builds the 3 click packages and attaches them to the GitHub release. Upload
them on <https://open-store.io> (`clickable publish` can automate it with an
OpenStore API key).

## Test before publishing

- the app starts and fits the screen,
- login with a password and with Google, then restart: still logged in,
- server switch, chat (socket.io), images and sounds,
- external links (Discord, Facebook, GitHub) open the browser,
- the "Get a favor" purchase entries are hidden (`.no-ubuntutouch`).

The game server must accept the socket.io origin `http://127.0.0.1:47613`.
