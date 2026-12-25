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
import { ToolsComponent as Tools } from '../../services/tools.service';
import { MainLeftSubComponent } from '../main/main-left.sub-component';
import { MainRightSubComponent } from '../main/main-right.sub-component';
import { QuestsAltarsMenuSubComponent } from '../quests/quests-altars-menu.sub-component';
import { QuestsLevelMenuSubComponent } from '../quests/quests-level-menu.sub-component';
import { QuestsMissionsSubComponent } from '../quests/quests-missions.sub-component';

@Component({
  templateUrl: './games.component.html',
  styleUrls: ['./games.component.css'],
  imports: [
    CommonModule,
    EwIconSubComponent,
    MainLeftSubComponent,
    MainRightSubComponent,
    QuestsAltarsMenuSubComponent,
    QuestsLevelMenuSubComponent,
    QuestsMissionsSubComponent,
    TranslateDirective,
    TranslatePipe,
  ],
})
export class GamesComponent implements OnInit, OnDestroy {
  private readonly gamesComponentChangeDetectorRef = inject(ChangeDetectorRef);
  private readonly socket = inject(Socket);
  user = inject(User);
  translate = inject(TranslateService);
  readonly currentLocale = inject(LocaleService).currentLocale;
  Tools = Tools;

  // Same ids as the server
  readonly QUIZ = 1;
  readonly LABYRINTH = 2;
  readonly STRATEGOS = 3;

  // Same order as the server: up, right, down, left
  readonly moves = [
    { label: '↑', name: 'Up', y: -1, x: 0 },
    { label: '→', name: 'Right', y: 0, x: 1 },
    { label: '↓', name: 'Down', y: 1, x: 0 },
    { label: '←', name: 'Left', y: 0, x: -1 },
  ];

  public games?: {
    day: number;
    quiz: { question: string; choices: string[] }[];
    labyrinth: string[];
    strategos: { units: string[]; enemies: string[] };
    results: { game_id: number; reward: number }[];
  };

  public quiz: number[] = [];
  public path: number[] = [];
  public position = { y: 1, x: 1 };
  public order: number[] = [];

  ngOnInit() {
    this.user.checkPermissions([1]);

    this.socket.on('gamesList', data => {
      this.gamesComponentChangeDetectorRef.markForCheck();
      const games = data as unknown as NonNullable<typeof this.games>;
      // New puzzles
      if (this.games?.day !== games.day) {
        this.quiz = [];
        this.order = [];
        this.labyrinthReset();
      }
      this.games = games;
    });

    this.socket.emit('gamesList');
  }

  ngOnDestroy() {
    this.socket.removeListener('gamesList');
  }

  getResult(game: number) {
    return this.games?.results.find(result => result.game_id === game);
  }

  play(game: number, answer: number[]) {
    this.socket.emit('gamesPlay', {
      game: game,
      day: this.games?.day,
      answer: answer,
    });
  }

  quizReady() {
    return this.games?.quiz.every((_, i) => this.quiz[i] >= 0);
  }

  labyrinthMove(move: number) {
    const y = this.position.y + this.moves[move].y;
    const x = this.position.x + this.moves[move].x;

    if (this.games?.labyrinth[y][x] === ' ') {
      this.position = { y, x };
      this.path.push(move);
    }
  }

  labyrinthReset() {
    this.path = [];
    this.position = { y: 1, x: 1 };
  }

  isExit(y: number, x: number) {
    const exit = (this.games?.labyrinth.length ?? 0) - 2;
    return y === exit && x === exit;
  }
}
