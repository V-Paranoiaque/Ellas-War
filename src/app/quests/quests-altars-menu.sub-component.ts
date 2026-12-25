import { Component, inject } from "@angular/core";
import {
    TranslateDirective,
    TranslatePipe,
    TranslateService,
} from '@ngx-translate/core';
import { UserComponent as User } from '../../services/user.service';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';

@Component({
    selector: "app-quests-altars-menu",
    templateUrl: "./quests-altars-menu.sub-component.html",
    styleUrls: ["./quests.component.css"],
    imports: [
        CommonModule, RouterModule,
        TranslateDirective,
        TranslatePipe,
    ],
})
export class QuestsAltarsMenuSubComponent {
    user = inject(User);
    translate = inject(TranslateService);
    localPage = inject(Router).url.split('/')[1];
}
