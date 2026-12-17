import { Component, EventEmitter, Output } from '@angular/core';
import { IncomeApiService, TaxItem } from '../../income-api.service';
import { formatNumberWithSuffix } from '../../income-format';

interface ChosenTax {
  item: TaxItem;
  // Its new income, in percent of its current income
  rate: number | null;
}

// Any other income item, found by its name: change it by a percentage of its current income
@Component({
  selector: 'app-income-joker-tax',
  templateUrl: './joker-tax.component.html',
  styleUrls: ['./joker-tax.component.less'],
  standalone: false
})
export class JokerTaxComponent {
  @Output() changed = new EventEmitter<number>();

  found: TaxItem[] = [];
  chosen: ChosenTax[] = [];
  fetching = false;
  searched = false;

  constructor(private api: IncomeApiService) {}

  async search(text: string) {
    text = text.trim();
    if (!text) {
      return;
    }
    this.fetching = true;
    try {
      this.found = await this.api.fetchTaxByTitle(text);
    } finally {
      this.fetching = false;
      this.searched = true;
    }
  }

  isChosen(item: TaxItem) {
    return this.chosen.some((tax) => tax.item.title === item.title);
  }

  add(item: TaxItem) {
    if (!this.isChosen(item)) {
      this.chosen.push({item, rate: null});
    }
  }

  remove(tax: ChosenTax) {
    this.chosen = this.chosen.filter((t) => t !== tax);
    this.update();
  }

  reset() {
    this.chosen = [];
    this.update();
  }

  diff(tax: ChosenTax) {
    return tax.rate === null ? 0 : tax.item.amount * tax.rate / 100 - tax.item.amount;
  }

  update() {
    this.changed.emit(this.chosen.reduce((sum, tax) => sum + this.diff(tax), 0));
  }

  format(value: number) {
    return formatNumberWithSuffix(value, 2);
  }
}
