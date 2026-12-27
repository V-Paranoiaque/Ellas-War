import { Component, OnDestroy, OnInit, inject } from '@angular/core';
import { Router } from '@angular/router';
import { SocketComponent as Socket } from '../../services/socketio.service';
import { SeoService } from '../../services/seo.service';
import { Title } from '@angular/platform-browser';
import { TranslateDirective, TranslateService } from '@ngx-translate/core';
import { Subscription } from 'rxjs';

import { MainLeftSubComponent } from '../main/main-left.sub-component';
import { MainRightSubComponent } from '../main/main-right.sub-component';

@Component({
  selector: 'app-page404',
  templateUrl: './page404.component.html',
  imports: [MainLeftSubComponent, MainRightSubComponent, TranslateDirective],
})
export class Page404Component implements OnInit, OnDestroy {
  private readonly router = inject(Router);
  private readonly socket = inject(Socket);
  private readonly seo = inject(SeoService);
  private readonly titleService = inject(Title);
  private readonly translate = inject(TranslateService);

  private subTitle = new Subscription();

  ngOnInit() {
    // Unknown URLs: keep them out of search results
    this.seo.setNotFound();
    this.subTitle = this.translate
      .get('Page not Found')
      .subscribe((res: string) => {
        this.titleService.setTitle(res);
      });

    if (this.router.url != '/404-test') {
      this.socket.emit('404', this.router.url);
    }
  }

  ngOnDestroy() {
    this.subTitle.unsubscribe();
  }
}
