import { Component, OnInit } from '@angular/core';
import { IncomeApiService } from '../income-api.service';
import { formatNumberWithSuffix } from '../income-format';
import { PlatformService } from '../../common-components/platform.service';

export type SingleTaxId = 'delek' | 'maam' | 'tabak';
type TaxId = SingleTaxId | 'other';
// A tax can be cancelled altogether, or have its changes ignored for now
type TaxStatus = 'none' | 'cancel' | 'ignore';

interface TaxState {
  // The change in the state's income from the tax's new rate, and the last one, for when it's no longer ignored
  diff: number;
  lastDiff: number;
  // The tax's current income
  total: number;
  status: TaxStatus;
}

// The tax game: change the rates of a few taxes (or any other income item), and see how much the state's
// income would change
@Component({
  selector: 'app-income-tax-game',
  templateUrl: './tax-game.component.html',
  styleUrls: ['./tax-game.component.less'],
  standalone: false
})
export class TaxGameComponent implements OnInit {

  readonly SINGLE_TAXES: {id: SingleTaxId, title: string}[] = [
    {id: 'delek', title: 'דלק'},
    {id: 'maam', title: 'מע"מ'},
    {id: 'tabak', title: 'טבק'},
  ];

  totalIncome = 0;
  year: number | null = null;
  current: TaxId = 'delek';
  taxes: {[id in TaxId]: TaxState} = {
    delek: {diff: 0, lastDiff: 0, total: 0, status: 'none'},
    maam: {diff: 0, lastDiff: 0, total: 0, status: 'none'},
    tabak: {diff: 0, lastDiff: 0, total: 0, status: 'none'},
    other: {diff: 0, lastDiff: 0, total: 0, status: 'none'},
  };

  constructor(private api: IncomeApiService, private ps: PlatformService) {}

  async ngOnInit() {
    if (!this.ps.browser()) {
      return;
    }
    this.year = await this.api.getYear();
    this.totalIncome = await this.api.getTotalIncome();
  }

  // What the tax adds to (or takes from) the state's income
  contribution(id: TaxId) {
    const tax = this.taxes[id];
    switch (tax.status) {
      case 'ignore': return 0;
      case 'cancel': return -tax.total;
      default: return tax.diff;
    }
  }

  totalDiff() {
    return (Object.keys(this.taxes) as TaxId[]).reduce((sum, id) => sum + this.contribution(id), 0);
  }

  // The change from all the other taxes, which a tax's new rate can balance out
  othersDiff(id: TaxId) {
    return this.totalDiff() - this.contribution(id);
  }

  changed(id: TaxId, diff: number) {
    this.taxes[id].diff = diff;
    this.taxes[id].lastDiff = diff;
  }

  toggleStatus(id: TaxId, status: TaxStatus) {
    const tax = this.taxes[id];
    tax.status = tax.status === status ? 'none' : status;
    tax.diff = tax.status === 'none' ? tax.lastDiff : (tax.status === 'cancel' ? -tax.total : 0);
  }

  format(value: number) {
    return formatNumberWithSuffix(value, 2);
  }
}
