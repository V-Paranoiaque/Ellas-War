import {
  ChangeDetectorRef,
  Component,
  OnInit,
  OnDestroy,
  inject,
} from '@angular/core';
import { Title, Meta } from '@angular/platform-browser';
import { Subscription } from 'rxjs';
import {
  TranslateDirective,
  TranslatePipe,
  TranslateService,
} from '@ngx-translate/core';
import { ToolsComponent as Tools } from '../../services/tools.service';
import { UserComponent as User } from '../../services/user.service';

import { MainLeftSubComponent } from '../main/main-left.sub-component';
import { MainRightSubComponent } from '../main/main-right.sub-component';

@Component({
  selector: 'app-partners',
  templateUrl: './partners.component.html',
  imports: [
    MainLeftSubComponent,
    MainRightSubComponent,
    TranslatePipe,
    TranslateDirective,
  ],
})
export class PartnersComponent implements OnInit, OnDestroy {
  private readonly partnersComponentChangeDetectorRef = inject(ChangeDetectorRef);
  private readonly titleService = inject(Title);
  private readonly metaService = inject(Meta);
  translate = inject(TranslateService);
  user = inject(User);

  private sub: Subscription;
  private subDesc: Subscription;

  constructor() {
    this.sub = new Subscription();
    this.subDesc = new Subscription();
  }

  ngOnInit() {
    this.sub = this.translate
      .get('Ellas War Partners')
      .subscribe((res: string) => {
        this.partnersComponentChangeDetectorRef.markForCheck();
        this.titleService.setTitle(res);
      });
    this.subDesc = Tools.setDescription(
      this.translate,
      this.metaService,
      'Become a partner of Ellas War: pick one of our banners and copy its HTML code to link your website to this strategy game set in ancient Greece.'
    );
  }

  ngOnDestroy() {
    this.sub.unsubscribe();
    this.subDesc.unsubscribe();
  }
}
