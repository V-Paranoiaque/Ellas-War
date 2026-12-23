import {
  ChangeDetectorRef,
  Component,
  OnInit,
  OnDestroy,
  inject,
} from '@angular/core';
import { AuthConfig, OAuthService } from 'angular-oauth2-oidc';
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
    const authConfig: AuthConfig = {
      issuer: 'https://accounts.google.com',
      redirectUri: window.location.origin + '/auth/google',
      clientId: environment.google.client_id,
      scope: 'openid profile email',
      strictDiscoveryDocumentValidation: false,
    };

    this.oauthService.configure(authConfig);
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
      const params = new URLSearchParams({
        client_id: environment.google.client_id,
        response_type: 'id_token token',
        state: token,
        redirect_uri: this.user.config.url + '/auth/google',
        scope: 'profile email',
        nonce: token,
      });
      this.platform.openExternal(
        'https://accounts.google.com/o/oauth2/v2/auth?' + params.toString()
      );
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
