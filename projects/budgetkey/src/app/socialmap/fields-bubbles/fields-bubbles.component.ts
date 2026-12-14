import { Component, Input } from '@angular/core';
import { Router } from '@angular/router';
import { GlobalSettingsService } from '../../common-components/global-settings.service';
import { FieldOfActivity, SocialmapData } from '../socialmap-api.service';
import { MORE_FIELDS_QUERY, activityReportPath } from '../socialmap-utils';

// The busiest fields of activity, as bubbles sized by their active organizations, each labelled with
// a link to the field's report. The layout comes with the data, in its own coordinates, and is scaled
// to the width the chart gets.
@Component({
  selector: 'app-socialmap-fields-bubbles',
  templateUrl: './fields-bubbles.component.html',
  styleUrls: ['./fields-bubbles.component.less'],
  standalone: false
})
export class SocialmapFieldsBubblesComponent {
  @Input() stats: SocialmapData['details']['foa_stats'];

  readonly activityReportPath = activityReportPath;
  readonly MORE_FIELDS_QUERY = MORE_FIELDS_QUERY;

  constructor(public globalSettings: GlobalSettingsService, private router: Router) {}

  // From the label to its bubble
  leader(item: FieldOfActivity) {
    return `M${item.label_x + 15},${item.label_y + 20} L${item.label_x + 45},${item.label_y + 20} L${item.x},${item.y}`;
  }

  // The label's place, in percent of the chart's size: it ends a little before the dot its leader starts at
  labelRight(item: FieldOfActivity) {
    return (100 * (this.stats.width - item.label_x - 8) / this.stats.width) + '%';
  }

  labelTop(item: FieldOfActivity) {
    return (100 * item.label_y / this.stats.height) + '%';
  }

  open(item: FieldOfActivity) {
    this.router.navigate([activityReportPath(item.label)], {queryParams: {theme: this.globalSettings.themeId}});
  }
}
