import { TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { SocketComponent as Socket } from '../../services/socketio.service';
import { appConfig } from '../app.config.spec';

import { SuccessInfoPopupSubComponent } from './success-info-popup.sub-component';
import { environment } from '../../environments/environment';

describe('SuccessInfoPopupSubComponent', () => {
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
    const fixture = TestBed.createComponent(SuccessInfoPopupSubComponent);
    const app = fixture.componentInstance;
    app.successType = {
      selected: 1,
    };

    fixture.detectChanges();
    expect(app).toBeTruthy();
  });

  it('should display the steps obtained and the next one', () => {
    const fixture = TestBed.createComponent(SuccessInfoPopupSubComponent);
    const app = fixture.componentInstance;
    app.successType = { selected: 1 };
    app.statsPlayer.daily_quests = 12;
    app.hfDisplay = [{ id: 159, type: 1 }];
    // 153 is in another category
    app.hfNext = [
      { id: 160, type: 1 },
      { id: 153, type: 6 },
    ];
    app.calculate();

    fixture.detectChanges();
    const cards = (fixture.nativeElement as HTMLElement).querySelectorAll(
      'app-success-card'
    );
    expect(cards.length).toBe(2);
    expect(cards[0].classList.contains('text-secondary')).toBe(false);
    expect(cards[1].classList.contains('text-secondary')).toBe(true);
    expect(cards[1].textContent).toContain('Daily hero');
    expect(cards[1].textContent).toContain('12');
  });

  it('should display the progress of the sea battles', () => {
    const fixture = TestBed.createComponent(SuccessInfoPopupSubComponent);
    const app = fixture.componentInstance;
    app.successType = { selected: 5 };
    app.statsPlayer.gagner = 11;
    app.statsPlayer.sb_win = 22;
    app.statsPlayer.sb_participate = 33;
    app.hfNext = [
      { id: 142, type: 5 },
      { id: 148, type: 5 },
    ];
    app.calculate();

    fixture.detectChanges();
    const cards = (fixture.nativeElement as HTMLElement).querySelectorAll(
      'app-success-card'
    );
    expect(cards.length).toBe(2);
    expect(cards[0].textContent).toContain('33');
    expect(cards[1].textContent).toContain('22');
  });
});
