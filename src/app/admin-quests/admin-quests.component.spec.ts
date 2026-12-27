import { TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { SocketComponent as Socket } from '../../services/socketio.service';
import { appConfig } from '../app.config.spec';

import { AdminQuestsComponent } from './admin-quests.component';
import { environment } from '../../environments/environment';

describe('AdminQuestsComponent', () => {
  let socket: Socket;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      imports: [
        ...appConfig.imports
      ],
      providers: [...appConfig.providers],
    }).compileComponents();
    socket = TestBed.inject(Socket);
    socket.setupSocketConnection(environment.SERVER_DEV);
  });

  it('should create the service', () => {
    const fixture = TestBed.createComponent(AdminQuestsComponent);
    const app = fixture.componentInstance;

    fixture.detectChanges();
    expect(app).toBeTruthy();
  });

  it('should only accept the quests the server can save', () => {
    const app = TestBed.createComponent(AdminQuestsComponent).componentInstance;
    const quest = {
      id: 0,
      difficulty: 1,
      goal: '5000000',
      level: 2,
      levelmax: 0,
      reward: 1,
      type: '21',
    };

    app.resetQuest();
    expect(app.questValid()).toBe(false);
    app.questInfo = quest;
    expect(app.questValid()).toBe(true);
    app.questInfo = { ...quest, goal: '0' };
    expect(app.questValid()).toBe(false);
    app.questInfo = { ...quest, reward: 0 };
    expect(app.questValid()).toBe(false);
    app.questInfo = { ...quest, levelmax: 1 };
    expect(app.questValid()).toBe(false);
    app.questInfo = { ...quest, level: 11 };
    expect(app.questValid()).toBe(false);
    app.questInfo = { ...quest, level: 1.5 };
    expect(app.questValid()).toBe(false);
    app.questInfo = { ...quest, reward: 256 };
    expect(app.questValid()).toBe(false);
    app.questInfo = { ...quest, goal: '4294967296' };
    expect(app.questValid()).toBe(false);
  });

  it('should offer and display every quest type', () => {
    const fixture = TestBed.createComponent(AdminQuestsComponent);
    const types = Array.from({ length: 21 }, (_v, i) => i + 1);

    fixture.componentInstance.adminQuestList = types.map(type => ({
      quest_id: type,
      quest_reward: 1,
      quest_difficulty: 1,
      quest_level: 0,
      quest_goal: 2,
      quest_type: type,
      quest_levelmax: 0,
    }));
    fixture.detectChanges();

    const page = fixture.nativeElement as HTMLElement;
    const options = page.querySelectorAll('#QuestEdit select')[0].children;
    expect(Array.from(options, option => option.getAttribute('value'))).toEqual(
      types.map(String)
    );
    const titles = page.querySelectorAll('app-admin-quests-title');
    expect(titles.length).toBe(types.length);
    titles.forEach(title => expect(title.textContent?.trim()).toBeTruthy());
  });
});
