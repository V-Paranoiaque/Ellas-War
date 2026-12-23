import { TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { SocketComponent as Socket } from '../../services/socketio.service';
import { appConfig } from '../app.config.spec';

import { TempleInfoPopupSubComponent } from './temple-info-popup.sub-component';
import { environment } from '../../environments/environment';

describe('TempleInfoPopupSubComponent', () => {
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
    const fixture = TestBed.createComponent(TempleInfoPopupSubComponent);
    const app = fixture.componentInstance;
    app.temple = {
      id: 1,
      error: 0,
      power: 0,
    };

    fixture.detectChanges();
    expect(app).toBeTruthy();
  });

  it('computes missing lightning resources from the lightning quantity', () => {
    const fixture = TestBed.createComponent(TempleInfoPopupSubComponent);
    const app = fixture.componentInstance;
    app.lightningCost = { food: 1, wine: 0, gold: 0 };
    app.furyNb = '';
    app.lightningNb = '5';

    expect(app.lightningCostMissing()).toEqual(['food']);
  });
});
