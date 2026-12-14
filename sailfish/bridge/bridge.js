// Injected by the local server (src/localserver.cpp) at the top of index.html.
// Exposes the small API the Angular app needs (src/services/platform.service.ts)
// and sends links to other sites to the system browser, as Electron does.
// Runs in Gecko ESR91: keep to plain ES2017.
(function () {
  'use strict';

  var EXTERNAL_PROTOCOLS = ['http:', 'https:', 'mailto:'];

  function parse(url) {
    try {
      return new URL(String(url), window.location.href);
    } catch (e) {
      return null;
    }
  }

  /** Links to other sites (or mailto:) leave the app */
  function isExternal(target) {
    return (
      target !== null &&
      EXTERNAL_PROTOCOLS.indexOf(target.protocol) !== -1 &&
      target.origin !== window.location.origin
    );
  }

  function openExternal(url) {
    var target = parse(url);
    if (!isExternal(target)) {
      return Promise.reject(new Error('Not an external URL: ' + url));
    }
    // POST + custom header: blocked by CORS for any other origin
    return fetch('/__ew/open?url=' + encodeURIComponent(target.href), {
      method: 'POST',
      headers: { 'X-EW-Bridge': '1' },
    }).then(function (response) {
      if (!response.ok) {
        throw new Error('Cannot open ' + target.href + ': ' + response.status);
      }
    });
  }

  function report(error) {
    console.error(error);
  }

  window.ewSailfish = Object.freeze({
    platform: 'sailfish',
    openExternal: openExternal,
  });

  // window.open() to another site: system browser
  var nativeOpen = window.open;
  window.open = function (url) {
    var target = parse(url);
    if (isExternal(target)) {
      openExternal(target.href).catch(report);
      return null;
    }
    return nativeOpen.apply(window, arguments);
  };

  // <a href="https://..." target="_blank">: system browser. Capture phase,
  // before the page handlers. Same-origin links (routerLink) are untouched.
  document.addEventListener(
    'click',
    function (event) {
      if (event.button !== 0 || !(event.target instanceof Element)) {
        return;
      }
      var link = event.target.closest('a[href]');
      var target = link ? parse(link.href) : null;
      if (isExternal(target)) {
        event.preventDefault();
        openExternal(target.href).catch(report);
      }
    },
    true
  );
})();
