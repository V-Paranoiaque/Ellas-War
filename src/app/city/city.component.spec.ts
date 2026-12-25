import { TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { SocketComponent as Socket } from '../../services/socketio.service';
import { UserComponent as User } from '../../services/user.service';
import { appConfig } from '../app.config.spec';

import { CityComponent } from './city.component';
import { environment } from '../../environments/environment';

describe('CityComponent', () => {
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
    const fixture = TestBed.createComponent(CityComponent);
    const app = fixture.componentInstance;

    fixture.detectChanges();
    expect(app).toBeTruthy();
  });

  it('should show the beginner protection only while it lasts', () => {
    const user = TestBed.inject(User);
    const fixture = TestBed.createComponent(CityComponent);
    const shield = () =>
      fixture.nativeElement.querySelector('#beginner-shield');

    fixture.detectChanges();
    expect(shield()).toBeNull();

    user.setProperty('beginner_shield', 1798200000);
    fixture.detectChanges();
    expect(shield()).not.toBeNull();
  });
});
