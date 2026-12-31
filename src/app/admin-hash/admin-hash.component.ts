import {
  ChangeDetectorRef,
  Component,
  OnInit,
  OnDestroy,
  inject,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TranslateDirective } from '@ngx-translate/core';
import { SocketComponent as Socket } from '../../services/socketio.service';
import { UserComponent as User } from '../../services/user.service';

import { AdminLeftMenuSubComponent } from '../admin/admin-left-menu.sub-component';
import { MainPrivateBottomMenuSubComponent } from '../main-private/main-private-bottom-menu.sub-component';

/** Hash of a password, as the server saves it for a player */
@Component({
  selector: 'app-admin-hash',
  templateUrl: './admin-hash.component.html',
  styleUrls: ['../admin/admin.component.css'],
  imports: [
    AdminLeftMenuSubComponent,
    FormsModule,
    MainPrivateBottomMenuSubComponent,
    TranslateDirective,
  ],
})
export class AdminHashComponent implements OnInit, OnDestroy {
  private readonly adminHashComponentChangeDetectorRef = inject(ChangeDetectorRef);
  private readonly socket = inject(Socket);
  private readonly user = inject(User);

  public playerId: number | null = null;
  public password = '';
  public hash = '';

  ngOnInit() {
    this.user.checkPermissions([1]);

    this.socket.on('adminPasswordHash', (hash: string) => {
      this.adminHashComponentChangeDetectorRef.markForCheck();
      this.hash = hash;
    });
  }

  ngOnDestroy() {
    this.socket.removeListener('adminPasswordHash');
  }

  calculate() {
    this.hash = '';
    if (this.playerId && this.playerId > 0 && this.password) {
      this.socket.emit('adminPasswordHash', {
        id: this.playerId,
        password: this.password,
      });
    }
  }
}
