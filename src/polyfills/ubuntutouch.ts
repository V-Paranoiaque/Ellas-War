/**
 * Polyfills for the Ubuntu Touch build (angular.json "ubuntutouch"
 * configuration).
 *
 * The Ubuntu Touch WebView (Morph.Web, QtWebEngine 5.15) is based on
 * Chromium 87. The syntax is lowered by the build (BROWSERSLIST="Chrome >= 87",
 * see package.json), but APIs must be added here. Loaded before zone.js.
 */

// Object.hasOwn (Chrome 93): same polyfill as the Sailfish OS build
import './sailfish';
