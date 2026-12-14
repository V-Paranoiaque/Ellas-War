# Ellas War for Sailfish OS

Native Sailfish OS app (Silica + Sailfish WebView) for the Harbour store.
It does not use the Android App Support.

## How it works

```
harbour-ellaswar (C++)
├── LocalServer  http://127.0.0.1:47613/  serves www/ (Angular "sailfish" build)
│                 ├── injects <script src="/__ew/bridge.js"> in index.html
│                 └── POST /__ew/open  opens a link in the system browser
└── QML: WebViewPage > WebView loading that URL
```

- **Why a local server?** The WebView has no custom `app://` scheme like
  Electron. Serving from a fixed local origin keeps path URLs for the Angular
  router (unknown paths fall back to `index.html`) and a stable origin, so
  the `localStorage` login token survives restarts.
  **Never change the port** (`src/main.cpp`): the origin changes and every
  player is logged out.
- **Bridge** (`bridge/bridge.js`): defines `window.ewSailfish`, detected by
  `src/services/platform.service.ts` (platform `sailfish`, stylesheet
  `platform-sailfish.css`, `.no-sailfish` class). Links to other sites and
  `window.open()` go to the system browser. Only the app can call
  `/__ew/open`: it needs a custom header, so other origins would need a CORS
  preflight, which the server refuses.
- **Google login** uses the server side OAuth flow (`oauth2Server`), opened
  in the system browser, like the desktop app.
- **Gecko ESR91**: the Sailfish WebView runs an old Gecko. The `sailfish`
  build lowers the syntax (`BROWSERSLIST="Firefox >= 91"`) and
  `src/polyfills/sailfish.ts` adds the missing APIs (`Object.hasOwn`).
  Angular 22 does not officially support Firefox 91: the build prints a
  warning about it, which is expected.
- **Sailfish OS 5.0 or newer**: the packages are built with the 5.0 SDK
  (5.0.0.62, 5.0.0.43 in the CI Docker image), so they install on every 5.x
  device. Sailfish OS 4.5 has Gecko ESR78, which cannot run the build
  (logical assignments `??=`, `.at()`...).

## Build

1. Angular build, from the repository root (Linux/macOS shell):

   ```sh
   npm run sailfish:build   # -> sailfish/www, sets Version in the .spec
   ```

2. RPMs, with the [Sailfish SDK](https://docs.sailfishos.org/Tools/Sailfish_SDK/):

   ```sh
   sailfish/build-rpms.sh   # aarch64, armv7hl, i486 + Harbour validation
   ```

   Upload the 3 RPMs from `sailfish/RPMS/` to <https://harbour.jolla.com>.
   Both build scripts empty `sailfish/RPMS/` first, so it only holds the
   packages of the last build (move older ones elsewhere to keep them).
   Other SDK target: `RELEASE=SailfishOS-x.y.z.w sailfish/build-rpms.sh`
   (install it first: `sfdk tools install SailfishOS-x.y.z.w`).

   Do not run `sfdk build` by hand in `sailfish/`:
   - it builds in the source tree, so the next architecture reuses the
     previous binary (the script uses one `build-<arch>/` per architecture),
     and leaves build files and a `.sfdk/` folder in `sailfish/`,
   - without `-c no-fix-version`, sfdk appends the git branch and commit to
     the version, which Harbour rejects.

   Without the SDK, with Docker (or `DOCKER=podman`), as the CI does:

   ```sh
   sailfish/docker-build.sh   # no Harbour validation: run sfdk check before uploading
   ```

3. For each release, add an entry on top of `rpm/harbour-ellaswar.changes`.

Expected `sfdk check` warnings: unstripped binary and duplicate images
(Angular copies some backgrounds into `media/`). They do not block Harbour.

## CI

`.github/workflows/workflow-release-sailfish.yml` (called by "Release all"
when a GitHub release is published) builds the 3 RPMs with
`docker-build.sh` and attaches them to the release. Harbour has no upload
API: download them from the release and upload them on
<https://harbour.jolla.com> by hand.

## Run in the emulator

```sh
npm run sailfish:run
```

Builds www/ and the i486 package, starts the emulator, installs the app and
starts it in its Sailjail sandbox, with its logs (and the page console,
`EMBED_CONSOLE=1`) in the terminal. Ctrl+C stops the app.

- The package is built for 5.0 and runs in the 5.1 emulator of the SDK.
  Other emulator: `EMULATOR=SailfishOS-x.y.z.w npm run sailfish:run`.
- First launch: tap **Accept** on the "Internet" permission prompt in the
  emulator window (remembered afterwards).
- The emulator has no web browser, so links and Google login show
  "Cannot open link, scheme not supported". Install it once (the script
  warns when it is missing):

  ```sh
  ssh -i ~/SailfishOS/vmshare/ssh/private_keys/sdk -p 2223 root@127.0.0.1 \
      'ssu er apps && pkcon -y refresh && pkcon -y install sailfish-browser'
  ```
- It installs with `pkcon` as root over SSH instead of `sfdk deploy --sdk`,
  which asks for a confirmation on the emulator screen at every run and
  waits silently until someone taps it.

## Test before publishing

On a device or the emulator (`npm run sailfish:run`), check:

- the app starts (a blank page usually means a JavaScript feature missing
  in Gecko: `npm run sailfish:run` shows the page console),
- login with a password and with Google, then restart: still logged in,
- server switch, chat (socket.io), images and sounds,
- external links (Discord, Facebook, GitHub) open the browser,
- the "Get a favor" purchase entries are hidden (`.no-sailfish`).

The game server must accept the socket.io origin `http://127.0.0.1:47613`.
