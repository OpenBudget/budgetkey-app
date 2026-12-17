import { Component } from '@angular/core';
import { MANUAL_DATA } from '../income-api.service';
import { formatNumberWithSuffix } from '../income-format';
import INDUSTRIES from '../income-industries.json';

// More breakdowns of the taxes: by industry, and (income tax from employees) by city
@Component({
  selector: 'app-income-breakdowns-tab',
  templateUrl: './breakdowns-tab.component.html',
  styleUrls: ['./breakdowns-tab.component.less'],
  standalone: false
})
export class BreakdownsTabComponent {
  readonly industryYear: number = MANUAL_DATA.industryData.year;
  readonly mapYear: number = MANUAL_DATA.mapData.year;
  // Each industry's name and amount are sized by its share of the taxes
  readonly industries: {name: string, taxSum: number, size: number}[];

  constructor() {
    const industries = INDUSTRIES as {name: string, taxSum: number}[];
    const total = industries.reduce((sum, industry) => sum + industry.taxSum, 0);
    this.industries = industries.map((industry) => ({...industry, size: 10 * industry.taxSum / total + 1}));
  }

  format(amount: number) {
    return formatNumberWithSuffix(amount, 2);
  }
}
