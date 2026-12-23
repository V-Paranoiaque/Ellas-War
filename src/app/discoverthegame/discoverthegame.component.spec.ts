import { TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { SocketComponent as Socket } from '../../services/socketio.service';
import { ActivatedRoute, convertToParamMap } from '@angular/router';
import { BehaviorSubject } from 'rxjs';
import { SeoService } from '../../services/seo.service';
import { appConfig } from '../app.config.spec';

import { DiscoverthegameComponent } from './discoverthegame.component';
import { environment } from '../../environments/environment';

describe('DiscoverthegameComponent', () => {
  let socket: Socket;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      imports: [
        ...appConfig.imports
      ],
      providers: [...appConfig.providers],
    }).compileComponents();
    socket = TestBed.inject(Socket);
    socket.setupSocketConnection(environment.SERVER_DEV);
  });

  it('should create the service', () => {
    const fixture = TestBed.createComponent(DiscoverthegameComponent);
    const app = fixture.componentInstance;
    app.translate.use('en');

    fixture.detectChanges();
    expect(app).toBeTruthy();
  });
});

describe('DiscoverthegameComponent SEO', () => {
  const params = new BehaviorSubject(convertToParamMap({}));

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      imports: [...appConfig.imports],
      providers: [
        ...appConfig.providers,
        { provide: ActivatedRoute, useValue: { paramMap: params } },
      ],
    }).compileComponents();
  });

  const create = (page: string) => {
    params.next(convertToParamMap({ page }));
    const fixture = TestBed.createComponent(DiscoverthegameComponent);
    fixture.componentInstance.translate.use('en');
    fixture.detectChanges();
  };

  it('gives unknown pages the canonical of the main page', () => {
    const seo = TestBed.inject(SeoService);
    const setAlternates = jest.spyOn(seo, 'setAlternates');
    create('city');
    expect(setAlternates).toHaveBeenCalledWith(
      '/discoverthegame',
      '/discoverthegame'
    );
  });

  it('keeps removed pages out of search results', () => {
    const seo = TestBed.inject(SeoService);
    const setNoIndex = jest.spyOn(seo, 'setNoIndex');
    create('games');
    expect(setNoIndex).toHaveBeenCalled();
  });
});
