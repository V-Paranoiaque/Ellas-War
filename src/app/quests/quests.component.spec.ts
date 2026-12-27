import { TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { SocketComponent as Socket } from '../../services/socketio.service';
import { appConfig } from '../app.config.spec';

import { QuestsComponent } from './quests.component';
import { environment } from '../../environments/environment';

describe('QuestsComponent', () => {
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
    const fixture = TestBed.createComponent(QuestsComponent);
    const app = fixture.componentInstance;

    fixture.detectChanges();
    expect(app).toBeTruthy();
  });

  it('should display every daily quest', () => {
    const fixture = TestBed.createComponent(QuestsComponent);
    const app = fixture.componentInstance;
    const types = Array.from({ length: 21 }, (_v, i) => i + 1);

    jest.spyOn(app.user, 'getPropertyNb').mockReturnValue(1);
    jest.spyOn(app, 'getMyQuestList').mockReturnValue(
      types.map(type => ({
        quest_id: type,
        reward_ress: 'drachma',
        reward_quantity: 1,
        quest_validated: 0,
        quest_current: 0,
        quest_goal: 2,
        quest_reward: 1,
        quest_type: type,
      }))
    );
    fixture.detectChanges();

    const page = fixture.nativeElement as HTMLElement;
    const quests = page.querySelectorAll('app-quests-daily');
    expect(quests.length).toBe(types.length);
    // A link to the page where the quest is done
    quests.forEach(quest =>
      expect(quest.querySelector('a.btn-primary')).toBeTruthy()
    );
  });
});
