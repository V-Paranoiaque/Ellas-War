import { jest } from '@jest/globals';
import { TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { SocketComponent as Socket } from '../../services/socketio.service';
import { UserComponent as User } from '../../services/user.service';
import { PlatformService } from '../../services/platform.service';
import { appConfig } from '../app.config.spec';

import { Admin2faComponent } from './admin-2fa.component';

type Listener = (data: object) => void;

describe('Admin2faComponent', () => {
  let listeners: Record<string, Listener>;
  let emit: jest.Mock;
  let platform: PlatformService;

  const passkey = { id: 7, type: 'passkey', name: 'YubiKey', created: 1 };
  const totp = { id: 8, type: 'totp', name: '', created: 1, last_used: 2 };
  const status = { list: [] as object[], totp: true, error: false };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      imports: [...appConfig.imports],
      providers: [...appConfig.providers],
    }).compileComponents();

    const socket = TestBed.inject(Socket);
    socket.url = 'https://dev.ellaswar.com';
    listeners = {};
    emit = jest.fn();
    jest.spyOn(socket, 'emit').mockImplementation(emit as typeof socket.emit);
    jest.spyOn(socket, 'on').mockImplementation((name, callback) => {
      listeners[name] = callback as unknown as Listener;
      return () => undefined;
    });
    TestBed.inject(User).setUser({ rank: 5, mstatus: 1 });
    platform = TestBed.inject(PlatformService);
    jest.spyOn(platform, 'passkeyPossible').mockReturnValue(true);
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  function create() {
    const fixture = TestBed.createComponent(Admin2faComponent);
    fixture.detectChanges();
    return { fixture, app: fixture.componentInstance };
  }

  it('adds an authenticator', () => {
    const { fixture, app } = create();
    expect(emit).toHaveBeenCalledWith('twoFactor');
    listeners['twoFactor'](status);
    app.add('totp');
    expect(emit).toHaveBeenLastCalledWith('twoFactorNew', {
      type: 'totp',
      name: '',
      code: '',
    });

    listeners['twoFactorNew']({ secret: 'ABCD' });
    fixture.detectChanges();
    const page = fixture.nativeElement as HTMLElement;
    const link = page.querySelector('a[href^="otpauth:"]');
    expect(link?.textContent).toBe('ABCD');
    expect(link?.getAttribute('href')).toBe(
      'otpauth://totp/Ellas%20War:dev.ellaswar.com?issuer=Ellas%20War&secret=ABCD'
    );
    const src = page.querySelector('img[width="240"]')?.getAttribute('src');
    expect(decodeURIComponent(src ?? '')).toMatch(
      /^data:image\/svg\+xml,<svg.*<\/svg>$/s
    );

    app.newCode = ' 123456 ';
    app.save();
    expect(emit).toHaveBeenLastCalledWith('twoFactorSave', {
      answer: '123456',
    });

    // A wrong code keeps the secret on the screen
    listeners['twoFactor']({ ...status, error: true });
    expect(app.secret).toBe('ABCD');
    listeners['twoFactor']({ ...status, list: [totp] });
    expect(app.secret).toBe('');
  });

  it('removes a method with a code', () => {
    const { fixture, app } = create();
    listeners['twoFactor']({ ...status, list: [totp, passkey] });
    fixture.detectChanges();
    app.code = '654321';
    app.remove(8);
    expect(emit).toHaveBeenLastCalledWith('twoFactorDelete', {
      id: 8,
      code: '654321',
    });
    expect(app.code).toBe('');
  });

  it('removes a method with a passkey', async () => {
    const { app } = create();
    jest.spyOn(platform, 'passkeyGet').mockResolvedValue({ id: 'answer' });
    listeners['twoFactor']({ ...status, list: [passkey] });
    app.remove(7);
    expect(emit).toHaveBeenLastCalledWith('twoFactorProof');

    listeners['twoFactorProof']({});
    await Promise.resolve();
    expect(emit).toHaveBeenLastCalledWith('twoFactorDelete', {
      id: 7,
      passkey: { id: 'answer' },
    });
  });

  it('adds a passkey, or shows an error if it is cancelled', async () => {
    const { app } = create();
    jest
      .spyOn(platform, 'passkeyCreate')
      .mockResolvedValueOnce({ id: 'new' })
      .mockRejectedValueOnce(new Error('cancelled'));
    listeners['twoFactor']({ ...status });

    listeners['twoFactorNew']({ options: {} });
    await Promise.resolve();
    expect(emit).toHaveBeenLastCalledWith('twoFactorSave', {
      answer: { id: 'new' },
    });

    listeners['twoFactorNew']({ options: {} });
    await new Promise(resolve => setTimeout(resolve));
    expect(app.status?.error).toBe(true);
  });
});
