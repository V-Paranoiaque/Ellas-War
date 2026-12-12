import { RouterModule } from '@angular/router';
import {
  Component,
  Input,
  inject,
} from '@angular/core';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';

import circleIcon from '@iconify/icons-fa6-regular/circle';
import circleDot from '@iconify/icons-fa6-regular/circle-dot';

import { IcIconComponent } from '../../services/ic-icon.service';

interface DiscoverMenuItem {
  name: string;
  route: string;
  label: string;
}

@Component({
  selector: 'app-discoverthegame-menu',
  templateUrl: './discoverthegame-menu.sub-component.html',
  imports: [IcIconComponent, RouterModule, TranslatePipe],
})
export class DiscoverthegameMenuSubComponent {
  translate = inject(TranslateService);

  @Input()
  name!: string;

  readonly items: DiscoverMenuItem[] = [
    { name: 'home', route: '/discoverthegame', label: 'City' },
    { name: 'constructions', route: '/discoverthegame/constructions', label: 'Constructions' },
    { name: 'treasure', route: '/discoverthegame/treasure', label: 'Treasure' },
    { name: 'temples', route: '/discoverthegame/temples', label: 'Temples' },
    { name: 'recruitment', route: '/discoverthegame/recruitment', label: 'Recruitment' },
    { name: 'army', route: '/discoverthegame/army', label: 'Army' },
    { name: 'attack', route: '/discoverthegame/attack', label: 'Offensive strategy' },
    { name: 'defense', route: '/discoverthegame/defense', label: 'Defensive strategy' },
    { name: 'agora', route: '/discoverthegame/trade', label: 'Agora' },
  ];

  circleIcon = circleIcon;
  circleDot = circleDot;
}
