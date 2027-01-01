import { TestBed } from '@angular/core/testing';
import {
  DOCUMENT,
  Injector,
  NO_ERRORS_SCHEMA,
  RESPONSE_INIT,
  runInInjectionContext,
} from '@angular/core';
import { appConfig } from '../app/app.config.spec';
import { SeoService } from './seo.service';

describe('SeoService', () => {
  let seo: SeoService;
  let doc: Document;

  const href = (selector: string) =>
    doc.head.querySelector(selector)?.getAttribute('href');
  const robots = () => doc.head.querySelector('meta[name="robots"]');

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      imports: [...appConfig.imports],
      providers: [...appConfig.providers],
    }).compileComponents();
    seo = TestBed.inject(SeoService);
    doc = TestBed.inject(DOCUMENT);
  });

  it('links pages that exist on both domains', () => {
    // Test host (localhost): English by default
    seo.update('/strategy-game');
    expect(doc.documentElement.lang).toEqual('en');
    expect(href('link[rel="canonical"]')).toEqual(
      'https://ellaswar.co.uk/strategy-game'
    );
    expect(href('link[hreflang="fr"]')).toEqual(
      'https://www.ellaswar.com/strategy-game'
    );
    expect(href('link[hreflang="x-default"]')).toEqual(
      'https://ellaswar.co.uk/strategy-game'
    );
    expect(robots()).toBeNull();
  });

  it('gives no translation to pages that differ between servers', () => {
    seo.update('/rankingplayers/1');
    expect(href('link[rel="canonical"]')).toEqual(
      'https://ellaswar.co.uk/rankingplayers/1'
    );
    expect(href('link[hreflang]')).toBeUndefined();
  });

  it('uses one address for the variants of a ranking page', () => {
    const canonical = 'https://ellaswar.co.uk/rankingplayers/';

    seo.update('/rankingplayers');
    expect(href('link[rel="canonical"]')).toEqual(canonical + '1');
    seo.update('/rankingplayers/2/xp');
    expect(href('link[rel="canonical"]')).toEqual(canonical + '2');
  });

  it('keeps empty pages out of search results', () => {
    seo.update('/profile/12');
    expect(robots()?.getAttribute('content')).toEqual('noindex');
    expect(href('link[rel="canonical"]')).toBeUndefined();

    seo.update('/help');
    expect(robots()).toBeNull();
  });

  it('answers 404 to search engines for pages that do not exist', () => {
    const response: ResponseInit = { status: 200 };
    const injector = Injector.create({
      providers: [{ provide: RESPONSE_INIT, useValue: response }],
      parent: TestBed.inject(Injector),
    });
    const serverSeo = runInInjectionContext(injector, () => new SeoService());

    serverSeo.setNotFound();
    expect(response.status).toEqual(404);
    expect(robots()?.getAttribute('content')).toEqual('noindex');
  });

  it('accepts a different path in each language', () => {
    seo.update('/guides/beginners-guide');
    seo.setAlternates('/guides/beginners-guide', '/guides/guide-du-debutant');
    expect(doc.head.querySelectorAll('link[rel="canonical"]').length).toEqual(
      1
    );
    expect(href('link[hreflang="fr"]')).toEqual(
      'https://www.ellaswar.com/guides/guide-du-debutant'
    );
  });

  it('uses a screenshot as preview image', () => {
    seo.update('/');
    expect(
      doc.head
        .querySelector('meta[property="og:image"]')
        ?.getAttribute('content')
    ).toEqual(
      'https://ellaswar.co.uk/assets/i18n/en/screenshot/web/city.webp'
    );
  });

  it('links to the portal in the language of the site', () => {
    expect(seo.portalUrl()).toEqual('https://ellaswar.eu/');
    expect(seo.portalUrl('download')).toEqual('https://ellaswar.eu/download/');

    jest.spyOn(seo, 'getLanguage').mockReturnValue('fr');
    expect(seo.portalUrl()).toEqual('https://ellaswar.eu/fr/');
    expect(seo.portalUrl('download')).toEqual(
      'https://ellaswar.eu/fr/telecharger/'
    );
  });

  it('writes JSON-LD that cannot close its script element', () => {
    seo.setJsonLd({ name: '</script>' });
    const script = doc.head.querySelector('script[type="application/ld+json"]');
    expect(script?.textContent).toEqual('{"name":"\\u003c/script>"}');
    seo.update('/');
    expect(
      doc.head.querySelector('script[type="application/ld+json"]')
    ).toBeNull();
  });
});
