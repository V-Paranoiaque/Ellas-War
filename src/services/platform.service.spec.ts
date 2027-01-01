import { jest } from '@jest/globals';
import { TestBed } from '@angular/core/testing';
import { Capacitor } from '@capacitor/core';
import { PlatformService } from './platform.service';

const mockSocialLogin = {
  initialize: jest.fn<(options: object) => Promise<void>>(),
  login: jest.fn<(options: object) => Promise<object>>(),
};
jest.mock('@capgo/capacitor-social-login', () => ({
  SocialLogin: mockSocialLogin,
}));

const mockMessaging = {
  requestPermissions: jest.fn<() => Promise<object>>(),
  getToken: jest.fn<(options?: object) => Promise<object>>(),
};
jest.mock('@capacitor-firebase/messaging', () => ({
  FirebaseMessaging: mockMessaging,
}));
jest.mock('firebase/app', () => ({ initializeApp: jest.fn() }));

describe('PlatformService', () => {
  let service: PlatformService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PlatformService);
  });

  afterEach(() => {
    delete window.ewElectron;
    delete window.ewSailfish;
    delete window.ewUbuntuTouch;
    jest.restoreAllMocks();
  });

  it('detects the web platform', () => {
    expect(service.getPlatform()).toBe('web');
    expect(service.isNative()).toBe(false);
    expect(service.getPlatformCss()).toBe('platform.css');
  });

  it('uses the passkeys on the website only', async () => {
    expect(service.passkeyPossible()).toBe(false);

    const credential = { toJSON: () => ({ id: 'key' }) };
    const credentials = {
      get: jest.fn(() => Promise.resolve(credential)),
      create: jest.fn(() => Promise.resolve(credential)),
    };
    Object.defineProperty(navigator, 'credentials', {
      value: credentials,
      configurable: true,
    });
    Object.defineProperty(window, 'PublicKeyCredential', {
      value: {
        parseRequestOptionsFromJSON: (options: object) => options,
        parseCreationOptionsFromJSON: (options: object) => options,
      },
      configurable: true,
    });

    expect(service.passkeyPossible()).toBe(true);
    expect(await service.passkeyGet({ a: 1 })).toEqual({ id: 'key' });
    expect(credentials.get).toHaveBeenCalledWith({ publicKey: { a: 1 } });
    expect(await service.passkeyCreate({ b: 1 })).toEqual({ id: 'key' });
    expect(credentials.create).toHaveBeenCalledWith({ publicKey: { b: 1 } });

    window.ewElectron = {
      platform: 'electron',
      openExternal: () => Promise.resolve(),
    };
    expect(service.passkeyPossible()).toBe(false);

    Reflect.deleteProperty(navigator, 'credentials');
    Reflect.deleteProperty(window, 'PublicKeyCredential');
  });

  it('detects electron through the preload bridge', () => {
    const openExternal = jest.fn((url: string) => Promise.resolve(void url));
    window.ewElectron = { platform: 'electron', openExternal };

    expect(service.getPlatform()).toBe('electron');
    expect(service.getPlatformCss()).toBe('platform-electron.css');

    service.openExternal('https://ellaswar.com');
    expect(openExternal).toHaveBeenCalledWith('https://ellaswar.com');
  });

  it('detects sailfish through the injected bridge', () => {
    const openExternal = jest.fn((url: string) => Promise.resolve(void url));
    window.ewSailfish = { platform: 'sailfish', openExternal };

    expect(service.getPlatform()).toBe('sailfish');
    expect(service.getPlatformCss()).toBe('platform-sailfish.css');
    // Not a Capacitor app: Google login uses the server side OAuth flow
    expect(service.isNative()).toBe(false);

    service.openExternal('https://ellaswar.com');
    expect(openExternal).toHaveBeenCalledWith('https://ellaswar.com');
  });

  it('detects ubuntu touch through the injected bridge', () => {
    const openExternal = jest.fn((url: string) => Promise.resolve(void url));
    window.ewUbuntuTouch = { platform: 'ubuntutouch', openExternal };

    expect(service.getPlatform()).toBe('ubuntutouch');
    expect(service.getPlatformCss()).toBe('platform-ubuntutouch.css');
    expect(service.isNative()).toBe(false);

    service.openExternal('https://ellaswar.com');
    expect(openExternal).toHaveBeenCalledWith('https://ellaswar.com');
  });

  it('detects android through Capacitor', () => {
    jest.spyOn(Capacitor, 'getPlatform').mockReturnValue('android');
    expect(service.getPlatform()).toBe('android');
    expect(service.getPlatformCss()).toBe('platform-android.css');
  });

  it('opens external links with window.open outside native shells', () => {
    const open = jest.spyOn(window, 'open').mockImplementation(() => null);
    service.openExternal('https://ellaswar.com');
    expect(open).toHaveBeenCalledWith(
      'https://ellaswar.com',
      '_blank',
      'noopener'
    );
  });

  it('returns the ID token of the native Microsoft login', async () => {
    const redirectUrl = 'com.ellaswar.ewnextmobile://auth/microsoft';
    mockSocialLogin.initialize.mockResolvedValue();
    mockSocialLogin.login.mockResolvedValue({ result: { idToken: 'token' } });

    expect(await service.microsoftLogin('client', redirectUrl)).toBe('token');
    expect(mockSocialLogin.initialize).toHaveBeenCalledWith({
      oauth2: {
        microsoft: expect.objectContaining({ appId: 'client', redirectUrl }),
      },
    });
    expect(mockSocialLogin.login).toHaveBeenCalledWith({
      provider: 'oauth2',
      options: { providerId: 'microsoft' },
    });

    mockSocialLogin.login.mockResolvedValue({ result: { idToken: null } });
    await expect(service.microsoftLogin('client', redirectUrl)).rejects.toThrow(
      'No Microsoft ID token received'
    );
  });

  it('registers the apps and the website for the notifications', async () => {
    const config = { vapidKey: 'key' };
    mockMessaging.requestPermissions.mockResolvedValue({ receive: 'granted' });
    mockMessaging.getToken.mockResolvedValue({ token: 'device' });
    const worker = { register: jest.fn(), ready: Promise.resolve('worker') };
    Object.defineProperty(navigator, 'serviceWorker', {
      value: worker,
      configurable: true,
    });

    expect(service.pushPossible(config)).toBe(false);
    Object.defineProperty(window, 'PushManager', {
      value: {},
      configurable: true,
    });
    expect(service.pushPossible({ vapidKey: '' })).toBe(false);
    expect(service.pushPossible(config)).toBe(true);
    expect(await service.pushToken(config)).toBe('device');
    expect(mockMessaging.getToken).toHaveBeenCalledWith({
      vapidKey: 'key',
      serviceWorkerRegistration: 'worker',
    });

    jest.spyOn(Capacitor, 'isNativePlatform').mockReturnValue(true);
    expect(await service.pushToken()).toBe('device');
    mockMessaging.requestPermissions.mockResolvedValue({ receive: 'denied' });
    await expect(service.pushToken()).rejects.toThrow('refused');
  });
});
