import { Injectable, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Capacitor } from '@capacitor/core';
import type { FirebaseOptions } from 'firebase/app';

/** Public config of the Firebase web app, given by the server */
export type PushConfig = FirebaseOptions & { vapidKey: string };

/**
 * Platforms the front-end can run on:
 * - web: regular browser (ellaswar.com, dev server)
 * - android / ios: Capacitor native shell
 * - electron: desktop shell (see electron/main.cjs)
 * - sailfish: Sailfish OS native shell (see sailfish/)
 * - ubuntutouch: Ubuntu Touch native shell (see ubuntu-touch/)
 */
export type AppPlatform =
  | 'web'
  | 'android'
  | 'ios'
  | 'electron'
  | 'sailfish'
  | 'ubuntutouch';

/** API exposed by electron/preload.cjs through contextBridge */
export interface ElectronBridge {
  platform: 'electron';
  openExternal: (url: string) => Promise<void>;
}

/** API injected by the Sailfish OS local server (sailfish/bridge/bridge.js) */
export interface SailfishBridge {
  platform: 'sailfish';
  openExternal: (url: string) => Promise<void>;
}

/** API injected by the Ubuntu Touch local server (ubuntu-touch/bridge/bridge.js) */
export interface UbuntuTouchBridge {
  platform: 'ubuntutouch';
  openExternal: (url: string) => Promise<void>;
}

declare global {
  interface Window {
    ewElectron?: ElectronBridge;
    ewSailfish?: SailfishBridge;
    ewUbuntuTouch?: UbuntuTouchBridge;
  }
}

@Injectable({ providedIn: 'root' })
export class PlatformService {
  private readonly platformId = inject(PLATFORM_ID);

  /** False while the page is rendered on the server (SSR) */
  isBrowser(): boolean {
    return isPlatformBrowser(this.platformId);
  }

  getPlatform(): AppPlatform {
    if (!this.isBrowser()) {
      return 'web';
    }
    if (window.ewElectron) {
      return 'electron';
    }
    if (window.ewSailfish) {
      return 'sailfish';
    }
    if (window.ewUbuntuTouch) {
      return 'ubuntutouch';
    }
    const platform = Capacitor.getPlatform();
    if (platform === 'android' || platform === 'ios') {
      return platform;
    }
    return 'web';
  }

  /** True inside the Capacitor Android/iOS shell */
  isNative(): boolean {
    return Capacitor.isNativePlatform();
  }

  /** Platform specific stylesheet, relative to assets/styles/ */
  getPlatformCss(): string {
    const platform = this.getPlatform();
    return platform === 'web'
      ? 'platform.css'
      : 'platform-' + platform + '.css';
  }

  /** Open an URL in the system browser */
  openExternal(url: string): void {
    const bridge =
      window.ewElectron ?? window.ewSailfish ?? window.ewUbuntuTouch;
    if (bridge) {
      void bridge.openExternal(url);
    } else {
      window.open(url, '_blank', 'noopener');
    }
  }

  /**
   * Security keys and passkeys: only on the website (the apps have another
   * origin), with a browser able to read the options of the server
   */
  passkeyPossible(): boolean {
    return (
      this.isBrowser() &&
      this.getPlatform() === 'web' &&
      typeof window.PublicKeyCredential?.parseRequestOptionsFromJSON ===
        'function'
    );
  }

  /** iOS, Sailfish OS and Ubuntu Touch have no notifications */
  pushPossible(config?: PushConfig): boolean {
    if (!this.isBrowser()) {
      return false;
    }
    const platform = this.getPlatform();
    return platform === 'web'
      ? !!config?.vapidKey && 'PushManager' in window
      : ['android', 'electron'].includes(platform);
  }

  /**
   * Ask the permission, and return the address of this device for the server.
   * Empty on Electron, notified by the socket. Rejected if the player refuses
   */
  async pushToken(config?: PushConfig): Promise<string> {
    if (this.getPlatform() === 'electron') {
      return '';
    }
    // Loaded on demand, like the sign-in
    if (!this.isNative()) {
      const { initializeApp } = await import('firebase/app');
      initializeApp(config!);
    }
    const { FirebaseMessaging } = await import('@capacitor-firebase/messaging');
    const { receive } = await FirebaseMessaging.requestPermissions();
    if (receive !== 'granted') {
      throw new Error('Notifications refused');
    }
    if (this.isNative()) {
      return (await FirebaseMessaging.getToken()).token;
    }
    await navigator.serviceWorker.register('/sw.js');
    const res = await FirebaseMessaging.getToken({
      vapidKey: config!.vapidKey,
      serviceWorkerRegistration: await navigator.serviceWorker.ready,
    });
    return res.token;
  }

  /** Notification of the desktop app, when its window is not used */
  pushShow(body: string): void {
    if (this.getPlatform() === 'electron' && !document.hasFocus()) {
      new Notification('Ellas War', { body }).onclick = () => window.focus();
    }
  }

  /** Use a registered key. Rejected if the player cancels */
  async passkeyGet(options: object): Promise<object> {
    const res = await navigator.credentials.get({
      publicKey: PublicKeyCredential.parseRequestOptionsFromJSON(
        options as PublicKeyCredentialRequestOptionsJSON
      ),
    });
    return (res as PublicKeyCredential).toJSON() as object;
  }

  /** Register a new key. Rejected if the player cancels */
  async passkeyCreate(options: object): Promise<object> {
    const res = await navigator.credentials.create({
      publicKey: PublicKeyCredential.parseCreationOptionsFromJSON(
        options as PublicKeyCredentialCreationOptionsJSON
      ),
    });
    return (res as PublicKeyCredential).toJSON() as object;
  }

  /**
   * Native Google sign-in (Android Credential Manager / iOS SDK).
   * Returns the Google ID token to send to the server. On iOS the server
   * client id is the web one, so the token audience is the same everywhere.
   */
  async googleLogin(webClientId: string, iOSClientId: string): Promise<string> {
    // Loaded on demand to keep the plugin out of the web bundle
    const { SocialLogin } = await import('@capgo/capacitor-social-login');
    // Only the ID token is needed: skip the extra OAuth authorization step
    await SocialLogin.initialize({
      google: {
        webClientId,
        iOSClientId,
        iOSServerClientId: webClientId,
        skipAuthOnlyAuthorizationAfterSignIn: true,
      },
    });
    const res = await SocialLogin.login({ provider: 'google', options: {} });
    const result = res.result as { idToken?: string | null };
    if (!result.idToken) {
      throw new Error('No Google ID token received');
    }
    return result.idToken;
  }

  /**
   * Native Microsoft sign-in (secure login page opened by the plugin).
   * Returns the Microsoft ID token to send to the server.
   */
  async microsoftLogin(clientId: string, redirectUrl: string): Promise<string> {
    const { SocialLogin } = await import('@capgo/capacitor-social-login');
    const baseUrl = 'https://login.microsoftonline.com/common/oauth2/v2.0';
    await SocialLogin.initialize({
      oauth2: {
        microsoft: {
          appId: clientId,
          authorizationBaseUrl: baseUrl + '/authorize',
          accessTokenEndpoint: baseUrl + '/token',
          redirectUrl,
          scope: 'openid profile email',
          pkceEnabled: true,
        },
      },
    });
    const res = await SocialLogin.login({
      provider: 'oauth2',
      options: { providerId: 'microsoft' },
    });
    if (!res.result.idToken) {
      throw new Error('No Microsoft ID token received');
    }
    return res.result.idToken;
  }
}
