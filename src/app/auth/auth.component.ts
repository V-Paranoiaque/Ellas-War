import { ActivatedRoute, RouterModule } from '@angular/router';
import {
  Component,
  OnInit,
  inject,
} from '@angular/core';
import { SocketComponent as Socket } from '../../services/socketio.service';
import { ToolsComponent as Tools } from '../../services/tools.service';
import { UserComponent as User } from '../../services/user.service';
import googleIcon from '@iconify-icons/logos/google-icon';
import { environment } from './../../environments/environment';
import {
  TranslateDirective,
  TranslatePipe,
  TranslateService,
} from '@ngx-translate/core';

import { LocaleService } from '../../services/locale.service';
import { IcIconComponent } from '../../services/ic-icon.service';
import { MainLeftSubComponent } from '../main/main-left.sub-component';
import { MainRightSubComponent } from '../main/main-right.sub-component';

@Component({
  selector: 'app-auth',
  templateUrl: './auth.component.html',
  imports: [
    IcIconComponent,
    MainLeftSubComponent,
    MainRightSubComponent,
    RouterModule,
    TranslateDirective,
    TranslatePipe,
  ],
})
export class AuthComponent implements OnInit {
  private readonly socket = inject(Socket);
  private readonly route = inject(ActivatedRoute);
  translate = inject(TranslateService);
  readonly currentLocale = inject(LocaleService).currentLocale;
  user = inject(User);

  public confirmResult: number;
  public provider: string;
  // Desktop login: Google token waiting for the confirmation of the player
  public desktopLogin?: { token?: string; state?: string };

  googleIcon = googleIcon;

  constructor() {
    this.confirmResult = 0;
    this.provider = '';
  }

  ngOnInit() {
    this.user.checkPermissions([0]);

    const provider = this.route.snapshot.paramMap.get('provider');

    switch (provider) {
      case 'facebook':
        this.provider = provider;
        {
          const fragment = this.route.snapshot.fragment ?? '';
          const token = fragment.replace('=', '&').split('&')[1];
          this.socket.emit('mobileFB', {
            token: token,
            mobile: environment.mobile,
          });
        }
        break;

      case 'google':
        this.provider = provider;
        {
          const fragment = this.route.snapshot.fragment ?? '';
          const fragmentTab = Tools.paramToObject(fragment);

          const token = fragmentTab.get('id_token');
          const state = fragmentTab.get('state');

          // Same length as the tokens of oauth2Server
          if (state?.length === 32) {
            this.desktopLogin = { token, state };
          } else {
            this.googleLogin(token, state);
          }
        }
        break;
    }
  }

  googleLogin(token?: string, state?: string) {
    this.desktopLogin = undefined;
    this.socket.emit('mobileGoogle', {
      token: token,
      state: state,
      mobile: environment.mobile,
      extra: this.user.getExtra(),
    });
  }
}
