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
import { Title } from '@angular/platform-browser';
import { Subscription } from 'rxjs';
import {
  TranslateDirective,
  TranslatePipe,
  TranslateService,
} from '@ngx-translate/core';
import { UserComponent as User } from '../../services/user.service';
import { ToolsComponent as Tools } from '../../services/tools.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

import { LocaleService } from '../../services/locale.service';
import { AdminLeftMenuSubComponent } from '../admin/admin-left-menu.sub-component';
import { EwIconSubComponent } from '../../services/ew-icon.service';
import { IcIconComponent } from '../../services/ic-icon.service';
import { MainPrivateBottomMenuSubComponent } from '../main-private/main-private-bottom-menu.sub-component';

import bomb from '@iconify/icons-fa6-solid/bomb';
import eye from '@iconify/icons-fa6-solid/eye';
import comments from '@iconify/icons-fa6-solid/comments';
import users from '@iconify/icons-fa6-solid/users';

@Component({
  selector: 'app-admin-profile',
  templateUrl: './admin-profile.component.html',
  styleUrls: ['../admin/admin.component.css'],
  imports: [
    AdminLeftMenuSubComponent,
    CommonModule,
    EwIconSubComponent,
    FormsModule,
    IcIconComponent,
    MainPrivateBottomMenuSubComponent,
    RouterModule,
    TranslateDirective,
    TranslatePipe,
  ],
})
export class AdminProfileComponent implements OnInit, OnDestroy {
  private readonly adminProfileComponentChangeDetectorRef = inject(ChangeDetectorRef);
  private readonly http = inject(HttpClient);
  user = inject(User);
  private readonly route = inject(ActivatedRoute);
  translate = inject(TranslateService);
  readonly currentLocale = inject(LocaleService).currentLocale;
  private readonly titleService = inject(Title);
  private readonly socket = inject(Socket);
  private readonly destroyRef = inject(DestroyRef);

  public profile = signal({
    membre_id: 0,
    username: '',
    membre_status: 0,
    chat_allowed: 1,
    alliance: 0,
  });
  public menu = 2;

  public adminProfile = {
    blocked_reason: '',
  };
  public profileConnections: {
    nb: number;
    list: {
      time: number;
      ip: string;
      action: number;
    }[];
  };
  public profileIP: {
    attack_history: string[];
    connection: string[];
    email_modification: string[];
    lostpassword: string[];
    password_modification: string[];
    storeroom: string[];
    storeroom_historic: string[];
    support_msg: string[];
    trade_historic_sell: string[];
    trade_historic_buy: string[];
    treasure_history: string[];
    userrename: string[];
  };
  public profileTrade: {
    nb: number;
    list: {
      trade_id: number;
      seller_id: number;
      deposit_time: number;
      return_time: number;
      nbress: number;
      rate: number;
      ress_type: number;
      deposit_ip: string;
      deposit_host: string;
      seller_ano: number;
      buyer_id: number;
      buyer_ano: number;
      purchase_date: number;
      purchase_ip: string;
      purchase_host: string;
      m1_username: string;
      m2_username: string;
    }[];
  };
  public profileStoreroom: {
    nb: number;
    list: {
      seller_id: number;
      buyer_id: number;
      m1_username: string;
      m2_username: string;
      deposit_ip: string;
      purchase_ip: string;
      return_time: number;
      purchase_date: number;
      resource_id: number;
      quantity: number;
      rate: number;
    }[];
  };
  public profileAttacks: {
    nb: number;
    list: {
      attacking: number;
      attacking_name: string;
      ip_attacking: string;
      defender: number;
      defender_name: string;
      ip_defender: string;
      time: number;
    }[];
  };
  public profileNotes = '';

  private subPlayer: Subscription;
  private subTitle: Subscription;

  Tools = Tools;
  parseInt = Number.parseInt;

  bomb = bomb;
  comments = comments;
  eye = eye;
  users = users;

  constructor() {
    this.subPlayer = new Subscription();
    this.subTitle = new Subscription();

    this.profileConnections = {
      list: [],
      nb: 0,
    };
    this.profileIP = {
      attack_history: [],
      connection: [],
      email_modification: [],
      lostpassword: [],
      password_modification: [],
      storeroom: [],
      storeroom_historic: [],
      support_msg: [],
      trade_historic_sell: [],
      trade_historic_buy: [],
      treasure_history: [],
      userrename: [],
    };
    this.profileTrade = {
      nb: 0,
      list: [],
    };
    this.profileStoreroom = {
      nb: 0,
      list: [],
    };
    this.profileAttacks = {
      nb: 0,
      list: [],
    };
  }

