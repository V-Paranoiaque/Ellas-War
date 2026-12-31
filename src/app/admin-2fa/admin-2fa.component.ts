import {
  ChangeDetectorRef,
  Component,
  OnInit,
  OnDestroy,
  inject,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SocketComponent as Socket } from '../../services/socketio.service';
import { TranslateDirective, TranslatePipe } from '@ngx-translate/core';
import { UserComponent as User } from '../../services/user.service';
import { PlatformService } from '../../services/platform.service';
import { CommonModule } from '@angular/common';
import { renderSVG } from 'uqr';

import { AdminLeftMenuSubComponent } from '../admin/admin-left-menu.sub-component';
import { MainPrivateBottomMenuSubComponent } from '../main-private/main-private-bottom-menu.sub-component';

@Component({
  selector: 'app-admin-2fa',
  templateUrl: './admin-2fa.component.html',
  styleUrls: ['../admin/admin.component.css'],
  imports: [
    AdminLeftMenuSubComponent,
    CommonModule,
    FormsModule,
    MainPrivateBottomMenuSubComponent,
    TranslateDirective,
    TranslatePipe,
  ],
})
export class Admin2faComponent implements OnInit, OnDestroy {
  private readonly admin2faComponentChangeDetectorRef =
    inject(ChangeDetectorRef);
  private readonly socket = inject(Socket);
  private readonly platform = inject(PlatformService);
  user = inject(User);

  public status?: {
    list: {
      id: number;
      type: 'passkey' | 'totp';
      name: string;
      created: number;
      last_used: number;
    }[];
    // The server can save an authenticator
    totp: boolean;
    error: boolean;
  };
  public code = '';
  public name = '';
  // Authenticator to add, waiting for its first code
  public secret = '';
  public uri = '';
  public qrCode = '';
  public newCode = '';
  public passkeyPossible = this.platform.passkeyPossible();

  // Change waiting for a passkey
  private waiting: { event: string; data: object } = { event: '', data: {} };

  ngOnInit() {
    this.user.checkPermissions([1]);

    this.socket.on('twoFactor', (status: object) => {
      this.admin2faComponentChangeDetectorRef.markForCheck();
      this.status = status as typeof this.status;
      if (!this.status?.error) {
        this.secret = '';
      }
    });
    this.socket.on('twoFactorProof', (options: object) => {
      const { event, data } = this.waiting;
      this.answer(event, this.platform.passkeyGet(options), passkey => ({
        ...data,
        passkey,
      }));
    });
    this.socket.on(
      'twoFactorNew',
      (data: { secret?: string; options?: object }) => {
        this.admin2faComponentChangeDetectorRef.markForCheck();
        this.newCode = '';
        this.secret = data.secret ?? '';
        // Drawn in the browser: the secret must not be sent to a website
        this.uri =
          'otpauth://totp/Ellas%20War:' +
          new URL(this.socket.url).hostname +
          '?issuer=Ellas%20War&secret=' +
          this.secret;
        this.qrCode =
          'data:image/svg+xml,' +
          encodeURIComponent(renderSVG(this.uri, { border: 4 }));
        if (data.options) {
          const passkey = this.platform.passkeyCreate(data.options);
          this.answer('twoFactorSave', passkey, answer => ({ answer }));
        }
      }
    );

    this.socket.emit('twoFactor');
  }

  ngOnDestroy() {
    this.socket.removeListener('twoFactor');
    this.socket.removeListener('twoFactorProof');
    this.socket.removeListener('twoFactorNew');
  }

  add(type: 'passkey' | 'totp') {
    this.change('twoFactorNew', { type, name: this.name });
  }

  save() {
    this.socket.emit('twoFactorSave', { answer: this.newCode.trim() });
  }

  remove(id: number) {
    this.change('twoFactorDelete', { id });
  }

  /** Once there is a method, any change needs a code or a passkey */
  private change(event: string, data: object) {
    const code = this.code.trim();
    this.code = '';
    if (
      !code &&
      this.passkeyPossible &&
      this.status?.list.some(method => method.type === 'passkey')
    ) {
      this.waiting = { event, data };
      this.socket.emit('twoFactorProof');
    } else {
      this.socket.emit(event, { ...data, code });
    }
  }

  /** Send the answer of the passkey, refused if the player cancels */
  private answer(
    event: string,
    passkey: Promise<object>,
    data: (passkey: object) => object
  ) {
    passkey.then(
      res => {
        this.socket.emit(event, data(res));
      },
      () => {
        this.admin2faComponentChangeDetectorRef.markForCheck();
        if (this.status) {
          this.status.error = true;
        }
      }
    );
  }
}
