import { RenderMode, ServerRoute } from '@angular/ssr';

/**
 * Public pages rendered on the server so search engines get real HTML.
 * Their /api data is still loaded by the browser (see ServerHttpInterceptor).
 *
 * Every other route of app.routes.ts must be in `clientRendered` below.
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

/**
 * Routes rendered by the browser only: one-off links, game pages (they need a
 * connected player) and admin pages.
 */
const clientRendered = [
  // One-off links that don't need indexing
  'auth',
  'auth/:provider',
  'confirm/:id/:check',
  'deleteaccount',
  'permalink',
  'permalink/:id',
  'unsubscribe',
  'unsubscribe/:id',
  'unsubscribe/:id/:check',

  // Game
  'agora',
  'alliance',
  'altars',
  'attacks',
  'attacks-diamond',
  'attacks-sanctuaries',
  'attacks-seabattles',
  'attacks-stats',
  'attacks-war',
  'city',
  'details',
  'diplomacy',
  'games',
  'getfavors',
  'messages',
  'mints',
  'options',
  'quests',
  'sponsorship',
  'statistics',
  'storeroom',
  'strategies',
  'strategies/:type',
  'support',
  'support/:id',
  'support/:id/:msg',

  // Admin
  'admin/**',
];

export const serverRoutes: ServerRoute[] = [
  ...serverRendered.map(
    (path): ServerRoute => ({ path, renderMode: RenderMode.Server })
  ),
  ...clientRendered.map(
    (path): ServerRoute => ({ path, renderMode: RenderMode.Client })
  ),
  // Unknown URLs: the server answers a real 404 (see Page404Component)
  { path: '**', renderMode: RenderMode.Server },
];