  ngOnInit() {
    this.user.checkPermissions([1]);

    //Reload when only the id changes (same component reused)
    this.route.paramMap
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(params => {
        this.load(params.get('id') ?? '0');
      });

    this.socket.on('adminProfile', (data: { player: object }) => {
      this.adminProfileComponentChangeDetectorRef.markForCheck();
      this.adminProfile = data.player as typeof this.adminProfile;
    });

    this.socket.on('adminUserBlock', () => {
      this.adminProfileComponentChangeDetectorRef.markForCheck();
      this.getProfile();
    });
    this.socket.on('adminUserUnblock', () => {
      this.adminProfileComponentChangeDetectorRef.markForCheck();
      this.getProfile();
    });
    this.socket.on('adminChatBlock', () => {
      this.adminProfileComponentChangeDetectorRef.markForCheck();
      this.getProfile();
    });
    this.socket.on('adminChatUnblock', () => {
      this.adminProfileComponentChangeDetectorRef.markForCheck();
      this.getProfile();
    });

    this.socket.on('adminProfileConnections', data => {
      this.adminProfileComponentChangeDetectorRef.markForCheck();
      this.profileConnections = data;
    });
    this.socket.on('adminProfileIP', data => {
      this.adminProfileComponentChangeDetectorRef.markForCheck();
      this.profileIP = data;
    });
    this.socket.on('adminProfileTrade', data => {
      this.adminProfileComponentChangeDetectorRef.markForCheck();
      this.profileTrade = data;
    });
    this.socket.on('adminProfileStoreroom', data => {
      this.adminProfileComponentChangeDetectorRef.markForCheck();
      this.profileStoreroom = data;
    });
    this.socket.on('adminProfileAttacks', data => {
      this.adminProfileComponentChangeDetectorRef.markForCheck();
      this.profileAttacks = data;
    });
    this.socket.on('adminProfileNotes', data => {
      this.adminProfileComponentChangeDetectorRef.markForCheck();
      this.profileNotes = data;
    });
  }

  load(userId: string) {
    this.profile.set({
      membre_id: Number.parseInt(userId),
      username: '',
      membre_status: 0,
      chat_allowed: 1,
      alliance: 0,
    });

    this.socket.emit('adminProfile', this.profile().membre_id);
    this.socket.emit('adminProfileConnections', {
      id: this.profile().membre_id,
      page: 1,
    });
    this.socket.emit('adminProfileIP', this.profile().membre_id);
    this.socket.emit('adminProfileTrade', {
      id: this.profile().membre_id,
      page: 1,
    });
    this.socket.emit('adminProfileStoreroom', {
      id: this.profile().membre_id,
      page: 1,
    });
    this.socket.emit('adminProfileAttacks', {
      id: this.profile().membre_id,
      page: 1,
    });
    this.socket.emit('adminProfileNotes', { id: this.profile().membre_id });

    this.getProfile();
  }

  ngOnDestroy() {
    this.socket.removeListener('adminProfile');
    this.socket.removeListener('adminUserBlock');
    this.socket.removeListener('adminUserUnblock');
    this.socket.removeListener('adminChatBlock');
    this.socket.removeListener('adminChatUnblock');

    this.socket.removeListener('adminProfileConnections');
    this.socket.removeListener('adminProfileIP');
    this.socket.removeListener('adminProfileTrade');
    this.socket.removeListener('adminProfileStoreroom');
    this.socket.removeListener('adminProfileAttacks');
    this.socket.removeListener('adminProfileNotes');

    this.subPlayer.unsubscribe();
    this.subTitle.unsubscribe();
  }

  getProfile() {
    const url =
      this.socket.url +
      '/api/playerProfile/' +
      this.profile().membre_id.toString() +
      '.json';
    this.subPlayer = this.http
      .get(url)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((res: object) => {
        this.adminProfileComponentChangeDetectorRef.markForCheck();
        const player = res as {
          membre_id: number;
          username: string;
          membre_status: number;
          chat_allowed: number;
          alliance: number;
        };
        if (player.membre_id) {
          this.profile.set(player);

          this.subTitle = this.translate
            .get('Player profile:')
            .subscribe((res: string) => {
              this.adminProfileComponentChangeDetectorRef.markForCheck();
              this.titleService.setTitle(res + ' ' + player.username);
            });
        }
      });
  }

  adminUserBlock() {
    if (this.profile().membre_status === 1) {
      this.socket.emit('adminUserBlock', this.profile().membre_id);
    } else if (this.profile().membre_status === 3) {
      this.socket.emit('adminUserUnblock', this.profile().membre_id);
    }
  }

  adminChatBlock() {
    if (this.profile().chat_allowed === 1) {
      this.socket.emit('adminChatBlock', this.profile().membre_id);
    } else {
      this.socket.emit('adminChatUnblock', this.profile().membre_id);
    }
  }

  adminAllianceChief() {
    this.socket.emit('adminAllianceChief', this.profile().membre_id);
  }

  setMenu(i: number) {
    this.menu = i;
  }

  profileNotesSave() {
    this.socket.emit('adminProfileNotesSave', {
      id: this.profile().membre_id,
      text: this.profileNotes,
    });
  }

  reasonSave() {
    this.socket.emit('adminReasonSave', {
      id: this.profile().membre_id,
      text: this.adminProfile.blocked_reason,
    });
  }

  profileConnectionsChange(page: number) {
    this.socket.emit('adminProfileConnections', {
      id: this.profile().membre_id,
      page: page,
    });
  }
  profileTradeChange(page: number) {
    this.socket.emit('adminProfileTrade', {
      id: this.profile().membre_id,
      page: page,
    });
  }
  profileStoreroomChange(page: number) {
    this.socket.emit('adminProfileStoreroom', {
      id: this.profile().membre_id,
      page: page,
    });
  }
  profileAttacksChange(page: number) {
    this.socket.emit('adminProfileAttacks', {
      id: this.profile().membre_id,
      page: page,
    });
  }
}
