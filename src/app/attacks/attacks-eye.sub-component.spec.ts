import { TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { SocketComponent as Socket } from '../../services/socketio.service';
import { appConfig } from '../app.config.spec';

import { AttacksEyeSubComponent } from './attacks-eye.sub-component';

import { environment } from '../../environments/environment';

describe('AttacksEyeSubComponent', () => {
  let socket: Socket;

  const targetProfile = {
    membre_id: 12,
    username: 'Target',
    alliance: 0,
    alliance_name: '',
    rank_name: '',
    level: 3,
    field: 100,
    victory: 2,
    xp: 50,
  };
  const spyInfo = {
    error: 0,
    poseidon_wall: 0,
    defense_wall: 0,
    defenseType: 0,
    unitiesNb: 0,
    defenseNb: 0,
    buildings: [],
    unities: [],
    ress: {
      food: 0,
      water: 0,
      wood: 0,
      iron: 0,
      stone: 0,
      marble: 0,
      grapes: 0,
      wine: 0,
      gold: 0,
    },
  };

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
    const fixture = TestBed.createComponent(AttacksEyeSubComponent);
    const app = fixture.componentInstance;
    app.targetProfile = targetProfile;
    app.spyInfo = spyInfo;
    fixture.detectChanges();
    expect(app).toBeTruthy();
  });

  it('isProtected', () => {
    const fixture = TestBed.createComponent(AttacksEyeSubComponent);
    const app = fixture.componentInstance;
    app.spyInfo = { ...spyInfo };
    expect(app.isProtected()).toBe(false);
    app.spyInfo = { ...spyInfo, defenseNb: 2 };
    expect(app.isProtected()).toBe(true);
  });

  it('emits the target id when sending a spy', () => {
    const fixture = TestBed.createComponent(AttacksEyeSubComponent);
    const app = fixture.componentInstance;
    app.targetProfile = targetProfile;
    app.spyInfo = spyInfo;
    fixture.detectChanges();

    let target = 0;
    app.spy.subscribe((id: number) => (target = id));
    const button = (fixture.nativeElement as HTMLElement).querySelector(
      'button.btn-info'
    ) as HTMLButtonElement;
    button.click();

    expect(target).toEqual(12);
  });
});
