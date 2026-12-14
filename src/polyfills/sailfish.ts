/**
 * Polyfills for the Sailfish OS build (angular.json "sailfish" configuration).
 *
 * The Sailfish OS WebView runs Gecko ESR91. The syntax is lowered by the
 * build (BROWSERSLIST="Firefox >= 91", see package.json), but APIs must be
 * added here. Loaded before zone.js.
 */

/** Object.hasOwn (Firefox 92+), used by Angular and zone.js */
export function polyfillObjectHasOwn(): void {
  if (typeof (Object as Partial<ObjectConstructor>).hasOwn === 'function') {
    return;
  }
  Object.defineProperty(Object, 'hasOwn', {
    value: (target: object, key: PropertyKey): boolean =>
      Object.prototype.hasOwnProperty.call(target, key),
    configurable: true,
    writable: true,
  });
}

polyfillObjectHasOwn();
