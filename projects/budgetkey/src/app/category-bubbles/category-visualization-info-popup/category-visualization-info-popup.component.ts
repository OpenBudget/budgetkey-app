import { Component, Input} from '@angular/core';
import { formatNumber } from '../format-number';
import { __T } from '../../common-components/main-page-translations';


@Component({
    selector: 'category-visualization-info-popup',
    templateUrl: './category-visualization-info-popup.component.html',
    styleUrls: ['./category-visualization-info-popup.component.less'],
    standalone: false
})
export class CategoryVisualizationInfoPopupComponent {

  @Input() bubble: any;
  @Input() color: string;

  currentTab: any = 0;
  __ = __T;

  formatPercents(value: number): string {
    return formatNumber(value, 1) + '%';
  }

  formatAmount(value: number): string {
    return formatNumber(value, 2);
  }
}

