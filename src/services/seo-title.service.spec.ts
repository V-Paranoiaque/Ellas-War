import { TestBed } from '@angular/core/testing';
import { DOCUMENT } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { SeoTitle } from './seo-title.service';

describe('SeoTitle', () => {
  it('copies the page title to the link preview', () => {
    TestBed.configureTestingModule({
      providers: [{ provide: Title, useExisting: SeoTitle }],
    });
    const doc = TestBed.inject(DOCUMENT);

    TestBed.inject(Title).setTitle('First page');
    TestBed.inject(Title).setTitle('Ellas War');

    const tags = doc.head.querySelectorAll('meta[property="og:title"]');
    expect(doc.title).toEqual('Ellas War');
    expect(tags.length).toEqual(1);
    expect(tags[0].getAttribute('content')).toEqual('Ellas War');
  });
});
