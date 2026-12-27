// Injected by the local server (../sailfish/src/localserver.cpp) at the top
// of index.html. Exposes the small API the Angular app needs
// (src/services/platform.service.ts). External links are sent to the system
// browser by the WebView itself (qml/Main.qml).
(function () {
  'use strict';

  window.ewUbuntuTouch = Object.freeze({
    platform: 'ubuntutouch',
    openExternal: function (url) {
      // Opens a new view, caught by onNewViewRequested in qml/Main.qml
      window.open(String(url), '_blank');
      return Promise.resolve();
    },
  });
})();
