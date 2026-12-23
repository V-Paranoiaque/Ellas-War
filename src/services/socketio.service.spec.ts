import { TestBed } from '@angular/core/testing';
import { SocketComponent } from './socketio.service';
import { environment } from './../environments/environment';

describe('SocketComponent', () => {
  it('SocketComponent', () => {
    expect(SocketComponent).toBeTruthy();
  });

  it('detectBrowserLanguage', () => {
    expect(SocketComponent.detectLanguage()).toBeTruthy();
    SocketComponent.saveLanguage('en');
    expect(SocketComponent.detectLanguage()).toEqual('en');
    SocketComponent.saveLanguage('pt');
    expect(SocketComponent.detectLanguage()).toBeTruthy();
    SocketComponent.saveLanguage('');
    expect(SocketComponent.detectLanguage()).toBeTruthy();
  });

  it('detectBrowserLanguage', () => {
    expect(SocketComponent.detectBrowserLanguage(['dummy'])).toEqual(
      environment.language.default
    );
    expect(
      SocketComponent.detectBrowserLanguage(['fr', 'en', 'en-US'])
    ).toEqual('fr');
    expect(
      SocketComponent.detectBrowserLanguage(['es', 'en', 'en-US'])
    ).toEqual('en');
  });

  it('off removes only the given listener', () => {
    TestBed.configureTestingModule({ providers: [SocketComponent] });
    const socket = TestBed.inject(SocketComponent);
    socket.setupSocketConnection(environment.SERVER_DEV);
    const first = socket.on('event', () => undefined);
    socket.on('event', () => undefined);

    socket.off('event', first);

    expect(socket.socket?.listeners('event').length).toEqual(1);
    socket.socket?.close();
  });
});
