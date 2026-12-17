import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { IncomeApiService, MANUAL_DATA, TaxItem } from '../../income-api.service';
import { formatNumberWithSuffix } from '../../income-format';
import { PlatformService } from '../../../common-components/platform.service';
import type { SingleTaxId } from '../tax-game.component';

interface TaxInfo {
  code: string;
  currentRate: number;
  rateYear: number;
  units: string;
  demoText: string;
  demoPlaceholder: number;
  demoUnits: string;
  demoResultText: string;
  // Divides the rate times the demo's amount, into ₪
  normalizer: number;
  description: string;
  title: string;
}

const TAXES: {[id in SingleTaxId]: TaxInfo} = {
  delek: {
    code: MANUAL_DATA.taxRates.delek.code,
    currentRate: MANUAL_DATA.taxRates.delek.rate,
    rateYear: MANUAL_DATA.taxRates.delek.year,
    units: 'שקלים לליטר',
    demoText: ' לדוגמה ניקח מיכל של',
    demoPlaceholder: 40,
    demoUnits: 'ליטרים',
    demoResultText: 'תשלום עבור מילוי של מיכל זה ',
    normalizer: 1,
    description: 'הוא מס בסכום קבוע עבור כל ליטר ומטרתו לצמצם את צריכת הדלק בישראל.',
    title: 'מס דלק',
  },
  maam: {
    code: MANUAL_DATA.taxRates.maam.code,
    currentRate: MANUAL_DATA.taxRates.maam.rate,
    rateYear: MANUAL_DATA.taxRates.maam.year,
    units: 'אחוזים',
    demoText: ' לדוגמה ניקח מוצר שמחירו',
    demoPlaceholder: 3000,
    demoUnits: 'שקלים',
    demoResultText: 'תשלום עבור מוצר זה',
    normalizer: 100,
    description: '(מס ערך מוסף) הוא מס המוטל על כל קניה. סכום המע"מ מחושב בשיעור קבוע ממחיר הרכישה.',
    title: 'מע"מ',
  },
  tabak: {
    code: MANUAL_DATA.taxRates.tabak.code,
    currentRate: MANUAL_DATA.taxRates.tabak.rate,
    rateYear: MANUAL_DATA.taxRates.tabak.year,
    units: 'ש"ח לק"ג',
    demoText: ' לדוגמה טבק לגלגול במשקל',
    demoPlaceholder: 50,
    demoUnits: 'גרם',
    demoResultText: 'תשלום עבור הטבק',
    normalizer: 1000,
    description: 'מוטל על מוצרי טבק בסכום קבוע לקילוגרם ומטרתו לצמצם צריכה של מוצרים כמו סיגריות.',
    title: 'מס טבק',
  },
};

// A tax with a single rate - per liter, percent or kilogram: a new rate, what it means for an example
// purchase, and the change in the state's income (assuming the same consumption)
@Component({
  selector: 'app-income-single-value-tax',
  templateUrl: './single-value-tax.component.html',
  styleUrls: ['./single-value-tax.component.less'],
  standalone: false
})
export class SingleValueTaxComponent implements OnInit {
  @Input() taxType: SingleTaxId;
  // The change in income from the other taxes, which this one can balance out
  @Input() othersDiff = 0;
  @Output() changed = new EventEmitter<number>();
  @Output() loaded = new EventEmitter<number>();

  newRate: number | null = null;
  demoValue = 0;
  enoughToBalance = true;
  private item: TaxItem | null = null;

  constructor(private api: IncomeApiService, private ps: PlatformService) {}

  get tax() {
    return TAXES[this.taxType];
  }

  async ngOnInit() {
    this.demoValue = this.tax.demoPlaceholder;
    if (!this.ps.browser()) {
      return;
    }
    this.item = await this.api.get(this.tax.code);
    this.loaded.emit(this.item.amount);
  }

  // The tax's income at the new rate, less its current income
  rateChanged() {
    const amount = this.item?.amount || 0;
    this.changed.emit(this.newRate === null ? 0 : amount / this.tax.currentRate * this.newRate - amount);
  }

  // The rate at which this tax makes up for the changes in the others
  balanceOut() {
    const amount = this.item?.amount || 0;
    const rate = this.tax.currentRate / amount * (amount - this.othersDiff);
    this.enoughToBalance = rate >= 0;
    if (this.enoughToBalance) {
      this.newRate = rate;
      this.rateChanged();
    }
  }

  abs(value: number) {
    return Math.abs(value);
  }

  format(value: number) {
    return formatNumberWithSuffix(value, 2);
  }
}
