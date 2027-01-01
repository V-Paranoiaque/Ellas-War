import {
  ChangeDetectorRef,
  Component,
  OnDestroy,
  OnInit,
  inject,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslateDirective, TranslatePipe } from '@ngx-translate/core';

import { LocaleService } from '../../services/locale.service';
import { SocketComponent as Socket } from '../../services/socketio.service';
import { UserComponent as User } from '../../services/user.service';
import { IdToDivineBonusSubComponent } from '../city/id-to-divinebonus.sub-component';

interface ObjectiveStatus {
  points: number;
  mine: number;
  active: number;
  target: number;
}

interface ObjectiveSettings {
  quest: number;
  war_victory: number;
  member_max: number;
  member_min: number;
  active_min: number;
  rewards: { bonus_id: number; nb: number; level: number }[];
}

@Component({
  selector: 'app-alliance-objective',
  templateUrl: './alliance-objective.sub-component.html',
  imports: [
    CommonModule,
    IdToDivineBonusSubComponent,
    TranslateDirective,
    TranslatePipe,
  ],
})
export class AllianceObjectiveSubComponent implements OnInit, OnDestroy {
  private readonly changeDetectorRef = inject(ChangeDetectorRef);
  private readonly socket = inject(Socket);
  private readonly user = inject(User);
  readonly currentLocale = inject(LocaleService).currentLocale;

  public objective: ObjectiveStatus | null = null;

  ngOnInit() {
    this.socket.on('myAllianceObjective', (data: Partial<ObjectiveStatus>) => {
      this.changeDetectorRef.markForCheck();
      // Empty without alliance
      this.objective = data.target ? (data as ObjectiveStatus) : null;
    });
    this.socket.on('myAllianceObjectiveRefresh', () => {
      this.socket.emit('myAllianceObjective');
    });
    this.socket.emit('myAllianceObjective');
  }

  ngOnDestroy() {
    this.socket.removeListener('myAllianceObjective');
    this.socket.removeListener('myAllianceObjectiveRefresh');
  }

  get settings() {
    const datas = this.user.getProperty('datas') as {
      alliance_objective?: ObjectiveSettings;
    };
    return datas.alliance_objective;
  }

  /** The bonuses for the level of the player */
  get rewards() {
    const level = this.user.getPropertyNb('level');
    return (this.settings?.rewards ?? []).filter(
      reward => level >= reward.level
    );
  }

  get percent() {
    if (!this.objective) {
      return 0;
    }
    return Math.min(
      Math.floor((this.objective.points / this.objective.target) * 100),
      100
    );
  }
}
