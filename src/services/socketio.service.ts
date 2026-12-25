import {
  Component,
  EventEmitter,
  inject,
  signal,
} from '@angular/core';
import { PlatformLocation } from '@angular/common';
import { io, Socket } from 'socket.io-client';
import { environment } from './../environments/environment';
import { PlatformService } from './platform.service';

@Component({
  selector: 'app-socket',
  template: ` <ng-content></ng-content> `,
})
export class SocketComponent {
  public onChange: EventEmitter<object> = new EventEmitter<object>();

  socket: Socket | null = null;

  private readonly location = inject(PlatformLocation);
  private readonly platform = inject(PlatformService);

  private readonly serverSignal = signal('');
  private readonly urlSignal = signal('');
  private readonly localSignal = signal(false);

  /**
   * Compatibility accessors keep the existing public API unchanged while
   * making these values reactive for Angular templates and computed signals.
   */
  get server(): string {
    return this.serverSignal();
  }

  set server(value: string) {
    this.serverSignal.set(value);
  }

  get url(): string {
    return this.urlSignal();
  }

  set url(value: string) {
    this.urlSignal.set(value);
  }

  get local(): boolean {
    return this.localSignal();
  }

  set local(value: boolean) {
    this.localSignal.set(value);
  }

  constructor() {
    // PlatformLocation works in the browser and during server-side rendering
    const port = this.location.port;
    if (port && port !== '443') {
      this.local = true;
    } else {
      this.local = false;
    }
    this.server = '';
    this.url = '';
  }

  setServer(server: string) {
    this.server = server;
    localStorage.setItem('server', server);

    //Setup the new connection
    this.setupSocketConnection(this.getServerUrl(server));

    //Reload the app
    this.onChange.emit({ action: 'appReload' });
  }

  setupSocketConnection(url: string) {
    //Close previous connection
    if (this.socket) {
      this.socket.close();
    }

    this.url = url;

    // No live connection while rendering on the server (SSR)
    if (!this.platform.isBrowser()) {
      return;
    }

    const ws = url.replace('https', 'wss');
    this.socket = io(ws);

    this.socket.on('connect', () => {
      this.loadUser();
    });

    // Closed by the server (rank, status or password changed): log in again
    this.socket.on('disconnect', (reason) => {
      if (reason === 'io server disconnect') {
        this.socket?.connect();
      }
    });
  }

  emit(socketName: string, data: number | object | string | null = null) {
    this.socket?.emit(socketName, data);
  }

  loadUser() {
    this.emit('loadConfig');
    this.emit('ewAuth', { token: localStorage.getItem('token') });
  }
  //number[] & string[] & object[] & number & string & object
  on(
    socketName: string,
    callback: (
      res: number[] & string[] & object[] & number & string & object
    ) => void
  ) {
    const listener = (data: unknown) => {
      callback(
        data as number[] & string[] & object[] & number & string & object
      );
    };
    this.socket?.on(socketName, listener);
    return listener;
  }

  removeListener(socketName: string) {
    this.socket?.removeListener(socketName);
  }

  /** Remove one listener returned by on(), keeping the others */
  off(socketName: string, listener: (data: unknown) => void) {
    this.socket?.off(socketName, listener);
  }

  /**
   * Server management
   **/
  detectServer() {
    if (environment.mobile === 0) {
      //Local
      if (this.local) {
        this.server = 'dev';
        return environment.SERVER_DEV;
      } else {
        const url = this.location.hostname;
        this.server = this.getUrlServer(url);
        return 'https://' + url;
      }
    } else {
      let url;
      if (localStorage.getItem('server')) {
        const local: string = localStorage.getItem('server') ?? '';
        url = this.getServerUrl(local);

        if (url !== '') {
          this.server = local;
          return url;
        }
        localStorage.removeItem('server');
      }

      const language = SocketComponent.detectLanguage();
      url = this.getServerUrl(language);

      if (url !== '') {
        this.server = language;
        return url;
      } else {
        this.server = 'dev';
        return environment.SERVER_DEV;
      }
    }
  }

  getServerUrl(server: string) {
    switch (server) {
      case 'dev':
      case 'next':
        return 'https://dev.ellaswar.com';
      case 'en':
        return 'https://ellaswar.co.uk';
      case 'fr':
        return 'https://www.ellaswar.com';
    }
    return '';
  }

  getUrlServer(url: string) {
    switch (url) {
      case 'dev.ellaswar.com':
      case 'next.ellaswar.com':
        return 'dev';
      case 'ellaswar.co.uk':
        return 'en';
      case 'www.ellaswar.com':
        return 'fr';

      default:
        return 'dev';
    }
  }

  redirect(server: string) {
    window.location.href = this.getServerUrl(server);
  }

  /**
   * Language management
   **/
  static detectLanguage() {
    let language: string = localStorage.getItem('language') ?? '';

    if (!language || !environment.language.allowed.includes(language)) {
      language = SocketComponent.detectBrowserLanguage(navigator.languages);
    }

    return language;
  }

  detectServerLanguage() {
    if (this.server === 'fr') {
      return 'fr';
    }
    return 'en';
  }

  static saveLanguage(language: string) {
    localStorage.setItem('language', language);
  }

  static detectBrowserLanguage(languages: readonly string[]) {
    for (const language of languages) {
      const browserLanguage = language.split('-')[0];
      if (environment.language.allowed.includes(browserLanguage)) {
        return browserLanguage;
      }
    }
    return environment.language.default;
  }
}
