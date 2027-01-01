import { TestBed } from '@angular/core/testing';
import { SocketComponent as Socket } from '../../services/socketio.service';
import { UserComponent as User } from '../../services/user.service';
import { appConfig } from '../app.config.spec';

import { AllianceObjectiveSubComponent } from './alliance-objective.sub-component';

describe('AllianceObjectiveSubComponent', () => {
  const listeners: Record<string, (data: object) => void> = {};
  const socket = {
    on: (name: string, fct: (data: object) => void) => {
      listeners[name] = fct;
    },
    emit: jest.fn(),
    removeListener: jest.fn(),
  };
  const settings = {
    quest: 10,
    war_victory: 20,
    member_max: 200,
    member_min: 50,
    active_min: 3,
    rewards: [
      { bonus_id: 13, nb: 2, level: 0 },
      { bonus_id: 11, nb: 1, level: 6 },
    ],
  };
  let datas: object;
  let level: number;

  beforeEach(async () => {
    datas = { alliance_objective: settings };
    level = 5;
    socket.emit.mockClear();
    const user = {
      getProperty: () => datas,
      getPropertyNb: () => level,
    };
    await TestBed.configureTestingModule({
      imports: [...appConfig.imports],
      providers: [
        ...appConfig.providers,
        { provide: Socket, useValue: socket },
        { provide: User, useValue: user },
      ],
    }).compileComponents();
  });

  const create = (data: object) => {
    const fixture = TestBed.createComponent(AllianceObjectiveSubComponent);
    fixture.detectChanges();
    listeners['myAllianceObjective'](data);
    fixture.detectChanges();
    return fixture;
  };

  it('should show the progress', () => {
    const fixture = create({ points: 150, mine: 60, active: 3, target: 300 });
    const app = fixture.componentInstance;
    const html = fixture.nativeElement as HTMLElement;

    expect(app.percent).toBe(50);
    expect(
      html.querySelector<HTMLElement>('.progress-bar')?.style.width
    ).toBe('50%');
    expect(html.querySelectorAll('app-id-to-divinebonus')).toHaveLength(1);
  });

  it('should limit the progress', () => {
    level = 6;
    const app = create({ points: 900, mine: 250, active: 3, target: 300 })
      .componentInstance;

    expect(app.percent).toBe(100);
    expect(app.rewards).toHaveLength(2);
  });

  it('should warn without enough active members', () => {
    const danger = (active: number) =>
      (
        create({ points: 500, mine: 250, active, target: 300 })
          .nativeElement as HTMLElement
      ).querySelector('.text-danger');

    expect(danger(2)).not.toBeNull();
    expect(danger(3)).toBeNull();
  });

  it('should show nothing without alliance or with an old server', () => {
    const html = create({}).nativeElement as HTMLElement;
    expect(html.querySelector('.card')).toBeNull();

    datas = {};
    const html2 = create({ points: 1, mine: 1, active: 3, target: 300 })
      .nativeElement as HTMLElement;
    expect(html2.querySelector('.card')).toBeNull();
  });

  it('should reload after a change', () => {
    create({});
    expect(socket.emit).toHaveBeenCalledTimes(1);
    listeners['myAllianceObjectiveRefresh']({});
    expect(socket.emit).toHaveBeenCalledTimes(2);
  });
});
