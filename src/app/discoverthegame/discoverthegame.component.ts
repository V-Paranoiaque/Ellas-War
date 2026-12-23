import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import {
  ChangeDetectorRef,
  Component,
  OnInit,
  OnDestroy,
  inject,
} from '@angular/core';
import { Title, Meta } from '@angular/platform-browser';
import {
  TranslateDirective,
  TranslatePipe,
  TranslateService,
} from '@ngx-translate/core';
import { Subscription } from 'rxjs';
import { ToolsComponent as Tools } from '../../services/tools.service';
import { SeoService } from '../../services/seo.service';

import arrowLeft from '@iconify/icons-fa6-solid/arrow-left';
import arrowRight from '@iconify/icons-fa6-solid/arrow-right';

import { DiscoverthegameMenuSubComponent } from './discoverthegame-menu.sub-component';
import { IcIconComponent } from '../../services/ic-icon.service';
import { MainLeftSubComponent } from '../main/main-left.sub-component';
import { MainRightSubComponent } from '../main/main-right.sub-component';

@Component({
  selector: 'app-discoverthegame',
  templateUrl: './discoverthegame.component.html',
  imports: [
    DiscoverthegameMenuSubComponent,
    IcIconComponent,
    MainLeftSubComponent,
    MainRightSubComponent,
    RouterModule,
    TranslateDirective,
    TranslatePipe,
  ],
})
export class DiscoverthegameComponent implements OnInit, OnDestroy {
  private readonly discoverthegameComponentChangeDetectorRef = inject(ChangeDetectorRef);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly titleService = inject(Title);
  private readonly metaService = inject(Meta);
  private readonly seo = inject(SeoService);
  translate = inject(TranslateService);

  public page: string;

  private sub: Subscription;
  private subDesc: Subscription;

  private readonly descriptions: Record<string, string> = {
    '': 'Discover Ellas War, a free browser strategy game in ancient Greece: build your Greek city, raise an army, honour the Greek gods and trade at the agora.',
    constructions:
      'Construct the buildings that make up your Greek city in Ellas War and develop the production of the resources needed by your people and army.',
    treasure:
      'Shelter your drachmas in the treasure of your city in Ellas War and protect your wealth from looting, within the limits of each treasure level.',
    temples:
      'Build temples in Ellas War and enjoy the powers of the Greek gods: each of the 11 temples gives a unique advantage to your city and army.',
    recruitment:
      'Recruit hoplites and other units in Ellas War to defend your Greek city from invaders and prepare your conquests in ancient Greece.',
    army: 'Build a varied army in Ellas War: each unit has unique characteristics to carry out your conquests or defend your city against enemies.',
    attack:
      'Develop your offensive strategy in Ellas War: choose the units sent to battle and the order in which they enter the enemy cities.',
    defense:
      'Defend your city in Ellas War: choose the units that protect it and the order in which they go to battle, with the help of your towers.',
    trade:
      'Buy the resources you need for your city or army at the agora, the marketplace of Ellas War, and keep your Greek city growing.',
    sell: 'Sell at the agora of Ellas War the resources looted during your attacks or coming from your production, and earn drachmas for your city.',
    games: 'The games have been removed in Ellas War Next V2.',
    treeofthegods: 'The tree of the gods has been removed in Ellas War Next V2.',
  };

  arrowLeft = arrowLeft;
  arrowRight = arrowRight;

  constructor() {
    this.page = '';
    this.sub = new Subscription();
    this.subDesc = new Subscription();
  }

  ngOnInit() {
    this.route.paramMap.subscribe(params => {
      this.discoverthegameComponentChangeDetectorRef.markForCheck();
      this.page = params.get('page') ?? '';

      // Unknown pages show the main page: same canonical, no duplicate
      if (!Object.hasOwn(this.descriptions, this.page)) {
        this.seo.setAlternates('/discoverthegame', '/discoverthegame');
      }

      switch (this.page) {
        case '':
        default:
          this.sub = this.translate
            .get('Discover Ellas War, a strategy game in ancient Greece')
            .subscribe((res: string) => {
              this.discoverthegameComponentChangeDetectorRef.markForCheck();
              this.titleService.setTitle(res);
            });
          break;

        case 'constructions':
          this.sub = this.translate
            .get('Construct buildings to make up your Greek city')
            .subscribe((res: string) => {
              this.discoverthegameComponentChangeDetectorRef.markForCheck();
              this.titleService.setTitle(res);
            });
          break;

        case 'treasure':
          this.sub = this.translate
            .get('Hide your drachmas in your treasure')
            .subscribe((res: string) => {
              this.discoverthegameComponentChangeDetectorRef.markForCheck();
              this.titleService.setTitle(res);
            });
          break;

        case 'temples':
          this.sub = this.translate
            .get('Build temples and enjoy the powers of the Greek gods')
            .subscribe((res: string) => {
              this.discoverthegameComponentChangeDetectorRef.markForCheck();
              this.titleService.setTitle(res);
            });
          break;

        case 'recruitment':
          this.sub = this.translate
            .get('Recruit an army to defend your Greek city from invaders')
            .subscribe((res: string) => {
              this.discoverthegameComponentChangeDetectorRef.markForCheck();
              this.titleService.setTitle(res);
            });
          break;

        case 'army':
          this.sub = this.translate
            .get('Build a varied army and make your strategy')
            .subscribe((res: string) => {
              this.discoverthegameComponentChangeDetectorRef.markForCheck();
              this.titleService.setTitle(res);
            });
          break;

        case 'attack':
          this.sub = this.translate
            .get('Develop your offensive strategy for attacking other cities')
            .subscribe((res: string) => {
              this.discoverthegameComponentChangeDetectorRef.markForCheck();
              this.titleService.setTitle(res);
            });
          break;

        case 'defense':
          this.sub = this.translate
            .get('Defend your city with your army and your towers')
            .subscribe((res: string) => {
              this.discoverthegameComponentChangeDetectorRef.markForCheck();
              this.titleService.setTitle(res);
            });
          break;

        case 'trade':
          this.sub = this.translate
            .get('Agora: buy the resources your Greek city needs')
            .subscribe((res: string) => {
              this.discoverthegameComponentChangeDetectorRef.markForCheck();
              this.titleService.setTitle(res);
            });
          break;

        case 'sell':
          this.sub = this.translate
            .get('Agora: sell the resources you do not need')
            .subscribe((res: string) => {
              this.discoverthegameComponentChangeDetectorRef.markForCheck();
              this.titleService.setTitle(res);
            });
          break;

        case 'games':
          // Removed from the game: keep it out of search results
          this.seo.setNoIndex();
          this.sub = this.translate
            .get('The games')
            .subscribe((res: string) => {
              this.discoverthegameComponentChangeDetectorRef.markForCheck();
              this.titleService.setTitle(res);
            });
          break;
        case 'treeofthegods':
          // Removed from the game: keep it out of search results
          this.seo.setNoIndex();
          this.sub = this.translate
            .get('The tree of the gods')
            .subscribe((res: string) => {
              this.discoverthegameComponentChangeDetectorRef.markForCheck();
              this.titleService.setTitle(res);
            });
          break;
      }

      this.subDesc.unsubscribe();
      this.subDesc = Tools.setDescription(
        this.translate,
        this.metaService,
        this.descriptions[this.page] ?? this.descriptions['']
      );
    });
  }

  ngOnDestroy() {
    this.sub.unsubscribe();
    this.subDesc.unsubscribe();
  }
}
