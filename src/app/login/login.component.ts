import { RouterModule } from '@angular/router';
import {
  ChangeDetectorRef,
  Component,
  OnInit,
  OnDestroy,
  inject,
} from '@angular/core';
import { SocketComponent as Socket } from '../../services/socketio.service';
import { UserComponent as User } from '../../services/user.service';
import { PlatformService } from '../../services/platform.service';
import {
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
} from '@angular/forms';
import { environment } from './../../environments/environment';
import { Title, Meta } from '@angular/platform-browser';
import { Subscription } from 'rxjs';
import {
  TranslateDirective,
  TranslatePipe,
  TranslateService,
} from '@ngx-translate/core';

import { ToolsComponent as Tools } from '../../services/tools.service';
import { IcIconComponent } from '../../services/ic-icon.service';
import { MainLeftSubComponent } from '../main/main-left.sub-component';
import { MainRightSubComponent } from '../main/main-right.sub-component';

import googleIcon from '@iconify-icons/logos/google-icon';
import microsoftIcon from '@iconify/icons-mdi/microsoft';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['../register/register.component.css'],
  imports: [
    FormsModule,
    IcIconComponent,
    MainLeftSubComponent,
    MainRightSubComponent,
    ReactiveFormsModule,
    RouterModule,
    TranslateDirective,
    TranslatePipe,
  ],
})
export class LoginComponent implements OnInit, OnDestroy {
  private readonly loginComponentChangeDetectorRef = inject(ChangeDetectorRef);
  private readonly titleService = inject(Title);
  private readonly metaService = inject(Meta);
  translate = inject(TranslateService);
  private readonly socket = inject(Socket);
  user = inject(User);
  private readonly platform = inject(PlatformService);
  private readonly formBuilder = inject(FormBuilder);

  private sub: Subscription;
  private subDesc: Subscription;

  loginForm: FormGroup;
  loginError: number;

  // Question of the server, once the password is accepted
  twoFactor?: { code: boolean; options: object | null };
  twoFactorCode = '';
  passkeyPossible = this.platform.passkeyPossible();

  googleIcon = googleIcon;
  microsoftIcon = microsoftIcon;

  constructor() {
    this.loginForm = this.formBuilder.group({});
    this.loginError = 0;
    this.sub = new Subscription();
    this.subDesc = new Subscription();
  }

  ngOnInit() {
    this.user.checkPermissions([0]);

    this.socket.on('connection', (data: string) => {
      this.loginComponentChangeDetectorRef.markForCheck();
      if (data) {
        this.socket.emit('ewAuth', {
          token: data,
          extra: this.user.getExtra(),
        });
        localStorage.setItem('token', data);
      } else {
        this.loginError = 1;
        // The server asks again if another try is possible
        this.twoFactor = undefined;
        localStorage.removeItem('token');
      }
    });

    this.socket.on('connectionTwoFactor', (question: object) => {
      this.loginComponentChangeDetectorRef.markForCheck();
      this.twoFactor = question as typeof this.twoFactor;
      this.twoFactorCode = '';
    });

    this.loginForm = this.formBuilder.group({
      server: this.socket.server,
      username: '',
      password: '',
      mobile: environment.mobile,
    });

    this.sub = this.translate
      .get('Log in to Ellas War and return to your city')
      .subscribe((res: string) => {
        this.loginComponentChangeDetectorRef.markForCheck();
        this.titleService.setTitle(res);
      });
    this.subDesc = Tools.setDescription(
      this.translate,
      this.metaService,
      'Log in to your Ellas War account and return to your city in ancient Greece to develop it, lead your army and fight alongside your alliance.'
    );
  }

  ngOnDestroy() {
    this.socket.removeListener('connection');
    this.socket.removeListener('connectionTwoFactor');
    this.sub.unsubscribe();
    this.subDesc.unsubscribe();
  }

  onSubmit(data: object) {
    const info = data as { username: string; password: string };
    this.socket.emit('connection', {
      username: info.username,
      password: info.password,
      extra: this.user.getExtra(),
    });
  }

  sendCode() {
    this.loginError = 0;
    this.socket.emit('connectionTwoFactor', {
      code: this.twoFactorCode.trim(),
    });
  }

  sendPasskey(options: object) {
    this.loginError = 0;
    this.platform.passkeyGet(options).then(
      passkey => {
        this.socket.emit('connectionTwoFactor', { passkey });
      },
      () => {
        this.loginComponentChangeDetectorRef.markForCheck();
        this.loginError = 1;
      }
    );
  }

  selectServer() {
    if (environment.mobile == 1 || this.socket.local) {
      this.socket.setServer(this.loginForm.controls['server'].value as string);
      this.user.reload();
    } else {
      //Redirect to the selected server
      this.socket.redirect(this.loginForm.controls['server'].value as string);
    }
  }
}
