import { Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';

/** Page title, also copied to the title of link previews (Discord, Facebook...) */
@Injectable({ providedIn: 'root' })
export class SeoTitle extends Title {
  private readonly meta = inject(Meta);

  override setTitle(title: string) {
    super.setTitle(title);
    this.meta.updateTag({ property: 'og:title', content: title });
  }
}
