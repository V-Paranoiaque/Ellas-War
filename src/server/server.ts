import {
  AngularNodeAppEngine,
  createNodeRequestHandler,
  writeResponseToNodeResponse,
} from '@angular/ssr/node';

/**
 * Server-side rendering entry point, built to web/server/server.mjs.
 * It never listens on a port itself:
 * - ewnext calls `renderPage` from a worker thread;
 * - `ng serve` uses `reqHandler`.
 */
const angularApp = new AngularNodeAppEngine();

export interface RenderedPage {
  status: number;
  headers: [string, string][];
  body: string;
}

/** Render one page. Returns null when Angular does not handle the URL. */
export async function renderPage(
  url: string,
  headers: Record<string, string> = {}
): Promise<RenderedPage | null> {
  const response = await angularApp.handle(new Request(url, { headers }));
  if (!response) {
    return null;
  }
  return {
    status: response.status,
    headers: [...response.headers.entries()],
    body: await response.text(),
  };
}

export const reqHandler = createNodeRequestHandler(async (req, res, next) => {
  try {
    const response = await angularApp.handle(req);
    if (response) {
      await writeResponseToNodeResponse(response, res);
    } else {
      next();
    }
  } catch (err) {
    next(err);
  }
});
