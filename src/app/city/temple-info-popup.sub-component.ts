import {
  ChangeDetectorRef,
  Component,
  DestroyRef,
  Input,
  OnInit,
  OnDestroy,
  inject,
} from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { SocketComponent as Socket } from '../../services/socketio.service';
import {
  TranslateDirective,
  TranslatePipe,
  TranslateService,
} from '@ngx-translate/core';
import { UserComponent as User } from '../../services/user.service';
import { ToolsComponent as Tools } from '../../services/tools.service';
import { EwIconSubComponent } from '../../services/ew-icon.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

import { LocaleService } from '../../services/locale.service';

@Component({
  selector: 'app-temple-info-popup',
  templateUrl: './temple-info-popup.sub-component.html',
  imports: [
    CommonModule,
    EwIconSubComponent,
    FormsModule,
    TranslateDirective,
    TranslatePipe,
  ],
})
export class TempleInfoPopupSubComponent implements OnInit, OnDestroy {
  private readonly templeInfoPopupSubComponentChangeDetectorRef = inject(ChangeDetectorRef);
  private readonly http = inject(HttpClient);
  private readonly socket = inject(Socket);
  user = inject(User);
  translate = inject(TranslateService);
  readonly currentLocale = inject(LocaleService).currentLocale;
  private readonly destroyRef = inject(DestroyRef);

  @Input() temple!: {
    id: number;
    error: number;
    power: number;
  };

  public wallDefense: number;
  public idToUser: string;
  public id: number;
  public preUseList: {
    membre_id: number;
    username: string;
  }[];
  public furyNb: string;
  public furyCost: { drachma: number; food: number; wood: number };
  public lightningCost: { food: number; wine: number; gold: number };
  public lightningNb: string;
  public attackStats = {
    normal: {
      available: 0,
    },
    bonus: {
      available: 0,
    },
  };

  Number = Number;
  Tools = Tools;

  constructor() {
    const user = this.user;

    this.wallDefense = 0;
    this.idToUser = '';
    this.id = 0;
    this.preUseList = [];
    this.furyNb = '';
    this.lightningNb = '';

    this.furyCost = {
      drachma: 300000 + user.getPropertyNb('level') * 20000,
      food: 1000000 + user.getPropertyNb('level') * 20000,
      wood: 400000 + user.getPropertyNb('level') * 10000,
    };
    this.lightningCost = {
      food: 4000000,
      wine: 80000,
      gold: 60000,
    };
  }

  ngOnInit() {
    this.socket.emit('wallDefense');
    this.socket.emit('myAttacksList');

    this.socket.on('wallDefense', (def: number) => {
      this.templeInfoPopupSubComponentChangeDetectorRef.markForCheck();
      this.wallDefense = def;
    });
    this.socket.on('myAttacksList', result => {
      this.templeInfoPopupSubComponentChangeDetectorRef.markForCheck();
      this.preUseList = result;
    });

    this.socket.on('powersUse', (result: { error: number }) => {
      this.templeInfoPopupSubComponentChangeDetectorRef.markForCheck();
      this.temple.error = result.error;
      this.socket.emit('myAttacksList');
    });
    this.socket.on('attackStats', data => {
      this.templeInfoPopupSubComponentChangeDetectorRef.markForCheck();
      this.attackStats = data;
    });

    this.socket.on('attackStatsRefresh', () => {
      this.templeInfoPopupSubComponentChangeDetectorRef.markForCheck();
      this.socket.emit('attackStats');
    });
  }

  ngOnDestroy() {
    this.socket.removeListener('attackStats');
    this.socket.removeListener('attackStatsRefresh');
    this.socket.removeListener('wallDefense');
    this.socket.removeListener('myAttacksList');
    this.socket.removeListener('powersUse');
  }

  furyBuy(nb: string) {
    this.socket.emit('furyBuy', parseInt(nb));
    this.furyNb = '';
  }

  furyCostMissing() {
    const list = [];

    for (const res in this.furyCost) {
      if (
        this.furyCost[res as keyof typeof this.furyCost] *
          parseInt(this.furyNb) >
        this.user.getPropertyNb(res)
      ) {
        list.push(res);
      }
    }

    return list;
  }

  lightningBuy(nb: string) {
    this.socket.emit('lightningBuy', parseInt(nb));
    this.lightningNb = '';
  }

  lightningCostMissing() {
    const list = [];

    for (const res in this.lightningCost) {
      if (
        this.lightningCost[res as keyof typeof this.lightningCost] *
          parseInt(this.lightningNb) >
        this.user.getPropertyNb(res)
      ) {
        list.push(res);
      }
    }

    return list;
  }

  powerUse(powerid: number, param: number) {
    const info = {
      id: powerid,
      param: param,
    };
    this.temple.power = powerid;
    this.socket.emit('powersUse', info);
  }

  powerUseTarget(powerid: number) {
    this.temple.error = 0;
    let info;
    this.temple.power = powerid;
    if (this.idToUser.length > 0) {
      const url =
        this.socket.url + '/api/playerProfile/' +
        encodeURIComponent(this.idToUser) +
        '.json';

      this.http
        .get(url)
        .pipe(takeUntilDestroyed(this.destroyRef))
        .subscribe(result => {
          this.templeInfoPopupSubComponentChangeDetectorRef.markForCheck();
          const res = result as { membre_id: number };
          if (res.membre_id) {
            info = {
              id: this.temple.power,
              param: res.membre_id,
            };
            this.socket.emit('powersUse', info);
          } else {
            this.idToUser = '';
            this.temple.error = 2;
          }
        });
    } else {
      this.idToUser = '';
      this.temple.error = 2;
    }
  }

  wallErect() {
    this.socket.emit('wallErect');
  }
}
