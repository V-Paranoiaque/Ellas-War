import { Location } from '@angular/common';
import { TestBed, fakeAsync, tick } from '@angular/core/testing';
import { Router } from '@angular/router';
import { appConfig } from './app.config';

describe('The App Routing', () => {
  let router: Router;
  let location: Location;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: appConfig.providers,
    });

    router = TestBed.inject(Router);
    location = TestBed.inject(Location);
  });

  it('Test /', fakeAsync(() => {
    void router.navigate(['']);
    tick();
    expect(location.path()).toBe('');
  }));
});
