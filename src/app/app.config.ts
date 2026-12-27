import { Title } from '@angular/platform-browser';
import { provideZoneChangeDetection, importProvidersFrom, inject } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { ModalModule } from 'ngx-bootstrap/modal';
import {
  provideOAuthClient,
  UrlHelperService,
} from 'angular-oauth2-oidc';
import {
  provideHttpClient,
  withInterceptorsFromDi,
} from '@angular/common/http';
import {
  provideTranslateService,
  TranslateService,
  TranslateStore,
} from '@ngx-translate/core';

import { provideTranslateHttpLoader } from '@ngx-translate/http-loader';

import { SocketComponent as Socket } from '../services/socketio.service';
import { ToolsComponent as Tools } from '../services/tools.service';
import { UserComponent as User } from '../services/user.service';
import { SeoTitle } from '../services/seo-title.service';

export const appConfig = {
  bootstrap: [],
  providers: [
    provideZoneChangeDetection(),
    TranslateStore,
    Socket,
    Tools,
    UrlHelperService,
    User,
    { provide: Title, useExisting: SeoTitle },
    provideHttpClient(withInterceptorsFromDi()),
    provideOAuthClient(),
    provideTranslateService({
      fallbackLang: 'en',
      loader: provideTranslateHttpLoader({
        prefix: './assets/i18n/',
        suffix: '.json',
        failOnError: true,
      }),
    }),
    provideRouter(routes),
    importProvidersFrom(ModalModule),
  ],
};

export function currentLocale(): string {
  const translate = inject(TranslateService);
  return translate.getCurrentLang() ?? 'en';
}
