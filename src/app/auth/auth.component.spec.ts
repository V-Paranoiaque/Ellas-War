import { TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { SocketComponent as Socket } from '../../services/socketio.service';
import { UserComponent as User } from '../../services/user.service';
import { appConfig } from '../app.config.spec';

import { AuthComponent } from './auth.component';
import { environment } from '../../environments/environment';

describe('AuthComponent', () => {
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
    const fixture = TestBed.createComponent(AuthComponent);
    const app = fixture.componentInstance;

    fixture.detectChanges();
    expect(app).toBeTruthy();
  });

  describe.each([
    ['google', 'mobileGoogle'],
    ['microsoft', 'mobileMicrosoft'],
  ])('%s login', (provider, event) => {
    function open(state: string) {
      const route = TestBed.inject(ActivatedRoute);
      route.snapshot.paramMap.get = () => provider;
      route.snapshot.fragment = `id_token=token&state=${state}`;
      const emit = jest.spyOn(socket, 'emit');
      const fixture = TestBed.createComponent(AuthComponent);
      fixture.detectChanges();
      return { emit, fixture };
    }

    it('should ask a confirmation before a desktop login', () => {
      const state = 'a'.repeat(32);
      const { emit, fixture } = open(state);
      expect(emit).not.toHaveBeenCalledWith(event, expect.anything());

      fixture.nativeElement.querySelector('main button').click();
      expect(emit).toHaveBeenCalledWith(
        event,
        expect.objectContaining({ token: 'token', state })
      );
    });

    it('should stay on the confirmation when already connected', () => {
      const user = TestBed.inject(User);
      user.setInit();
      user.setProperty('mstatus', 1);
      const navigate = jest.spyOn(TestBed.inject(Router), 'navigate');

      const { fixture } = open('a'.repeat(32));
      expect(navigate).not.toHaveBeenCalled();
      expect(
        fixture.nativeElement.querySelector('main button.btn-primary')
      ).toBeTruthy();
    });

    it('should send the token of a web login', () => {
      const { emit } = open('web');
      expect(emit).toHaveBeenCalledWith(
        event,
        expect.objectContaining({ token: 'token', state: 'web' })
      );
    });
  });
});
