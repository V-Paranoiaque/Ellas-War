import { Injectable } from '@angular/core';
import {
  HttpEvent,
  HttpHandler,
  HttpInterceptor,
  HttpRequest,
  HttpResponse,
} from '@angular/common/http';
import { EMPTY, Observable, catchError, from, map } from 'rxjs';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

/** assets/i18n/<file>.json or assets/i18n/<lang>/<file>.json */
const I18N_PATH = /^\/assets\/i18n\/[\w-]+(?:\/[\w-]+)?\.json$/;

/** This bundle is in web/server/, the browser files in web/browser/ */
const BROWSER_DIST = new URL('../browser/', import.meta.url);

/** Raw file contents: each render parses its own copy */
const fileCache = new Map<string, string>();

async function readBrowserFile(path: string): Promise<string> {
  let content = fileCache.get(path);
  if (content === undefined) {
    content = await readFile(
      fileURLToPath(new URL('.' + path, BROWSER_DIST)),
      'utf8'
    );
    fileCache.set(path, content);
  }
  return content;
}

/**
 * HTTP requests made while rendering on the server:
 * - /api calls are skipped (never answered): the browser loads that data;
 * - translation files are read from disk instead of over the network.
 */
@Injectable()
export class ServerHttpInterceptor implements HttpInterceptor {
  intercept(
    req: HttpRequest<unknown>,
    next: HttpHandler
  ): Observable<HttpEvent<unknown>> {
    const path = new URL(req.url, 'http://localhost').pathname;

    if (path === '/api.json' || path.startsWith('/api/')) {
      return EMPTY;
    }

    if (req.method === 'GET' && I18N_PATH.test(path)) {
      return from(readBrowserFile(path)).pipe(
        map(
          content =>
            new HttpResponse({
              status: 200,
              body: JSON.parse(content) as unknown,
              url: req.url,
            })
        ),
        // Not on disk (e.g. `ng serve`): make the normal request
        catchError(() => next.handle(req))
      );
    }

    return next.handle(req);
  }
}
