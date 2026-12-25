import { TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { SocketComponent as Socket } from '../../services/socketio.service';
import { appConfig } from '../app.config.spec';

import { RankingplayersComponent } from './rankingplayers.component';
import { environment } from '../../environments/environment';

describe('RankingplayersComponent', () => {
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
    const fixture = TestBed.createComponent(RankingplayersComponent);
    const app = fixture.componentInstance;

    fixture.detectChanges();
    expect(app).toBeTruthy();
  });

  it('should search from the first page', () => {
    const app = TestBed.createComponent(RankingplayersComponent).componentInstance;
    const getPage = jest.spyOn(app, 'getPage').mockImplementation();

    app.rankingPage.set(3);
    app.rankingSearch.set('test');
    app.rankingSearchPlayer();
    expect(app.rankingPage()).toBe(1);

    app.rankingMax.set(2);
    app.rankingPageChange(2);
    expect(app.rankingPage()).toBe(2);
    expect(getPage).toHaveBeenCalledTimes(2);
  });
});
