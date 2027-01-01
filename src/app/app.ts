import {
  ChangeDetectorRef,
  Component,
  OnInit,
  OnDestroy,
  computed,
  effect,
  inject,
  untracked,
} from '@angular/core';
import { OAuthService } from 'angular-oauth2-oidc';
import { Router, RouterModule } from '@angular/router';
import { SocketComponent as Socket } from '../services/socketio.service';
import { TranslateService } from '@ngx-translate/core';
import { UserComponent as User } from '../services/user.service';
import { ToolsComponent as Tools } from '../services/tools.service';
import {
  DomSanitizer,
  SafeResourceUrl,
  Title,
} from '@angular/platform-browser';
import { environment } from '../environments/environment';
import { registerLocaleData } from '@angular/common';
import { Subscription } from 'rxjs';
import localeFr from '@angular/common/locales/fr';
import { PlatformService } from '../services/platform.service';
import { SeoService } from '../services/seo.service';
import { oauthConfig } from '../services/oauth.config';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.html',
  imports: [RouterModule],
})
export class AppComponent implements OnInit, OnDestroy {
  private readonly appComponentChangeDetectorRef = inject(ChangeDetectorRef);
  private readonly socket = inject(Socket);
  user = inject(User);
  private readonly router = inject(Router);
  translate = inject(TranslateService);
  sanitizer = inject(DomSanitizer);
  private readonly oauthService = inject(OAuthService);
  private readonly titleService = inject(Title);
  private readonly platform = inject(PlatformService);

  title = 'Ellas War';

  public cssUrl: SafeResourceUrl;
  private cssStyle: string;
  public cssPlatform: SafeResourceUrl;
  private readonly cssBase: string;
  private readonly sub: Subscription;

  constructor() {
    const translate = this.translate;

    translate.addLangs(environment.language.allowed);
    translate.setFallbackLang(environment.language.default);

    this.cssBase = './assets/styles/';
    this.cssStyle = this.setStyle();
    this.cssUrl = this.setUrl(this.cssStyle);
    this.cssPlatform = this.setUrl(
      this.cssBase + this.platform.getPlatformCss()
    );

    if (this.platform.isBrowser()) {
      this.oauthInit();
    }

    inject(SeoService).init();

    // At each login: the address of a device can change
    const pushPlayer = computed(() =>
      this.user.getPropertyNb('push') === 1 && this.user.pushPossible()
        ? this.user.getPropertyNb('id')
        : 0
    );
    effect(() => {
      if (pushPlayer() > 0) {
        void untracked(() => this.user.pushRegister());
      }
    });

    this.sub = this.socket.onChange.subscribe({
      next: (event: { action: string; username: string }) => {
        this.appComponentChangeDetectorRef.markForCheck();
        if (event.action == 'appReload') {
          // ngOnInit opens a new socket: the old one is closed with its listeners
          this.ngOnInit();
        }
      },
    });
  }

  oauthInit() {
    // The Microsoft token is only checked by the server
    if (window.location.pathname.startsWith('/auth/microsoft')) {
      return;
    }

    this.oauthService.configure(oauthConfig('google', window.location.origin));
    void this.oauthService.loadDiscoveryDocumentAndTryLogin();
  }

  ngOnInit() {
    let language: string;
    registerLocaleData(localeFr, 'fr');

    this.socket.setupSocketConnection(this.socket.detectServer());

    if (environment.mobile == 0) {
      language = this.socket.detectServerLanguage();
    } else {
      language = Socket.detectLanguage();
    }
    this.translate.use(language);

    if (!this.platform.isBrowser() || !localStorage.getItem('token')) {
      this.user.setInit();
    }

    this.ngOnInitSocket();
  }

  ngOnInitSocket() {
    this.socket.on('ewAuth', (data?: object) => {
      this.appComponentChangeDetectorRef.markForCheck();
      this.user.setInit();
      const oldStatus = this.user.getPropertyNb('mstatus');

      if (data) {
        this.user.setUser(data);

        const newStyle = this.setStyle();
        if (this.cssStyle !== newStyle) {
          this.cssStyle = newStyle;
          this.cssUrl = this.setUrl(newStyle);
        }
        const language = this.user.getProperty('language') as string;
        if (language) {
          this.translate.use(language);
        }

        if (oldStatus !== this.user.getPropertyNb('mstatus')) {
          //For component to reload after login
          this.user.reload();
        }
      }
    });

    this.socket.on('user', (data?: object) => {
      this.appComponentChangeDetectorRef.markForCheck();
      if (data) {
        this.user.setUser(data);
      }
      const newStyle = this.setStyle();
      if (this.cssStyle !== newStyle) {
        this.cssStyle = newStyle;
        this.cssUrl = this.setUrl(newStyle);
      }
    });
    this.socket.on('userRefresh', () => {
      this.appComponentChangeDetectorRef.markForCheck();
      this.socket.emit('user');
    });
    this.socket.on('ress', (data?: object) => {
      this.appComponentChangeDetectorRef.markForCheck();
      if (data) {
        this.user.setUserRess(data);
      }
    });
    this.socket.on('redirect', () => {
      this.appComponentChangeDetectorRef.markForCheck();
      void this.router.navigate(['/']);
    });

    this.socket.on('config', (data: object) => {
      this.appComponentChangeDetectorRef.markForCheck();
      this.user.setConfig(data);
    });

    this.socket.on('push', (body: string) => {
      this.platform.pushShow(body);
    });

    //oauth
    this.socket.on('connectionToken', (data?: { token: string }) => {
      this.appComponentChangeDetectorRef.markForCheck();
      localStorage.removeItem('token');
      if (data?.token) {
        const token = data.token;
        this.socket.emit('ewAuth', { token: token });
        localStorage.setItem('token', token);
        void this.router.navigate(['/']);
      }
    });

    this.socket.on('oauth2Server', (token: string) => {
      this.appComponentChangeDetectorRef.markForCheck();
      // Standard OAuth endpoint
      const config = oauthConfig(this.user.oauthProvider, this.user.config.url);
      const params = new URLSearchParams({
        client_id: config.clientId,
        response_type: config.responseType,
        state: token,
        redirect_uri: config.redirectUri,
        scope: config.scope,
        nonce: token,
      });
      this.platform.openExternal(config.loginUrl + '?' + params.toString());
    });

    this.socket.on('oauth2Close', () => {
      this.appComponentChangeDetectorRef.markForCheck();
      window.self.close();
    });
  }

  ngOnDestroy() {
    this.socket.removeListener('ewAuth');
    this.socket.removeListener('user');
    this.socket.removeListener('ress');
    this.socket.removeListener('userRefresh');
    this.socket.removeListener('config');
    this.socket.removeListener('push');
    this.socket.removeListener('connectionToken');
    this.socket.removeListener('oauth2Server');
    this.socket.removeListener('oauth2Close');
    this.socket.removeListener('redirect');
    this.sub.unsubscribe();
  }

  public setTitle(newTitle: string) {
    this.titleService.setTitle(newTitle);
  }

  setStyle() {
    return (
      this.cssBase +
      Tools.getStyle(this.user.getProperty('style') as string) +
      '.css'
    );
  }

  setUrl(style: string) {
    return this.sanitizer.bypassSecurityTrustResourceUrl(style);
  }
}
