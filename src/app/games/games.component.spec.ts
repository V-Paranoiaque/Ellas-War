import { TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { SocketComponent as Socket } from '../../services/socketio.service';
import { appConfig } from '../app.config.spec';

import { GamesComponent } from './games.component';
import { environment } from '../../environments/environment';

describe('GamesComponent', () => {
  let socket: Socket;
  const games = {
    day: 20261225,
    quiz: [{ question: 'Who?', choices: ['Zeus', 'Hades'] }],
    labyrinth: ['#####', '#   #', '### #', '### #', '#####'],
    strategos: { units: ['hoplite', 'longbow'], enemies: ['hippeis'] },
    results: [] as { game_id: number; reward: number }[],
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      imports: [...appConfig.imports],
      providers: [...appConfig.providers],
    }).compileComponents();
    socket = TestBed.inject(Socket);
    socket.setupSocketConnection(environment.SERVER_DEV);
  });

  function create(results = games.results) {
    let receive: (data: never) => void = () => undefined;
    jest.spyOn(socket, 'on').mockImplementation((name, callback) => {
      if (name === 'gamesList') {
        receive = callback;
      }
      return () => undefined;
    });
    const emit = jest.spyOn(socket, 'emit');
    const fixture = TestBed.createComponent(GamesComponent);
    fixture.detectChanges();
    receive({ ...games, results } as never);
    fixture.detectChanges();

    const click = (selector: string) => {
      fixture.nativeElement.querySelector(selector).click();
      fixture.detectChanges();
    };
    return { fixture, app: fixture.componentInstance, emit, click };
  }

  it('should create the service', () => {
    const { app, emit } = create();
    expect(app).toBeTruthy();
    expect(emit).toHaveBeenCalledWith('gamesList');
  });

  it('should send the answers of the quiz', () => {
    const { app, emit, click } = create();

    expect(app.quizReady()).toBe(false);
    click('#game-quiz .btn-outline-primary:last-of-type');
    click('#game-quiz > .btn-primary');
    expect(emit).toHaveBeenCalledWith('gamesPlay', {
      game: 1,
      day: games.day,
      answer: [1],
    });
  });

  it('should stop at the walls and find the exit', () => {
    const { app } = create();

    app.labyrinthMove(0);
    expect(app.path).toEqual([]);
    [1, 1, 2, 2].forEach(move => app.labyrinthMove(move));
    expect(app.path).toEqual([1, 1, 2, 2]);
    expect(app.isExit(app.position.y, app.position.x)).toBe(true);
    app.labyrinthReset();
    expect(app.position).toEqual({ y: 1, x: 1 });
  });

  it('should send the order of the units', () => {
    const { emit, click } = create();

    click('#game-strategos .btn-light:last-of-type');
    click('#game-strategos .btn-light');
    click('#game-strategos .btn-primary');
    expect(emit).toHaveBeenCalledWith('gamesPlay', {
      game: 3,
      day: games.day,
      answer: [1, 0],
    });
  });

  it('should hide a game already played', () => {
    const { fixture } = create([{ game_id: 3, reward: 0 }]);
    const page = fixture.nativeElement;

    expect(page.querySelector('#game-strategos button')).toBeNull();
    expect(page.querySelector('#game-quiz button')).not.toBeNull();
  });
});
