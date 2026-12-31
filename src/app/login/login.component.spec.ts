import { jest } from '@jest/globals';
import { TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { SocketComponent as Socket } from '../../services/socketio.service';
import { PlatformService } from '../../services/platform.service';
import { appConfig } from '../app.config.spec';

import { LoginComponent } from './login.component';
import { environment } from '../../environments/environment';

describe('LoginComponent', () => {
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
    const fixture = TestBed.createComponent(LoginComponent);
    const app = fixture.componentInstance;

    fixture.detectChanges();
    expect(app).toBeTruthy();
  });

  it('asks for the 2FA', async () => {
    const listeners: Record<string, (data: unknown) => void> = {};
    const emit = jest.spyOn(socket, 'emit').mockImplementation(() => undefined);
    jest.spyOn(socket, 'on').mockImplementation((name, callback) => {
      listeners[name] = callback as unknown as (data: unknown) => void;
      return () => undefined;
    });
    const platform = TestBed.inject(PlatformService);
    jest.spyOn(platform, 'passkeyPossible').mockReturnValue(true);
    jest
      .spyOn(platform, 'passkeyGet')
      .mockResolvedValueOnce({ id: 'key' })
      .mockRejectedValueOnce(new Error('cancelled'));

    const fixture = TestBed.createComponent(LoginComponent);
    const app = fixture.componentInstance;
    const page = fixture.nativeElement as HTMLElement;
    fixture.detectChanges();
    expect(page.querySelector('#twoFactorCode')).toBeNull();

    app.onSubmit({ username: 'player', password: 'master' });
    expect(emit).toHaveBeenLastCalledWith(
      'connection',
      expect.objectContaining({
        extra: expect.objectContaining({ twoFactor: 1 }) as object,
      })
    );

    // Code
    const question = { code: true, options: {} };
    listeners['connectionTwoFactor'](question);
    fixture.detectChanges();
    expect(page.querySelector('#twoFactorCode')).not.toBeNull();
    expect(page.querySelector('form.d-none #username')).not.toBeNull();
    app.twoFactorCode = '123456';
    app.sendCode();
    expect(emit).toHaveBeenLastCalledWith('connectionTwoFactor', {
      code: '123456',
    });

    // Wrong code: refused, then asked again
    listeners['connection']('');
    expect(app.twoFactor).toBeUndefined();
    listeners['connectionTwoFactor'](question);
    expect(app.twoFactor).toEqual(question);
    expect(app.twoFactorCode).toBe('');
    expect(app.loginError).toBe(1);

    // Passkey
    app.sendPasskey({});
    await Promise.resolve();
    expect(emit).toHaveBeenLastCalledWith('connectionTwoFactor', {
      passkey: { id: 'key' },
    });
    expect(app.loginError).toBe(0);
    app.sendPasskey({});
    await new Promise(resolve => setTimeout(resolve));
    expect(app.loginError).toBe(1);
    jest.restoreAllMocks();
  });
});
