import { Component, Input } from '@angular/core';
import { SocialmapData } from '../socialmap-api.service';
import { ACTIVE_ORG_TOOLTIP, SocialmapTab } from '../socialmap-utils';

// A tab's headline: its icon and the one number it's about
@Component({
  selector: 'app-socialmap-stat-anchor',
  templateUrl: './stat-anchor.component.html',
  styleUrls: ['./stat-anchor.component.less'],
  standalone: false
})
export class SocialmapStatAnchorComponent {
  @Input() kind: SocialmapTab;
  @Input() details: SocialmapData['details'];

  readonly ACTIVE_ORG_TOOLTIP = ACTIVE_ORG_TOOLTIP;

  num(n: number) {
    return (n || 0).toLocaleString('en-US', {maximumFractionDigits: 0});
  }
}
