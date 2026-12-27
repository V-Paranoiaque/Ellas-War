import { Routes } from '@angular/router';
import { routes } from './app.routes';

// @angular/ssr only provides the render modes here
jest.mock('@angular/ssr', () => ({
  RenderMode: { Server: 0, Client: 1, Prerender: 2 },
}));

import { RenderMode } from '@angular/ssr';
import { serverRoutes } from '../server/app.routes.server';

describe('Server routes', () => {
  const paths = serverRoutes.map(route => route.path);

  it('lists every page, so that only unknown URLs get the 404 page', () => {
    const missing = routes
      .filter(route => !route.loadChildren && route.path !== '**')
      .map(route => route.path)
      .filter(path => path === undefined || !paths.includes(path));
    expect(missing).toEqual([]);
  });

  it('renders unknown URLs on the server and admin pages in the browser', () => {
    const mode = (path: string) =>
      serverRoutes.find(route => route.path === path)?.renderMode;
    expect(mode('**')).toEqual(RenderMode.Server);
    expect(mode('admin/**')).toEqual(RenderMode.Client);
  });

  it('downloads the admin pages only when they are opened', async () => {
    const admin = routes.find(route => route.path === 'admin');
    const children = (await admin?.loadChildren?.()) as Routes;

    expect(admin?.children).toBeUndefined();
    expect(children.some(route => route.path === 'players')).toBe(true);
    // Unknown admin addresses show the admin home page
    expect(children.at(-1)?.path).toEqual('**');
  });
});
