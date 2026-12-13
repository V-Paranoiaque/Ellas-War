import {
  Component,
  Input,
  OnChanges,
  SimpleChanges,
  inject,
} from '@angular/core';
import { IconifyIcon } from 'iconify-icon';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';

/**
 * Wrapper to @visurel/iconify-angular. (https://github.com/visurel/iconify-angular)
 * Since this lib is no longer maintained, this component replace it without any modification to the code.
 * All you need to do is to install iconify-icon (yarn add iconify-icon)
 */

const SVG_STYLE =
  '-ms-transform: rotate(360deg); -webkit-transform: rotate(360deg); transform: rotate(360deg);width: inherit;height: inherit;';

/**
 * The whole <svg> is written through the host innerHTML: server-side rendering
 * cannot set innerHTML on an <svg> element, but supports it on HTML elements.
 */
@Component({
  selector: 'app-ic-icon',
  template: '',
  host: { '[innerHTML]': 'iconHtml' },
})
export class IcIconComponent implements OnChanges {
  private readonly sanitizer = inject(DomSanitizer);

  @Input() icon: IconifyIcon | null = null;
  iconHtml: SafeHtml = this.sanitizer.bypassSecurityTrustHtml(
    IcIconComponent.render('', '')
  );

  ngOnChanges(changes: SimpleChanges): void {
    if (this.icon && changes['icon']) {
      const viewbox = `0 0 ${Number(this.icon.width)} ${Number(this.icon.height)}`;
      this.iconHtml = this.sanitizer.bypassSecurityTrustHtml(
        IcIconComponent.render(this.icon.body, viewbox)
      );
    }
  }

  private static render(body: string, viewbox: string): string {
    return (
      `<svg width="1em" height="1em" preserveAspectRatio="xMidYMid meet" viewBox="${viewbox}" style="${SVG_STYLE}">` +
      body +
      '</svg>'
    );
  }
}
