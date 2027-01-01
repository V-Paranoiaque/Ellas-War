import { TestBed } from '@angular/core/testing';
import { jest } from '@jest/globals';
import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { OAuthService } from 'angular-oauth2-oidc';
import { AppComponent } from './app';
import { appConfig } from './app.config.spec';

describe('AppComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
      imports: [
        ...appConfig.imports
      ],
      providers: [...appConfig.providers],
    }).compileComponents();
    jest.spyOn(TestBed.inject(OAuthService), 'loadDiscoveryDocumentAndTryLogin')
      .mockResolvedValue(false);
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it(`should have as title 'Ellas War'`, () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const app = fixture.componentInstance;
    app.setTitle('Ellas War');
    expect(app.title).toEqual('Ellas War');
  });

  it('should render title', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const compiled = fixture.nativeElement;
    expect(compiled.innerHTML).toContain('router-outlet');
  });

  it('registers the device at each login of a player with notifications', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const user = fixture.componentInstance.user;
    jest.spyOn(user, 'pushPossible').mockReturnValue(true);
    const register = jest.spyOn(user, 'pushRegister').mockResolvedValue(true);
    const login = (info: object) => {
      user.setUser(info);
      TestBed.tick();
    };

    login({ id: 1, push: 0 });
    expect(register).not.toHaveBeenCalled();
    login({ id: 1, push: 1 });
    login({ id: 1, push: 1, drachma: 5 });
    expect(register).toHaveBeenCalledTimes(1);
    login({ id: 0, push: 1 });
    login({ id: 1, push: 1 });
    expect(register).toHaveBeenCalledTimes(2);
  });
});
