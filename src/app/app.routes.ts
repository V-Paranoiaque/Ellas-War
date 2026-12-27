import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';

import { AuthComponent } from './auth/auth.component';
import { CommunityComponent } from './community/community.component';
import { ConfidentialityComponent } from './confidentiality/confidentiality.component';
import { ConfirmComponent } from './confirm/confirm.component';
import { ConnectedplayersComponent } from './connectedplayers/connectedplayers.component';
import { ContactusComponent } from './contactus/contactus.component';
import { CreditsComponent } from './credits/credits.component';
import { DeleteAccountComponent } from './deleteaccount/deleteaccount.component';
import { DiscoverthegameComponent } from './discoverthegame/discoverthegame.component';
import { FewwordsComponent } from './fewwords/fewwords.component';
import { FreeGameComponent } from './free-game/free-game.component';
import { HelpComponent } from './help/help.component';
import { LoginComponent } from './login/login.component';
import { LostpasswordComponent } from './lostpassword/lostpassword.component';
import { NewsComponent } from './news/news.component';
import { PartnersComponent } from './partners/partners.component';
import { PermalinkComponent } from './permalink/permalink.component';
import { RegisterComponent } from './register/register.component';
import { StrategyGameComponent } from './strategy-game/strategy-game.component';
import { TandcsComponent } from './tandcs/tandcs.component';
import { TeamComponent } from './team/team.component';
import { TeamrecruitmentComponent } from './teamrecruitment/teamrecruitment.component';
import { UnsubscribeComponent } from './unsubscribe/unsubscribe.component';

import { GetfavorsComponent } from './getfavors/getfavors.component';

import { AgoraComponent } from './agora/agora.component';
import { AllianceComponent } from './alliance/alliance.component';
import { AltarsComponent } from './altars/altars.component';
import { AttacksComponent } from './attacks/attacks.component';
import { AttacksDiamondComponent } from './attacks/attacks-diamond.component';
import { AttacksSanctuariesComponent } from './attacks/attacks-sanctuaries.component';
import { AttacksSeabattlesComponent } from './attacks/attacks-seabattles.component';
import { AttacksStatsComponent } from './attacks/attacks-stats.component';
import { AttacksWarComponent } from './attacks/attacks-war.component';
import { CityComponent } from './city/city.component';
import { DetailsComponent } from './details/details.component';
import { DiplomacyComponent } from './diplomacy/diplomacy.component';
import { GamesComponent } from './games/games.component';
import { MessagesComponent } from './messages/messages.component';
import { MintsComponent } from './mints/mints.component';
import { OptionsComponent } from './options/options.component';
import { QuestsComponent } from './quests/quests.component';
import { SponsorshipComponent } from './sponsorship/sponsorship.component';
import { StatisticsComponent } from './statistics/statistics.component';
import { StrategiesComponent } from './strategies/strategies.component';
import { StoreroomComponent } from './storeroom/storeroom.component';
import { SupportComponent } from './support/support.component';


import { AlliancemembersComponent } from './alliancemembers/alliancemembers.component';
import { AllianceprofileComponent } from './allianceprofile/allianceprofile.component';
import { HonorComponent } from './honor/honor.component';
import { ProfileComponent } from './profile/profile.component';
import { RankingalliancesComponent } from './rankingalliances/rankingalliances.component';
import { RankingplayersComponent } from './rankingplayers/rankingplayers.component';
import { RankingseabattlesComponent } from './rankingseabattles/rankingseabattles.component';

import { SitemapComponent } from './sitemap/sitemap.component';
import { MainComponent } from './main/main.component';
import { Page404Component } from './page404/page404.component';

