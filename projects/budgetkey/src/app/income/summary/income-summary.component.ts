import { Component, Input } from '@angular/core';
import { bareFormatValue, valueSuffix } from '../income-format';
import { __T } from '../../common-components/main-page-translations';

// The year's approved income, in a sentence
@Component({
  selector: 'app-income-summary',
  templateUrl: './income-summary.component.html',
  styleUrls: ['./income-summary.component.less'],
  standalone: false
})
export class IncomeSummaryComponent {
  @Input() amount = 0;
  @Input() year = 0;

  readonly __ = __T;

  formatValue(value: number) {
    return bareFormatValue(value, 0);
  }

  valueSuffix(value: number) {
    return valueSuffix(value);
  }
}
