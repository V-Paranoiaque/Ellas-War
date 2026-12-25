import {
  ChangeDetectorRef,
  Component,
  OnInit,
  OnDestroy,
  inject,
} from '@angular/core';
import { SocketComponent as Socket } from '../../services/socketio.service';
import { UserComponent as User } from '../../services/user.service';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { TranslateDirective } from '@ngx-translate/core';

import { EwIconSubComponent } from '../../services/ew-icon.service';

@Component({
  selector: 'app-main-private-left-menu',
  templateUrl: './main-private-left-menu.sub-component.html',
  styleUrls: ['./main-private.component.css'],
  imports: [CommonModule, EwIconSubComponent, RouterModule, TranslateDirective],
})
export class MainPrivateLeftMenuSubComponent implements OnInit, OnDestroy {
  private readonly mainPrivateLeftMenuSubComponentChangeDetectorRef = inject(ChangeDetectorRef);
  socket = inject(Socket);
  user = inject(User);

  private readonly favicon: HTMLLinkElement =
    document.querySelector('#favicon')!;
  private readonly audio: HTMLAudioElement;

  constructor() {
    this.audio = new Audio();
    this.audio.src = './assets/audio/2042.mp3';
    this.audio.load();
  }

  ngOnInit() {
    setTimeout(() => {
      this.mainPrivateLeftMenuSubComponentChangeDetectorRef.markForCheck();
      this.socket.emit('msgNewNb');
    }, 0);

    this.socket.on('msgNewNb', (nb: number) => {
      this.mainPrivateLeftMenuSubComponentChangeDetectorRef.markForCheck();
      const play = this.user.setNewMsg(nb);

      if (nb > 0) {
        this.favicon.href = 'assets/favicon-notif.png';

        if (this.user.getPropertyNb('sound') == 1 && play == 1) {
          //Autoplay can be refused before any user interaction
          this.audio.play().catch(() => undefined);
        }
      } else {
        this.favicon.href = 'assets/favicon-normal.png';
      }
    });
    this.socket.on('msgRefresh', () => {
      this.mainPrivateLeftMenuSubComponentChangeDetectorRef.markForCheck();
      this.socket.emit('msgNewNb');
    });
  }

  ngOnDestroy() {
    this.socket.removeListener('msgNewNb');
    this.socket.removeListener('msgRefresh');

    if (this.user.getPropertyNb('mstatus') !== 1) {
      this.favicon.href = 'assets/favicon-normal.png';
    }
  }
}
