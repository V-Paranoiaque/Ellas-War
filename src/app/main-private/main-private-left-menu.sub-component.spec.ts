import { TestBed } from '@angular/core/testing';
import { jest } from '@jest/globals';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { SocketComponent as Socket } from '../../services/socketio.service';
import { UserComponent as User } from '../../services/user.service';
import { appConfig } from '../app.config.spec';

import { MainPrivateLeftMenuSubComponent } from './main-private-left-menu.sub-component';
import { environment } from '../../environments/environment';

describe('MainPrivateLeftMenuSubComponent', () => {
  let socket: Socket;
  let favicon: HTMLLinkElement;

  beforeEach(async () => {
    favicon = document.createElement('link');
    favicon.id = 'favicon';
    document.head.appendChild(favicon);
    jest.spyOn(HTMLMediaElement.prototype, 'load').mockImplementation(() => {
      return;
    });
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

  afterEach(() => {
    favicon.remove();
    jest.restoreAllMocks();
  });

  it('should create the service', () => {
    const fixture = TestBed.createComponent(MainPrivateLeftMenuSubComponent);
    const app = fixture.componentInstance;

    fixture.detectChanges();
    expect(app).toBeTruthy();
  });

  it('should reset the favicon only when disconnected', () => {
    const user = TestBed.inject(User);

    for (const [mstatus, icon] of [
      [1, 'favicon-notif.png'],
      [0, 'favicon-normal.png'],
    ] as const) {
      const fixture = TestBed.createComponent(MainPrivateLeftMenuSubComponent);
      favicon.href = 'assets/favicon-notif.png';
      user.setProperty('mstatus', mstatus);
      fixture.destroy();
      expect(favicon.href).toContain(icon);
    }
  });
});
