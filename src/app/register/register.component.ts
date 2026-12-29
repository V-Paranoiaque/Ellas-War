import { ActivatedRoute, RouterModule } from '@angular/router';
import {
  ChangeDetectorRef,
  Component,
  DestroyRef,
  OnInit,
  OnDestroy,
  inject,
  signal,
} from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { SocketComponent as Socket } from '../../services/socketio.service';
import { Title, Meta } from '@angular/platform-browser';
import {
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
} from '@angular/forms';
import { Subscription } from 'rxjs';
import {
  TranslateDirective,
  TranslatePipe,
  TranslateService,
} from '@ngx-translate/core';
import { environment } from './../../environments/environment';
import { UserComponent as User } from '../../services/user.service';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

import { ToolsComponent as Tools } from '../../services/tools.service';
import { IcIconComponent } from '../../services/ic-icon.service';
import { MainLeftSubComponent } from '../main/main-left.sub-component';
import { MainRightSubComponent } from '../main/main-right.sub-component';
import { PlatformService } from '../../services/platform.service';

import facebookIcon from '@iconify-icons/logos/facebook';
import googleIcon from '@iconify-icons/logos/google-icon';
import microsoftIcon from '@iconify/icons-mdi/microsoft';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css'],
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
export class RegisterComponent implements OnInit, OnDestroy {
  private readonly registerComponentChangeDetectorRef = inject(ChangeDetectorRef);
  protected http = inject(HttpClient);
  private readonly socket = inject(Socket);
  user = inject(User);
  private readonly route = inject(ActivatedRoute);
  translate = inject(TranslateService);
  private readonly titleService = inject(Title);
  private readonly metaService = inject(Meta);
  private readonly formBuilder = inject(FormBuilder);
  private readonly destroyRef = inject(DestroyRef);
  private readonly platform = inject(PlatformService);

  registerForm: FormGroup;
  public rerror: number;
  private subTitle: Subscription;
  private subDesc: Subscription;
  public login = signal('');

  facebookIcon = facebookIcon;
  googleIcon = googleIcon;
  microsoftIcon = microsoftIcon;

  constructor() {
    this.registerForm = this.formBuilder.group({});
    this.rerror = 0;
    this.subTitle = new Subscription();
    this.subDesc = new Subscription();
  }

  ngOnInit() {
    const userId =
      this.route.snapshot.paramMap.get('id') ??
      (this.platform.isBrowser() ? localStorage.getItem('invite') : null) ??
      0;
    const url =
      this.socket.url + '/api/playerProfile/' + userId.toString() + '.json';

    this.http
      .get(url)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((resPlayer: object) => {
        this.registerComponentChangeDetectorRef.markForCheck();
        const player = resPlayer as { membre_id: number; username: string };
        if (player.membre_id) {
          this.login.set(player.username);
          localStorage.setItem('invite', player.membre_id.toString());
        }
      });

    this.subTitle = this.translate
      .get('Register on Ellas War, free strategy game in ancient Greece')
      .subscribe((res: string) => {
        this.registerComponentChangeDetectorRef.markForCheck();
        this.titleService.setTitle(res);
      });
    this.subDesc = Tools.setDescription(
      this.translate,
      this.metaService,
      'Create your Ellas War account in a few seconds, build your city in ancient Greece, raise an army and join an alliance in this online strategy game.'
    );

    this.registerForm = this.formBuilder.group({
      server: this.socket.server,
      username: '',
      email: '',
      password: '',
      invite: userId,
    });

    this.socket.on('register', (data: { error: number }) => {
      this.registerComponentChangeDetectorRef.markForCheck();
      this.rerror = data.error;
    });
  }

  ngOnDestroy() {
    this.socket.removeListener('register');
    this.subTitle.unsubscribe();
    this.subDesc.unsubscribe();
  }

  onSubmit(data: object) {
    this.socket.emit('register', data);
  }

  selectServer() {
    if (environment.mobile == 1 || this.socket.local) {
      this.socket.setServer(
        this.registerForm.controls['server'].value as string
      );
      this.user.reload();
    } else {
      //Redirect to the selected server
      this.socket.redirect(
        this.registerForm.controls['server'].value as string
      );
    }
    this.login.set('');
  }
}
