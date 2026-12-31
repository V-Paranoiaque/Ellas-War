import { jest } from '@jest/globals';
import { TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { SocketComponent as Socket } from '../../services/socketio.service';
import { UserComponent as User } from '../../services/user.service';
import { appConfig } from '../app.config.spec';

import { AdminHashComponent } from './admin-hash.component';

describe('AdminHashComponent', () => {
  let answer: (hash: string) => void;
  let emit: jest.Mock;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      imports: [...appConfig.imports],
      providers: [...appConfig.providers],
    }).compileComponents();

    const socket = TestBed.inject(Socket);
    emit = jest.fn();
    jest.spyOn(socket, 'emit').mockImplementation(emit as typeof socket.emit);
    jest.spyOn(socket, 'on').mockImplementation((name, callback) => {
      if (name === 'adminPasswordHash') {
        answer = callback as unknown as typeof answer;
      }
      return () => undefined;
    });
    TestBed.inject(User).setUser({ rank: 5, mstatus: 1 });
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  function create() {
    const fixture = TestBed.createComponent(AdminHashComponent);
    fixture.detectChanges();
    return { fixture, app: fixture.componentInstance };
  }

  it('shows the hash of the server', () => {
    const { fixture, app } = create();
    app.playerId = 2;
    app.password = 'mypassword';
    app.calculate();
    expect(emit).toHaveBeenCalledWith('adminPasswordHash', {
      id: 2,
      password: 'mypassword',
    });

    answer('$s$test');
    fixture.detectChanges();
    const page = fixture.nativeElement as HTMLElement;
    expect(page.querySelector('code')?.textContent).toBe('$s$test');
  });

  it('needs a player and a password', () => {
    const { app } = create();
    app.calculate();
    app.playerId = 2;
    app.calculate();
    expect(emit).not.toHaveBeenCalledWith(
      'adminPasswordHash',
      expect.anything()
    );
  });
});