export const routes: Routes = [
  // Public
  { path: 'auth', component: AuthComponent },
  { path: 'auth/:provider', component: AuthComponent },
  { path: 'confirm/:id/:check', component: ConfirmComponent },
  { path: 'login', component: LoginComponent },
  { path: 'lostpassword', component: LostpasswordComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'register/:id', component: RegisterComponent },
  { path: 'unsubscribe/:id', component: UnsubscribeComponent },
  { path: 'unsubscribe/:id/:check', component: UnsubscribeComponent },

  // All
  { path: 'alliancemembers/:id', component: AlliancemembersComponent },
  { path: 'allianceprofile/:id', component: AllianceprofileComponent },
  { path: 'community', component: CommunityComponent },
  { path: 'confidentiality', component: ConfidentialityComponent },
  { path: 'connectedplayers', component: ConnectedplayersComponent },
  { path: 'contactus', component: ContactusComponent },
  { path: 'credits', component: CreditsComponent },
  { path: 'deleteaccount', component: DeleteAccountComponent },
  { path: 'discoverthegame', component: DiscoverthegameComponent },
  { path: 'discoverthegame/:page', component: DiscoverthegameComponent },
  { path: 'fewwords', component: FewwordsComponent },
  { path: 'free-game', component: FreeGameComponent },
  {
    path: 'guides',
    loadComponent: () =>
      import('./guides/guides.component').then(m => m.GuidesComponent),
  },
  {
    path: 'guides/:slug',
    loadComponent: () =>
      import('./guides/guides.component').then(m => m.GuidesComponent),
  },
  { path: 'help', component: HelpComponent },
  { path: 'honor', component: HonorComponent },
  { path: 'honor/:id', component: HonorComponent },
  { path: 'news', component: NewsComponent },
  { path: 'partners', component: PartnersComponent },
  { path: 'permalink', component: PermalinkComponent },
  { path: 'permalink/:id', component: PermalinkComponent },
  { path: 'profile/:id', component: ProfileComponent },
  { path: 'rankingalliances', component: RankingalliancesComponent },
  { path: 'rankingalliances/:id', component: RankingalliancesComponent },
  { path: 'rankingalliances/:id/:order', component: RankingalliancesComponent },
  { path: 'rankingplayers', component: RankingplayersComponent },
  { path: 'rankingplayers/:id', component: RankingplayersComponent },
  { path: 'rankingplayers/:id/:order', component: RankingplayersComponent },
  { path: 'rankingseabattles', component: RankingseabattlesComponent },
  { path: 'rankingseabattles/:id', component: RankingseabattlesComponent },
  { path: 'sitemap', component: SitemapComponent },
  { path: 'strategy-game', component: StrategyGameComponent },
  { path: 'tandcs', component: TandcsComponent },
  { path: 'team', component: TeamComponent },
  { path: 'teamrecruitment', component: TeamrecruitmentComponent },
  { path: 'unsubscribe', component: UnsubscribeComponent },

  // Connected all
  { path: 'getfavors', component: GetfavorsComponent },

  // Connected
  { path: 'agora', component: AgoraComponent },
  { path: 'alliance', component: AllianceComponent },
  { path: 'altars', component: AltarsComponent },
  { path: 'attacks', component: AttacksComponent },
  { path: 'attacks-diamond', component: AttacksDiamondComponent },
  { path: 'attacks-sanctuaries', component: AttacksSanctuariesComponent },
  { path: 'attacks-seabattles', component: AttacksSeabattlesComponent },
  { path: 'attacks-stats', component: AttacksStatsComponent },
  { path: 'attacks-war', component: AttacksWarComponent },
  { path: 'city', component: CityComponent },
  { path: 'details', component: DetailsComponent },
  { path: 'diplomacy', component: DiplomacyComponent },
  { path: 'games', component: GamesComponent },
  { path: 'messages', component: MessagesComponent },
  { path: 'mints', component: MintsComponent },
  { path: 'options', component: OptionsComponent },
  { path: 'quests', component: QuestsComponent },
  { path: 'sponsorship', component: SponsorshipComponent },
  { path: 'statistics', component: StatisticsComponent },
  { path: 'strategies', component: StrategiesComponent },
  { path: 'strategies/:type', component: StrategiesComponent },
  { path: 'storeroom', component: StoreroomComponent },
  { path: 'support', component: SupportComponent },
  { path: 'support/:id', component: SupportComponent },
  { path: 'support/:id/:msg', component: SupportComponent },

  // Admin
  {
    path: 'admin',
    loadChildren: () => import('./admin.routes').then(m => m.adminRoutes),
  },

  // Others
  { path: '', component: MainComponent },
  { path: '**', component: Page404Component },
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, {
      preloadingStrategy: PreloadAllModules,
      onSameUrlNavigation: 'reload',
    }),
  ],
  exports: [RouterModule],
})
export class AppRoutingModule {}
