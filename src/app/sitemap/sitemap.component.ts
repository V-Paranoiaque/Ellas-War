import {
  ChangeDetectorRef,
  Component,
  OnInit,
  OnDestroy,
  inject,
} from '@angular/core';
import { Title, Meta } from '@angular/platform-browser';
import { Subscription } from 'rxjs';
import {
  TranslateDirective,
  TranslatePipe,
  TranslateService,
} from '@ngx-translate/core';
import { ToolsComponent as Tools } from '../../services/tools.service';
import { RouterModule } from '@angular/router';

import { MainLeftSubComponent } from '../main/main-left.sub-component';
import { MainRightSubComponent } from '../main/main-right.sub-component';

interface SitemapLink {
  route: string;
  label: string;
}

interface SitemapSection {
  title: string;
  links: SitemapLink[];
}

@Component({
  selector: 'app-sitemap',
  templateUrl: './sitemap.component.html',
  imports: [
    TranslateDirective,
    TranslatePipe,
    MainLeftSubComponent,
    MainRightSubComponent,
    RouterModule,
  ],
})
export class SitemapComponent implements OnInit, OnDestroy {
  private readonly sitemapComponentChangeDetectorRef =
    inject(ChangeDetectorRef);
  private readonly titleService = inject(Title);
  private readonly metaService = inject(Meta);
  translate = inject(TranslateService);

  private sub: Subscription;
  private subDesc: Subscription;

  readonly sections: SitemapSection[] = [
    {
      title: 'Ellas War',
      links: [
        { route: '/', label: 'Home' },
        { route: '/news', label: 'News' },
        { route: '/discoverthegame', label: 'Discover the game' },
        { route: '/strategy-game', label: 'Set up your strategy' },
        { route: '/free-game', label: 'Free strategy game' },
        { route: '/fewwords', label: 'A few words about Ellas War' },
        { route: '/guides', label: 'Guides' },
      ],
    },
    {
      title: 'Rankings',
      links: [
        { route: '/rankingplayers/1', label: 'Player Ranking' },
        { route: '/rankingalliances/1', label: 'Alliance Ranking' },
        { route: '/honor', label: 'Honor Ranking' },
        { route: '/rankingseabattles/1', label: 'Sea Battles Ranking' },
        { route: '/connectedplayers', label: 'Connected players' },
      ],
    },
    {
      title: 'Community',
      links: [
        { route: '/community', label: 'Community' },
        { route: '/team', label: 'Ellas War team' },
        { route: '/teamrecruitment', label: 'Ellas War Staff recruitment' },
        { route: '/partners', label: 'Ellas War Partners' },
        { route: '/credits', label: 'Credits' },
      ],
    },
    {
      title: 'Account',
      links: [
        { route: '/login', label: 'Connect' },
        { route: '/register', label: 'Register' },
        { route: '/lostpassword', label: 'Forgot your password' },
        { route: '/deleteaccount', label: 'Delete your account' },
      ],
    },
    {
      title: 'Information',
      links: [
        { route: '/help', label: 'Help' },
        { route: '/contactus', label: 'Contact us' },
        { route: '/tandcs', label: 'Terms and Conditions of use' },
        { route: '/confidentiality', label: 'Privacy policy' },
      ],
    },
  ];

  constructor() {
    this.sub = new Subscription();
    this.subDesc = new Subscription();
  }

  ngOnInit() {
    this.sub = this.translate
      .get('Ellas War sitemap: all the public pages')
      .subscribe((res: string) => {
        this.sitemapComponentChangeDetectorRef.markForCheck();
        this.titleService.setTitle(res);
      });
    this.subDesc = Tools.setDescription(
      this.translate,
      this.metaService,
      'Access the site pages, only public pages are displayed.'
    );
  }

  ngOnDestroy() {
    this.sub.unsubscribe();
    this.subDesc.unsubscribe();
  }
}
