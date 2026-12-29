# Ellas War

Ellas War is an online Video Game started in 2007. The action takes place approximately around -500 during the Golden Age of ancient Greece. When we have migrated the frontend from AngularJS to Angular, we have decided to release it under a free license. Officially supported languages are English and French, but we are open to contributions.

## Dependencies
You will need to install
* cwebp
* NodeJS >= 18

## Development

Run `npm start` for a dev server. Navigate to `http://localhost:4200/`. The app will automatically reload if you change any of the source files. Because of CSR problems you might be able to connect only to the development server.

### Running tests

Run `npm run test` to execute the unit tests via Jest

### Scan with SonarQube

To scan the code and export the results to SonarQube, run `npm run sonar`.

## Production

### Build

| Platform | Command | Artifacts |
| ------------- | ------------- | ------------- |
| All | `npm run build` | web & www |
| Web | `npm run wbuild` | web |
| Mobile & desktop | `npm run mbuild` | www |
| Sailfish OS | `npm run sailfish:build` | sailfish/www |
| Ubuntu Touch | `npm run ubuntutouch:build` | ubuntu-touch/www |

### Supported platforms

| Platform | Supported | Details | Google & Microsoft Auth | In App purchases |
| ------------- |:-------------:| ----- |:-----:|:-----:|
| Android | :white_check_mark: | Capacitor | :white_check_mark: | :x: |
| AppImages | :white_check_mark: | Electron | :white_check_mark: | :x: |
| Flatpack | :white_check_mark: | Electron | :white_check_mark: | :x: |
| iOS | :ballot_box_with_check: | Capacitor | :white_check_mark: | :x: |
| MacOS | :ballot_box_with_check: | Electron | :white_check_mark: | :x: |
| Sailfish OS | :ballot_box_with_check: | Qt WebView | :white_check_mark: | :x: |
| Snap | :white_check_mark: | Electron | :white_check_mark: | :x: |
| Ubuntu Touch | :ballot_box_with_check: | QtWebEngine | :white_check_mark: | :x: |
| Web | :white_check_mark: | | :white_check_mark: | :white_check_mark: |
| Windows | :white_check_mark: | Electron | :white_check_mark: | :x: |

### Native applications

The Electron and Capacitor applications use the mobile build (`npm run mbuild`, output in `www/`). Sailfish OS and Ubuntu Touch have their own builds (`npm run sailfish:build`, `npm run ubuntutouch:build`).

#### Desktop (Electron)

The Electron shell lives in `electron/` and the packaging configuration in `electron-builder.config.cjs`.

| Action | Command |
| ------------- | ------------- |
| Run locally | `npm run mbuild && npm run electron:start` |
| Package | `npm run electron:build -- --linux AppImage` (any electron-builder target: `snap`, `rpm`, `flatpak`, `--win appx`, `--mac dmg`...) |

Packages are written in `dist/electron/`. Building a snap requires `snapcraft`, an rpm requires `rpmbuild`.

#### Android & iOS (Capacitor)

The native projects are `android/` and `ios/`. The app version comes from `package.json`.

| Action | Command |
| ------------- | ------------- |
| Copy the web build to Android | `npm run mbuild && npm run android:sync` |
| Run on a device / emulator | `npm run android:run` |
| Open in Android Studio | `npm run android:open` |
| Copy the web build to iOS (macOS only) | `npm run mbuild && npm run ios:sync` |
| Open in Xcode | `npm run ios:open` |

Android requires JDK 21 and the Android SDK 36, iOS requires Xcode.

#### Sailfish OS

The native app (Silica + Sailfish WebView, for the Harbour store) lives in `sailfish/` and requires Sailfish OS 5.0 or newer. Its build targets the older Gecko engine of the Sailfish WebView. See [sailfish/README.md](sailfish/README.md) for details.

| Action | Command |
| ------------- | ------------- |
| Run in the emulator | `npm run sailfish:run` |
| Package (aarch64, armv7hl, i486) | `npm run sailfish:build && sailfish/build-rpms.sh` |
| Package without the SDK (Docker) | `npm run sailfish:build && sailfish/docker-build.sh` |

Packages are written in `sailfish/RPMS/`. Requires the [Sailfish SDK](https://docs.sailfishos.org/Tools/Sailfish_SDK/) (or Docker for `docker-build.sh`).

#### Ubuntu Touch

The native app (QtWebEngine, for the OpenStore) lives in `ubuntu-touch/` and requires Ubuntu Touch 24.04 or newer. It reuses the local server of the Sailfish OS app. See [ubuntu-touch/README.md](ubuntu-touch/README.md) for details.

| Action | Command |
| ------------- | ------------- |
| Run on the computer (desktop container) | `npm run ubuntutouch:run` |
| Run in the Miragem emulator | `DEVICE=miragem npm run ubuntutouch:run` |
| Run on a phone (USB or SSH) | `DEVICE=usb npm run ubuntutouch:run` or `DEVICE=192.168.1.42 npm run ubuntutouch:run` |
| Package (arm64, armhf, amd64) | `npm run ubuntutouch:build && cd ubuntu-touch && clickable build --arch arm64` |

Requires [clickable](https://clickable-ut.dev) and Docker.

### Stores
- [Google Play Store](https://play.google.com/store/apps/details?id=com.ellaswar.ewnextmobile)
- [Microsoft Store](https://www.microsoft.com/p/ellas-war/9p12xq81l3qp)
- [Pling Store](https://www.pling.com/p/1891540)
- [Snapcraft](https://snapcraft.io/ellaswar)

## Contributions
Any contributions you make are greatly appreciated. To ease the contribution process, we ask to each contributor to assign copyright to the project.
