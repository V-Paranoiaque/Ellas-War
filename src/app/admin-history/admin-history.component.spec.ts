import { TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { SocketComponent as Socket } from '../../services/socketio.service';
import { appConfig } from '../app.config.spec';

import { AdminHistoryComponent } from './admin-history.component';
import { environment } from '../../environments/environment';

describe('AdminHistoryComponent', () => {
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
    const fixture = TestBed.createComponent(AdminHistoryComponent);
    const app = fixture.componentInstance;

    fixture.detectChanges();
    expect(app).toBeTruthy();
  });

  it('does not throw on malformed history data', () => {
    const fixture = TestBed.createComponent(AdminHistoryComponent);
    const app = fixture.componentInstance;

    expect(app.parseData('{bad json').player_id).toEqual(0);
    expect(app.parseData('{"player_id":4}').player_id).toEqual(4);
  });
});
