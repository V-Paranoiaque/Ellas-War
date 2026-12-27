import { jest } from '@jest/globals';
import { TestBed } from '@angular/core/testing';
import { Capacitor } from '@capacitor/core';
import { PlatformService } from './platform.service';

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
});
