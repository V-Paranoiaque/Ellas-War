import {
  Component,
  EventEmitter,
  Input,
  Output,
  inject,
} from '@angular/core';
import {
  TranslateDirective,
  TranslatePipe,
  TranslateService,
} from '@ngx-translate/core';
import { UserComponent as User } from '../../services/user.service';
import { ToolsComponent as Tools } from '../../services/tools.service';
import { CommonModule } from '@angular/common';

import { LocaleService } from '../../services/locale.service';
import { EwIconSubComponent } from '../../services/ew-icon.service';
import { IcIconComponent } from '../../services/ic-icon.service';

import bleedingEye from '@iconify/icons-game-icons/bleeding-eye';
import boltIcon from '@iconify/icons-fa6-solid/bolt';
import dotCircle from '@iconify/icons-fa6-solid/circle-dot';
import fireIcon from '@iconify/icons-fa6-solid/fire';
import gooeyEyedSun from '@iconify/icons-game-icons/gooey-eyed-sun';
import questionCircle from '@iconify/icons-fa6-regular/circle-question';
import swordIcon from '@iconify/icons-vaadin/sword';

/**
 * Result of an observation (Apollo) or a spy on a city,
 * with the actions available on this city
 */
@Component({
  selector: 'app-attacks-eye',
  templateUrl: './attacks-eye.sub-component.html',
  styleUrls: ['./attacks.component.css'],
  imports: [
    CommonModule,
    EwIconSubComponent,
    IcIconComponent,
    TranslateDirective,
    TranslatePipe,
  ],
})
export class AttacksEyeSubComponent {
  user = inject(User);
  translate = inject(TranslateService);
  readonly currentLocale = inject(LocaleService).currentLocale;

  @Input() targetProfile!: {
    membre_id: number;
    username: string;
    alliance: number;
    alliance_name: string;
    rank_name: string;
    level: number;
    field: number;
    victory: number;
    xp: number;
  };
  @Input() spyInfo!: {
    error: number;
    poseidon_wall: number;
    defense_wall: number;
    defenseType: number;
    unitiesNb: number;
    defenseNb: number;
    buildings: string[];
    unities: string[];
    ress: {
      food: number;
      water: number;
      wood: number;
      iron: number;
      stone: number;
      marble: number;
      grapes: number;
      wine: number;
      gold: number;
    };
  };
  @Input() attackPossible = 0;
  @Input() attackPossibleError = 0;
  @Input() furyPossible = 0;
  @Input() lightningPossible = 0;
  //Display the fury and lightning buttons
  @Input() showPowers = true;

  //Id of the targeted player
  @Output() spy = new EventEmitter<number>();
  @Output() observe = new EventEmitter<number>();
  @Output() prepareFury = new EventEmitter<number>();
  @Output() prepareLightning = new EventEmitter<number>();
  @Output() prepareAttack = new EventEmitter<number>();

  Object = Object;
  Tools = Tools;

  //Icons
  bleedingEyes = bleedingEye;
  boltIcon = boltIcon;
  dotCircle = dotCircle;
  fireIcon = fireIcon;
  gooeyEyedSun = gooeyEyedSun;
  questionCircle = questionCircle;
  swordIcon = swordIcon;

  isProtected() {
    if (this.spyInfo.unitiesNb > 0 || this.spyInfo.defenseNb > 0) {
      return true;
    }

    return false;
  }
}
