import { Component, Input, OnChanges } from '@angular/core';
import { GlobalSettingsService } from '../../common-components/global-settings.service';
import { SocialmapData } from '../socialmap-api.service';
import { MORE_FIELDS_QUERY, activityReportPath } from '../socialmap-utils';

// The busiest fields of activity as bars, for the narrow screens that have no room for the bubbles
@Component({
  selector: 'app-socialmap-fields-bars',
  templateUrl: './fields-bars.component.html',
  styleUrls: ['./fields-bars.component.less'],
  standalone: false
})
export class SocialmapFieldsBarsComponent implements OnChanges {
  @Input() stats: SocialmapData['details']['foa_stats'];

  readonly activityReportPath = activityReportPath;
  readonly MORE_FIELDS_QUERY = MORE_FIELDS_QUERY;
  // The scale's end, a little past the longest bar
  max = 1;

  constructor(public globalSettings: GlobalSettingsService) {}

  ngOnChanges() {
    this.max = 1.1 * Math.max(1, ...(this.stats?.items || []).map((i) => i.num));
  }
}
