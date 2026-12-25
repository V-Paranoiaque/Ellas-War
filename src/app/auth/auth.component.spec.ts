import { TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { SocketComponent as Socket } from '../../services/socketio.service';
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

  it('should ask a confirmation before a desktop login', () => {
    const state = 'a'.repeat(32);
    const route = TestBed.inject(ActivatedRoute);
    route.snapshot.paramMap.get = () => 'google';
    route.snapshot.fragment = `id_token=token&state=${state}`;
    const emit = jest.spyOn(socket, 'emit');
    const fixture = TestBed.createComponent(AuthComponent);

    fixture.detectChanges();
    expect(emit).not.toHaveBeenCalledWith('mobileGoogle', expect.anything());

    fixture.nativeElement.querySelector('main button').click();
    expect(emit).toHaveBeenCalledWith(
      'mobileGoogle',
      expect.objectContaining({ token: 'token', state })
    );
  });
});
