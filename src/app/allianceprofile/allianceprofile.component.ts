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
import { Subscription } from 'rxjs';
import {
  TranslateDirective,
  TranslatePipe,
  TranslateService,
} from '@ngx-translate/core';
import { UserComponent as User } from '../../services/user.service';
import { ToolsComponent as Tools } from '../../services/tools.service';
import { Title, Meta } from '@angular/platform-browser';
import { CommonModule } from '@angular/common';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

import { IcIconComponent } from '../../services/ic-icon.service';
import { MainLeftSubComponent } from '../main/main-left.sub-component';
import { MainRightSubComponent } from '../main/main-right.sub-component';

import triangleExclamation from '@iconify/icons-fa6-solid/triangle-exclamation';
import userPlus from '@iconify/icons-fa6-solid/user-plus';

interface AllianceProfile {
  alliance_id: number;
  alliance_name: string;
  alliance_type: number;
  recruitement_open: number;
  alliance_img: string;
  chief_id: number;
  username: string;
  creator_id: number;
  founder: string;
  nbmembers: number;
  victories: number;
  defeats: number;
  description: string;
}
@Component({
  selector: 'app-allianceprofile',
  templateUrl: './allianceprofile.component.html',
  imports: [
    CommonModule,
    IcIconComponent,
    MainLeftSubComponent,
    MainRightSubComponent,
    RouterModule,
    TranslateDirective,
    TranslatePipe,
  ],
})
export class AllianceprofileComponent implements OnInit, OnDestroy {
  private readonly allianceprofileComponentChangeDetectorRef = inject(ChangeDetectorRef);
  http = inject(HttpClient);
  private readonly route = inject(ActivatedRoute);
  private readonly socket = inject(Socket);
  user = inject(User);
  private readonly titleService = inject(Title);
  private readonly metaService = inject(Meta);
  translate = inject(TranslateService);
  private readonly destroyRef = inject(DestroyRef);

  private subProfile1: Subscription;
  private subProfile2: Subscription;
  private subDesc: Subscription;

  public defaultImg =
    '../assets/styles/' +
    Tools.getStyle(this.user.getProperty('style') as string) +
    '/default-profile.webp';
  allianceProfile = signal<AllianceProfile>({
    alliance_id: 0,
    alliance_name: '',
    alliance_type: 0,
    recruitement_open: 0,
    alliance_img: '',
    chief_id: 0,
    username: '',
    creator_id: 0,
    founder: '',
    nbmembers: 0,
    victories: 0,
    defeats: 0,
    description: '',
  });
  public reported = 0;

  userPlus = userPlus;
  triangleExclamation = triangleExclamation;

  constructor() {
    this.allianceProfile.update(profile => ({
      ...profile,
      alliance_img: this.defaultImg,
    }));

    this.subProfile1 = new Subscription();
    this.subProfile2 = new Subscription();
    this.subDesc = new Subscription();
  }

  ngOnInit() {
    //Reload when only the id changes (same component reused)
    this.route.paramMap
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(() => {
        this.getProfile();
      });

    this.socket.on('allianceMembersRefresh', () => {
      this.allianceprofileComponentChangeDetectorRef.markForCheck();
      this.getProfile();
    });
  }

  ngOnDestroy() {
    this.socket.removeListener('allianceMembersRefresh');
    this.subProfile1.unsubscribe();
    this.subProfile2.unsubscribe();
    this.subDesc.unsubscribe();
  }

  getProfile() {
    const id = this.route.snapshot.paramMap.get('id') ?? '0';
    const url =
      this.socket.url + '/api/allianceProfile/' + id.toString() + '.json';

    if (id) {
      this.http
        .get(url)
        .pipe(takeUntilDestroyed(this.destroyRef))
        .subscribe(alli => {
          this.allianceprofileComponentChangeDetectorRef.markForCheck();
          const profile = alli as AllianceProfile;
          if (profile.alliance_id) {
            this.allianceProfile.set(profile);

            if (this.allianceProfile().alliance_img === '') {
              this.allianceProfile.update(profile => ({
                ...profile,
                alliance_img: this.defaultImg,
              }));
            }

            this.subProfile1 = this.translate
              .get('Alliance profile')
              .subscribe((res1: string) => {
                this.allianceprofileComponentChangeDetectorRef.markForCheck();
                this.subProfile2 = this.translate
                  .get(':')
                  .subscribe((res2: string) => {
                    this.allianceprofileComponentChangeDetectorRef.markForCheck();
                    this.titleService.setTitle(
                      res1 + res2 + ' ' + this.allianceProfile().alliance_name
                    );
                  });
              });
            this.subDesc = this.translate
              .get('Visualize the statistics of the alliance')
              .subscribe((res: string) => {
                this.allianceprofileComponentChangeDetectorRef.markForCheck();
                this.metaService.removeTag('name=description');
                this.metaService.addTag({
                  name: 'description',
                  content: res + ' ' + this.allianceProfile().alliance_name,
                });
              });
          } else {
            this.subProfile1 = this.translate
              .get("This alliance doesn't exist")
              .subscribe((res: string) => {
                this.allianceprofileComponentChangeDetectorRef.markForCheck();
                this.allianceProfile.update(profile => ({
                  ...profile,
                  alliance_name: res,
                }));
              });
          }
        });
    } else {
      this.subProfile1 = this.translate
        .get("This alliance doesn't exist")
        .subscribe((res: string) => {
          this.allianceprofileComponentChangeDetectorRef.markForCheck();
          this.allianceProfile.update(profile => ({
            ...profile,
            alliance_name: res,
          }));
        });
    }
  }

  report() {
    this.reported = 1;
    this.socket.emit('problemReport', {
      type: 2,
      id: this.allianceProfile().alliance_id,
    });
  }
}
