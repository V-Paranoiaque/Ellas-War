import { DOCUMENT, Injectable, RESPONSE_INIT, inject } from '@angular/core';
import { PlatformLocation } from '@angular/common';
import { Meta } from '@angular/platform-browser';
import { ResolveEnd, Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { environment } from '../environments/environment';

/**
 * Search engine and link preview tags: <html lang>, canonical, hreflang,
 * robots, Open Graph and JSON-LD.
 *
 * Default tags are set on each navigation, before the page component starts,
 * so a page can then change them with setAlternates(), setNoIndex()...
 */
@Injectable({ providedIn: 'root' })
export class SeoService {
  private readonly doc = inject(DOCUMENT);
  private readonly meta = inject(Meta);
  private readonly router = inject(Router);
  private readonly translate = inject(TranslateService);
  private readonly location = inject(PlatformLocation);
  /** HTTP response of the server rendering, null in the browser */
  private readonly response = inject(RESPONSE_INIT, { optional: true });

  /** Pages with the same path and content on both domains */
  private readonly sharedPages =
    /^\/(|community|confidentiality|contactus|credits|discoverthegame(\/\w+)?|fewwords|free-game|guides|help|news|partners|register|sitemap|strategy-game|tandcs|team|teamrecruitment)$/;
  /** Pages that are empty until the browser loads their data */
  private readonly emptyPages =
    /^\/(profile|allianceprofile|alliancemembers)\//;

  /** Rankings: /rankingplayers, /rankingplayers/2, /rankingplayers/2/xp... */
  private readonly rankingPages =
    /^\/(rankingplayers|rankingalliances|rankingseabattles)(?:\/(\d+))?(?:\/\w+)?$/;

  init() {
    // The mobile and desktop apps are not indexed
    if (environment.mobile !== 0) {
      return;
    }
    this.router.events.subscribe(event => {
      if (event instanceof ResolveEnd) {
        this.update(event.urlAfterRedirects.split(/[?#]/)[0]);
      }
    });
  }

  /** Language of the domain: ellaswar.co.uk is English, www.ellaswar.com French */
  getLanguage() {
    if (this.location.hostname === 'www.ellaswar.com') {
      return 'fr';
    }
    if (this.location.hostname === 'ellaswar.co.uk') {
      return 'en';
    }
    return this.translate.getCurrentLang() === 'fr' ? 'fr' : 'en';
  }

  /** Absolute URL of a path, on the domain of the given language */
  url(path: string, language = this.getLanguage()) {
    if (language === 'fr') {
      return 'https://www.ellaswar.com' + path;
    }
    return 'https://ellaswar.co.uk' + path;
  }

  update(path: string) {
    const language = this.getLanguage();
    const ranking = this.rankingPages.exec(path);

    if (ranking) {
      // First page and sorted lists: one address for the same content
      path = `/${ranking[1]}/${ranking[2] ?? '1'}`;
    }

    this.doc.documentElement.lang = language;
    this.doc.head.querySelector('script[type="application/ld+json"]')?.remove();
    this.meta.updateTag({ property: 'og:site_name', content: 'Ellas War' });
    this.meta.updateTag({ property: 'og:type', content: 'website' });
    this.meta.updateTag({
      property: 'og:locale',
      content: language === 'fr' ? 'fr_FR' : 'en_GB',
    });
    this.meta.updateTag({
      name: 'twitter:card',
      content: 'summary_large_image',
    });
    this.setImage('city');

    if (this.emptyPages.test(path)) {
      this.setNoIndex();
    } else if (this.sharedPages.test(path)) {
      this.setAlternates(path, path);
    } else {
      this.setAlternates(
        language === 'en' ? path : '',
        language === 'fr' ? path : ''
      );
    }
  }

  /**
   * Canonical URL of the page, and its translation on the other domain.
   * An empty path means the page doesn't exist in that language.
   */
  setAlternates(pathEn: string, pathFr: string) {
    const canonical = this.url(this.getLanguage() === 'fr' ? pathFr : pathEn);

    this.removeLinks();
    this.meta.removeTag('name="robots"');
    this.addLink('canonical', canonical);
    if (pathEn && pathFr) {
      this.addLink('alternate', this.url(pathEn, 'en'), 'en');
      this.addLink('alternate', this.url(pathFr, 'fr'), 'fr');
      this.addLink('alternate', this.url(pathEn, 'en'), 'x-default');
    }
    this.meta.updateTag({ property: 'og:url', content: canonical });
  }

  /** Keep the page out of search results */
  setNoIndex() {
    this.removeLinks();
    this.meta.updateTag({ name: 'robots', content: 'noindex' });
  }

  /** Page that doesn't exist: answer 404 to search engines */
  setNotFound() {
    this.setNoIndex();
    if (this.response) {
      this.response.status = 404;
    }
  }

  /** Preview image: one of the screenshots in assets/i18n/{lang}/screenshot/web */
  setImage(screenshot: string) {
    this.meta.updateTag({
      property: 'og:image',
      content: this.imageUrl(screenshot),
    });
    this.meta.updateTag({ property: 'og:image:width', content: '1920' });
    this.meta.updateTag({ property: 'og:image:height', content: '1080' });
  }

  /** Absolute URL of a screenshot, in the language of the domain */
  imageUrl(screenshot: string) {
    return this.url(
      `/assets/i18n/${this.getLanguage()}/screenshot/web/${screenshot}.webp`
    );
  }

  /** Portal of the game: presentation, apps and downloads */
  portalUrl(page: 'home' | 'download' = 'home') {
    const french = this.getLanguage() === 'fr';
    if (page === 'download') {
      return environment.portal + (french ? '/fr/telecharger/' : '/download/');
    }
    return environment.portal + (french ? '/fr/' : '/');
  }

  /** Structured data of the team behind the site */
  organization() {
    return {
      '@type': 'Organization',
      name: 'Ellas War',
      url: this.url('/'),
      logo: this.url('/assets/favicon-normal.png'),
    };
  }

  /** Structured data (schema.org) of the page */
  setJsonLd(data: object) {
    this.doc.head.querySelector('script[type="application/ld+json"]')?.remove();
    const script = this.doc.createElement('script');
    script.type = 'application/ld+json';
    // "<" is escaped so the data can't close the script element
    script.textContent = JSON.stringify(data).replace(/</g, '\\u003c');
    this.doc.head.appendChild(script);
  }

  private addLink(rel: string, href: string, hreflang = '') {
    const link = this.doc.createElement('link');
    link.setAttribute('rel', rel);
    if (hreflang) {
      link.setAttribute('hreflang', hreflang);
    }
    link.setAttribute('href', href);
    this.doc.head.appendChild(link);
  }

  private removeLinks() {
    this.doc.head
      .querySelectorAll('link[rel="canonical"], link[rel="alternate"]')
      .forEach(link => link.remove());
    this.meta.removeTag('property="og:url"');
  }
}
