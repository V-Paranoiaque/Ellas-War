import { RenderMode, ServerRoute } from '@angular/ssr';

/**
 * Public pages rendered on the server so search engines get real HTML.
 * Their /api data is still loaded by the browser (see ServerHttpInterceptor).
 *
 * Other public routes (auth, confirm, deleteaccount, permalink, unsubscribe)
 * are one-off links that don't need indexing: they stay client-side.
 */
const serverRendered = [
  '',
  'alliancemembers/:id',
  'allianceprofile/:id',
  'community',
  'confidentiality',
  'connectedplayers',
  'contactus',
  'credits',
  'discoverthegame',
  'discoverthegame/:page',
  'fewwords',
  'free-game',
  'guides',
  'guides/:slug',
  'help',
  'honor',
  'honor/:id',
  'login',
  'lostpassword',
  'news',
  'partners',
  'profile/:id',
  'rankingalliances',
  'rankingalliances/:id',
  'rankingalliances/:id/:order',
  'rankingplayers',
  'rankingplayers/:id',
  'rankingplayers/:id/:order',
  'rankingseabattles',
  'rankingseabattles/:id',
  'register',
  'register/:id',
  'sitemap',
  'strategy-game',
  'tandcs',
  'team',
  'teamrecruitment',
];

export const serverRoutes: ServerRoute[] = [
  ...serverRendered.map(
    (path): ServerRoute => ({ path, renderMode: RenderMode.Server })
  ),
  // Everything else (game, admin, account pages): client-side rendering
  { path: '**', renderMode: RenderMode.Client },
];
