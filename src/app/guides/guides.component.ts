import {
  ChangeDetectorRef,
  Component,
  OnDestroy,
  OnInit,
  inject,
} from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { Meta, Title } from '@angular/platform-browser';
import {
  TranslateDirective,
  TranslatePipe,
  TranslateService,
} from '@ngx-translate/core';
import { Subscription } from 'rxjs';
import { ToolsComponent as Tools } from '../../services/tools.service';
import { SeoService } from '../../services/seo.service';
import { Guide, GuideContent, GuideLang } from './guide.model';
import { GUIDES } from './guides.data';

import { MainLeftSubComponent } from '../main/main-left.sub-component';
import { MainRightSubComponent } from '../main/main-right.sub-component';

@Component({
  selector: 'app-guides',
  templateUrl: './guides.component.html',
  imports: [
    MainLeftSubComponent,
    MainRightSubComponent,
    RouterModule,
    TranslateDirective,
    TranslatePipe,
  ],
})
export class GuidesComponent implements OnInit, OnDestroy {
  private readonly guidesComponentChangeDetectorRef = inject(ChangeDetectorRef);
  private readonly route = inject(ActivatedRoute);
  private readonly titleService = inject(Title);
  private readonly metaService = inject(Meta);
  private readonly seo = inject(SeoService);
  translate = inject(TranslateService);

  public guides = GUIDES;
  public lang: GuideLang = 'en';
  /** Guide shown, undefined on the list of guides */
  public guide?: Guide;
  public content?: GuideContent;
  public notFound = false;

  private sub: Subscription;
  private subDesc: Subscription;

  constructor() {
    this.sub = new Subscription();
    this.subDesc = new Subscription();
  }

  ngOnInit() {
    this.lang = this.translate.getCurrentLang() === 'fr' ? 'fr' : 'en';

    this.route.paramMap.subscribe(params => {
      this.guidesComponentChangeDetectorRef.markForCheck();
      const slug = params.get('slug');

      this.guide = GUIDES.find(guide => guide.content[this.lang].slug === slug);
      this.content = this.guide?.content[this.lang];
      this.notFound = slug !== null && !this.guide;

      if (this.guide && this.content) {
        this.showGuide(this.guide, this.content);
      } else if (this.notFound) {
        this.seo.setNotFound();
      } else {
        this.showList();
      }
    });
  }

  ngOnDestroy() {
    this.sub.unsubscribe();
    this.subDesc.unsubscribe();
  }

  showList() {
    this.sub.unsubscribe();
    this.subDesc.unsubscribe();
    this.sub = this.translate
      .get('Ellas War guides: first steps, strategy and gods')
      .subscribe((res: string) => {
        this.guidesComponentChangeDetectorRef.markForCheck();
        this.titleService.setTitle(res);
      });
    this.subDesc = Tools.setDescription(
      this.translate,
      this.metaService,
      'Guides for Ellas War, the free strategy game in ancient Greece: first steps, Greek gods and temples, and strategy tips.'
    );
  }

  showGuide(guide: Guide, content: GuideContent) {
    this.titleService.setTitle(content.title);
    this.metaService.updateTag({
      name: 'description',
      content: content.description,
    });
    this.metaService.updateTag({
      property: 'og:description',
      content: content.description,
    });

    this.seo.setAlternates(
      '/guides/' + guide.content.en.slug,
      '/guides/' + guide.content.fr.slug
    );
    this.seo.setImage(guide.screenshot);
    const url = this.seo.url('/guides/' + content.slug);

    this.seo.setJsonLd({
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Article',
          headline: content.heading,
          description: content.description,
          image: this.seo.imageUrl(guide.screenshot),
          inLanguage: this.lang,
          datePublished: guide.published,
          dateModified: guide.updated,
          mainEntityOfPage: url,
          author: this.seo.organization(),
          publisher: this.seo.organization(),
        },
        // Same links as the breadcrumb at the top of the page
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            {
              '@type': 'ListItem',
              position: 1,
              name: this.translate.instant('Home') as string,
              item: this.seo.url('/'),
            },
            {
              '@type': 'ListItem',
              position: 2,
              name: this.translate.instant('Guides') as string,
              item: this.seo.url('/guides'),
            },
            { '@type': 'ListItem', position: 3, name: content.heading },
          ],
        },
      ],
    });
  }
}
