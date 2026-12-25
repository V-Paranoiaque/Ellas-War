import { TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ActivatedRoute, convertToParamMap } from '@angular/router';
import { BehaviorSubject } from 'rxjs';
import { appConfig } from '../app.config.spec';

import { GuidesComponent } from './guides.component';
import { GUIDES } from './guides.data';

describe('GuidesComponent', () => {
  const params = new BehaviorSubject(convertToParamMap({}));

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      imports: [...appConfig.imports],
      providers: [
        ...appConfig.providers,
        { provide: ActivatedRoute, useValue: { paramMap: params } },
      ],
    }).compileComponents();
  });

  const create = (slug?: string) => {
    params.next(convertToParamMap(slug ? { slug } : {}));
    const fixture = TestBed.createComponent(GuidesComponent);
    fixture.componentInstance.translate.use('en');
    fixture.detectChanges();
    return fixture;
  };

  it('lists the guides', () => {
    const html = create().nativeElement as HTMLElement;
    expect(html.querySelectorAll('h2 a').length).toEqual(GUIDES.length);
  });

  it('shows a guide', () => {
    const fixture = create(GUIDES[0].content.en.slug);
    const h1 = (fixture.nativeElement as HTMLElement).querySelector('h1');
    expect(h1?.textContent).toContain(GUIDES[0].content.en.heading);
  });

  it('flags unknown guides', () => {
    expect(create('nope').componentInstance.notFound).toBe(true);
  });

  it('has a valid slug, title and description in each language', () => {
    for (const guide of GUIDES) {
      for (const content of [guide.content.en, guide.content.fr]) {
        expect(content.slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
        expect(content.title.length).toBeLessThanOrEqual(65);
        expect(content.description.length).toBeLessThanOrEqual(160);
      }
    }
  });
});
