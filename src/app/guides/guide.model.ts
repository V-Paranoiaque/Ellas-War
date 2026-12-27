/**
 * Long-form public pages (guides) written natively in each
 * language. Text fields may contain simple inline HTML: <strong>, <em> and
 * <a href="/...">. Internal links use site-relative paths (e.g. "/register",
 * "/guides/beginners-guide"); they are opened with the Angular router.
 */
export type GuideLang = 'en' | 'fr';

/** Existing screenshots in src/assets/i18n/{lang}/screenshot/web/ */
export type GuideScreenshot =
  | 'agora'
  | 'army'
  | 'attack'
  | 'buildings'
  | 'city'
  | 'defense'
  | 'recruitment'
  | 'temples'
  | 'treasure';

export interface GuideFact {
  label: string;
  value: string;
}

export interface GuideSection {
  /** Rendered as an <h2> */
  heading: string;
  paragraphs?: string[];
  /** Bullet list rendered after the paragraphs */
  items?: string[];
  /** Short label/value list, e.g. platforms or business model of a game */
  facts?: GuideFact[];
}

export interface GuideContent {
  /** URL slug in this language, lowercase-with-dashes */
  slug: string;
  /** <title> tag, ideally 50–60 characters */
  title: string;
  /** Meta description, 120–155 characters */
  description: string;
  /** Visible <h1> */
  heading: string;
  intro: string[];
  sections: GuideSection[];
  /** Short text shown on the /guides index card */
  summary: string;
}

export interface Guide {
  /** Stable id shared by all languages */
  id: string;
  /** First publication, ISO date (YYYY-MM-DD) */
  published: string;
  /** Last content update, ISO date (YYYY-MM-DD) */
  updated: string;
  screenshot: GuideScreenshot;
  content: Record<GuideLang, GuideContent>;
}
