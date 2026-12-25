import { RouterModule } from '@angular/router';
import {
  ChangeDetectorRef,
  Component,
  OnInit,
  OnDestroy,
  inject,
} from '@angular/core';
import { SocketComponent as Socket } from '../../services/socketio.service';
import {
  TranslateDirective,
  TranslatePipe,
  TranslateService,
} from '@ngx-translate/core';
import { UserComponent as User } from '../../services/user.service';
import { CommonModule } from '@angular/common';

import { LocaleService } from '../../services/locale.service';
import { EwIconSubComponent } from '../../services/ew-icon.service';
import { IcIconComponent } from '../../services/ic-icon.service';
import { MainLeftSubComponent } from '../main/main-left.sub-component';
import { MainRightSubComponent } from '../main/main-right.sub-component';
import { QuestsIncludeComponent } from '../quests/quests-include.component';
import { QuestsAltarsMenuSubComponent } from '../quests/quests-altars-menu.sub-component';

import checkIcon from '@iconify/icons-mdi/check';
import times from '@iconify/icons-fa6-solid/xmark';

@Component({
  selector: 'app-altars',
  templateUrl: './altars.component.html',
  styleUrls: ['./altars.component.css'],
  imports: [
    CommonModule,
    EwIconSubComponent,
    IcIconComponent,
    MainLeftSubComponent,
    MainRightSubComponent,
    QuestsIncludeComponent,
    QuestsAltarsMenuSubComponent,
    RouterModule,
    TranslateDirective,
    TranslatePipe,
  ],
})
export class AltarsComponent implements OnInit, OnDestroy {
  private readonly altarsComponentChangeDetectorRef = inject(ChangeDetectorRef);
  protected socket = inject(Socket);
  user = inject(User);
  translate = inject(TranslateService);
  readonly currentLocale = inject(LocaleService).currentLocale;

  public altarQuestConditionDivineunits = {
    food: { quantity: 0, validated: 0, currently: 0 },
    grapes: { quantity: 0, validated: 0, currently: 0 },
    marble: { quantity: 0, validated: 0, currently: 0 },
    gold: { quantity: 0, validated: 0, currently: 0 },
    mint: { quantity: 0, validated: 0, currently: 0 },
    prod: { quantity: 0, validated: 0, currently: 0 },
    war: { quantity: 0, validated: 0, currently: 0 },
  };
  public altarQuestConditionGaia = {
    iron: { quantity: 0, validated: 0, currently: 0 },
    grapes: { quantity: 0, validated: 0, currently: 0 },
    gold: { quantity: 0, validated: 0, currently: 0 },
    xp: { quantity: 0, validated: 0, currently: 0 },
    defense: { quantity: 0, validated: 0, currently: 0 },
  };
  public altarQuestConditionHestia = {
    water: { quantity: 0, validated: 0, currently: 0 },
    food: { quantity: 0, validated: 0, currently: 0 },
    grapes: { quantity: 0, validated: 0, currently: 0 },
    wine: { quantity: 0, validated: 0, currently: 0 },
    placenactu: { quantity: 0, validated: 0, currently: 0 },
    placepactu: { quantity: 0, validated: 0, currently: 0 },
    placecactu: { quantity: 0, validated: 0, currently: 0 },
    totalplace: { quantity: 0, validated: 0, currently: 0 },
  };
  public altarQuestConditionPrometheus = {
    water: { quantity: 0, validated: 0, currently: 0 },
    wine: { quantity: 0, validated: 0, currently: 0 },
    gold: { quantity: 0, validated: 0, currently: 0 },
    alliance: { quantity: 0, validated: 0, currently: 0 },
    victory: { quantity: 0, validated: 0, currently: 0 },
    hf: { quantity: 0, validated: 0, currently: 0 },
  };

  checkIcon = checkIcon;
  times = times;
  ngOnInit() {
    this.user.checkPermissions([1]);

    this.socket.emit('altarQuestConditionDivineunits');
    this.socket.emit('altarQuestConditionGaia');
    this.socket.emit('altarQuestConditionHestia');
    this.socket.emit('altarQuestConditionPrometheus');

    this.socket.on('altarQuestConditionDivineunits', data => {
      this.altarsComponentChangeDetectorRef.markForCheck();
      this.altarQuestConditionDivineunits = data;
    });
    this.socket.on('altarQuestConditionGaia', data => {
      this.altarsComponentChangeDetectorRef.markForCheck();
      this.altarQuestConditionGaia = data;
    });
    this.socket.on('altarQuestConditionHestia', data => {
      this.altarsComponentChangeDetectorRef.markForCheck();
      this.altarQuestConditionHestia = data;
    });
    this.socket.on('altarQuestConditionPrometheus', data => {
      this.altarsComponentChangeDetectorRef.markForCheck();
      this.altarQuestConditionPrometheus = data;
    });
  }

  ngOnDestroy() {
    this.socket.removeListener('altarQuestConditionDivineunits');
    this.socket.removeListener('altarQuestConditionGaia');
    this.socket.removeListener('altarQuestConditionHestia');
    this.socket.removeListener('altarQuestConditionPrometheus');
  }

  validateRes(altar: string, res: string) {
    this.socket.emit('altarQuestValidateRes', {
      altar: altar,
      res: res,
    });
  }

  altarCondition(name: string) {
    let condition = null;

    switch (name) {
      case 'divine_units':
        condition = this.altarQuestConditionDivineunits;
        break;
      case 'gaia_defender':
        condition = this.altarQuestConditionGaia;
        break;
      case 'hestia':
        condition = this.altarQuestConditionHestia;
        break;
      case 'prometheus':
        condition = this.altarQuestConditionPrometheus;
        break;
    }

    if (!condition) {
      return false;
    }

    for (const [key] of Object.entries(condition)) {
      if (
        (condition[key as keyof typeof condition] as { validated: number })
          .validated == 0
      ) {
        return false;
      }
    }
    return true;
  }

  validate(altar: string) {
    this.socket.emit('altarQuestValidate', {
      altar: altar,
    });
  }
}
