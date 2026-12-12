import { Router } from '@angular/router';
import {
  ChangeDetectorRef,
  Component,
  OnInit,
  OnDestroy,
  inject,
} from '@angular/core';
import { SocketComponent as Socket } from '../../services/socketio.service';
import { Title, Meta } from '@angular/platform-browser';
import { ToolsComponent as Tools } from '../../services/tools.service';
import { Subscription } from 'rxjs';
import {
  TranslateDirective,
  TranslatePipe,
  TranslateService,
} from '@ngx-translate/core';
import { UserComponent as User } from '../../services/user.service';
import { FormsModule } from '@angular/forms';

import { MainLeftSubComponent } from '../main/main-left.sub-component';
import { MainRightSubComponent } from '../main/main-right.sub-component';

@Component({
  selector: 'app-contactus',
  templateUrl: './contactus.component.html',
  imports: [
    FormsModule,
    MainLeftSubComponent,
    MainRightSubComponent,
    TranslateDirective,
    TranslatePipe,
  ],
})
export class ContactusComponent implements OnInit, OnDestroy {
  private readonly contactusComponentChangeDetectorRef = inject(ChangeDetectorRef);
  private readonly router = inject(Router);
  user = inject(User);
  private readonly socket = inject(Socket);
  translate = inject(TranslateService);
  private readonly titleService = inject(Title);
  private readonly metaService = inject(Meta);

  public contactemail: string;
  public contactError: number;
  public contactname: string;
  public contacttext: string;

  private sub: Subscription;
  private subDesc: Subscription;

  constructor() {
    this.contactemail = '';
    this.contactError = 0;
    this.contactname = '';
    this.contacttext = '';
    this.sub = new Subscription();
    this.subDesc = new Subscription();
  }

  ngOnInit() {
    //Redirect to the support page if connected
    if (this.user.init == 1 && this.user.getPropertyNb('id') > 0) {
      void this.router.navigate(['/support']);
    }

    this.sub = this.translate
      .get('Contact the game team')
      .subscribe((res: string) => {
        this.contactusComponentChangeDetectorRef.markForCheck();
        this.titleService.setTitle(res);
      });
    this.subDesc = Tools.setDescription(
      this.translate,
      this.metaService,
      'Send a message to the Ellas War team with the contact form. Ask a question about the game, report a problem or share your ideas.'
    );

    this.socket.on('contact', data => {
      this.contactusComponentChangeDetectorRef.markForCheck();
      this.contactError = data as typeof this.contactError;
    });
  }

  ngOnDestroy() {
    this.socket.removeListener('contact');
    this.sub.unsubscribe();
    this.subDesc.unsubscribe();
  }

  contactsend() {
    this.contactError = 0;
    const info = {
      name: this.contactname,
      email: this.contactemail,
      text: this.contacttext,
    };
    this.socket.emit('contact', info);
  }
}
