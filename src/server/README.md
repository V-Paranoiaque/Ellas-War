# Server-side rendering (Node.js only)

Code in this folder is only built into the server bundle (`web/server/`), which
the ewnext backend runs in a worker thread to render public pages. It is never
part of the browser (`web/browser/`) or mobile (`www/`) builds, so Node APIs such
as `node:fs` are allowed here — and only here.

- `server.ts`: entry point, exports `renderPage` (ewnext) and `reqHandler` (`ng serve`)
- `main.server.ts`: bootstraps the app for the server
- `app.config.server.ts`: server-only providers
- `app.routes.server.ts`: which routes are server-rendered or client-only
- `server-http.interceptor.ts`: reads translations from disk, skips `/api` calls
