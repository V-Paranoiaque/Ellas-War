import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { appConfig } from '../app.config.spec';

import { QuestsAltarsMenuSubComponent } from './quests-altars-menu.sub-component';

describe('QuestsAltarsMenuSubComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [...appConfig.imports],
      providers: [...appConfig.providers],
    }).compileComponents();
  });

  it.each(['quests', 'games', 'altars'])(
    'should highlight only the current page: %s',
    page => {
      jest
        .spyOn(TestBed.inject(Router), 'url', 'get')
        .mockReturnValue('/' + page);
      const fixture = TestBed.createComponent(QuestsAltarsMenuSubComponent);
      fixture.detectChanges();

      const active = fixture.nativeElement.querySelectorAll('.btn-danger');
      expect(active.length).toBe(1);
      expect(active[0].getAttribute('href')).toBe('/' + page);
      expect(
        fixture.nativeElement.querySelectorAll('.btn-primary').length
      ).toBe(2);
    }
  );
});
