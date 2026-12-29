import { TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { provideRouter, Router } from '@angular/router';
import { SocketComponent as Socket } from './socketio.service';
import { UserComponent as User } from './user.service';
import { PlatformService } from './platform.service';
import { OAuthModule, OAuthService } from 'angular-oauth2-oidc';
import {
  provideHttpClient,
  withInterceptorsFromDi,
} from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideTranslateService, TranslateStore } from '@ngx-translate/core';
import { provideTranslateHttpLoader } from '@ngx-translate/http-loader';
import { BsModalService } from 'ngx-bootstrap/modal';
import { FormBuilder } from '@angular/forms';

import { environment } from '../environments/environment';

describe('UserComponent', () => {
  let socket: Socket;
  let user: User;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [],
      imports: [
        OAuthModule.forRoot(),
      ],
      providers: [
        provideRouter([]),
        Socket,
        User,
        OAuthService,
        BsModalService,
        FormBuilder,
        provideHttpClient(withInterceptorsFromDi()),
        provideHttpClientTesting(),
        TranslateStore,
        provideTranslateService({
          fallbackLang: 'en',
          loader: provideTranslateHttpLoader({
            prefix: './assets/i18n/',
            suffix: '.json',
          }),
        }),
      ],
    }).compileComponents();
    socket = TestBed.inject(Socket);
    socket.setupSocketConnection(environment.SERVER_DEV);
    user = TestBed.inject(User);
  });

  it('UserComponent', () => {
    expect(User).toBeTruthy();
  });

  it('keeps the fragment of the url after a reload', async () => {
    const url = '/auth/microsoft#id_token=token&state=state';
    const router = TestBed.inject(Router);
    jest.spyOn(router, 'url', 'get').mockReturnValue(url);
    const navigate = jest
      .spyOn(router, 'navigateByUrl')
      .mockResolvedValue(true);

    user.reload();
    await Promise.resolve();
    expect(navigate).toHaveBeenLastCalledWith(url);
  });

  it('User init', () => {
    user.setInit();
    expect(user.getInit()).toEqual(1);
  });

  it('User getPropertyNb', () => {
    expect(user.getPropertyNb('foo-bar')).toEqual(0);
    user.setProperty('level', 1);
    expect(user.getPropertyNb('level')).toEqual(1);
  });

  describe('external login', () => {
    const mobile = environment.mobile;

    afterEach(() => {
      environment.mobile = mobile;
      jest.restoreAllMocks();
    });

    it('opens the page of the provider on the web', async () => {
      const oauth = TestBed.inject(OAuthService);
      const urls: string[] = [];
      const configure = oauth.configure.bind(oauth);
      jest.spyOn(oauth, 'configure').mockImplementation((config) =>
        configure({ ...config, openUri: (uri) => urls.push(uri) })
      );

      // One after the other: the player came back from the first page
      user.oauthMicrosoft();
      await new Promise((resolve) => setTimeout(resolve));
      user.oauthGoogle();
      await new Promise((resolve) => setTimeout(resolve));

      const [microsoft, google] = urls.map((url) => new URL(url));
      expect(microsoft.host).toBe('login.microsoftonline.com');
      expect(microsoft.searchParams.get('response_type')).toBe('id_token');
      expect(microsoft.searchParams.get('client_id')).toBe(
        environment.microsoft.client_id
      );
      expect(microsoft.searchParams.get('redirect_uri')).toBe(
        window.location.origin + '/auth/microsoft'
      );
      expect(google.host).toBe('accounts.google.com');
      expect(google.searchParams.get('response_type')).toBe('id_token token');
      expect(google.searchParams.get('redirect_uri')).toBe(
        window.location.origin + '/auth/google'
      );
    });

    it('asks a token to the server on desktop', () => {
      environment.mobile = 1;
      const emit = jest.spyOn(socket, 'emit').mockImplementation();

      user.oauthMicrosoft();
      expect(user.oauthProvider).toBe('microsoft');
      expect(emit).toHaveBeenCalledWith('oauth2Server', expect.anything());
    });

    it('sends the token of the native sign-in', async () => {
      environment.mobile = 1;
      const platform = TestBed.inject(PlatformService);
      jest.spyOn(platform, 'isNative').mockReturnValue(true);
      jest.spyOn(platform, 'microsoftLogin').mockResolvedValue('token');
      const emit = jest.spyOn(socket, 'emit').mockImplementation();

      user.oauthMicrosoft();
      await Promise.resolve();
      expect(emit).toHaveBeenCalledWith(
        'mobileMicrosoft',
        expect.objectContaining({ token: 'token' })
      );
    });
  });
});
