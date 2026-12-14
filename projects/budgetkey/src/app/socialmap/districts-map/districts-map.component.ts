import { Component, Input, OnChanges, signal } from '@angular/core';
import { GlobalSettingsService } from '../../common-components/global-settings.service';
import { DistrictTotals } from '../socialmap-api.service';
import { DISTRICTS_WITH_REPORTS, districtReportPath } from '../socialmap-utils';

interface District extends DistrictTotals {
  name: string;
  label: string;
  // Its report's path, for the districts that have one
  report: string | null;
}

// The data has a few districts under two names; on the map they're one region
const REGION_ALIASES: {[name: string]: string} = {
  'מרכז': 'המרכז',
  'צפון': 'הצפון',
};

// Where the active organizations are: the districts, busiest first, and a map of Israel that
// highlights the one under the pointer
@Component({
  selector: 'app-socialmap-districts-map',
  templateUrl: './districts-map.component.html',
  styleUrls: ['./districts-map.component.less'],
  standalone: false
})
export class SocialmapDistrictsMapComponent implements OnChanges {
  @Input() totals: {[district: string]: DistrictTotals};
  // On mobile there's no room for the map, only the list
  @Input() showMap = true;

  readonly PROMINENT_TOOLTIP = 'תחומים בהם דווחה פעילות באזור בשיעור גבוה יחסית לאזורים האחרים';

  districts: District[] = [];
  // The map region under the pointer
  selected = signal<string | null>(null);

  constructor(public globalSettings: GlobalSettingsService) {}

  ngOnChanges() {
    this.districts = Object.entries(this.totals || {})
      .map(([name, totals]) => {
        const isDistrict = DISTRICTS_WITH_REPORTS.includes(name) || !!REGION_ALIASES[name];
        return {
          ...totals,
          name,
          label: isDistrict ? 'מחוז ' + name : name,
          report: DISTRICTS_WITH_REPORTS.includes(name) ? districtReportPath(name) : null,
        };
      })
      .sort((a, b) => b.totals - a.totals);
  }

  select(name: string) {
    this.selected.set(REGION_ALIASES[name] || name);
  }

  num(n: number) {
    return (n || 0).toLocaleString('en-US');
  }
}
