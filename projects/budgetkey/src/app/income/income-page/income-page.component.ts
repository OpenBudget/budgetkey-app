import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { switchMap } from 'rxjs';
import { GlobalSettingsService } from '../../common-components/global-settings.service';
import { PlatformService } from '../../common-components/platform.service';
import { SeoService } from '../../common-components/seo.service';
import { DEFICIT_FUNDING, IncomeApiService, IncomeItem } from '../income-api.service';
import { INCOME_TEXTS } from '../income-texts';
import { __T, loadMainPageTranslations } from '../../common-components/main-page-translations';

// A group of income items, as a bubble chart: its biggest items, and the rest as 'אחר'
export interface IncomeCategory {
  name: string;
  amount: number;
  // Its share of the state's income (for deficit funding, of the income and the deficit funding together)
  percent: number;
  // The bubbles' size when not hovered, relative to when they are
  scale: number;
  values: {[name: string]: {amount: number, name: string, href?: string, shortName?: string}};
}

// Bubbles shown for each category; the rest are added up as 'אחר'
const MAX_ITEMS = 5;

const DESCRIPTION = 'אספנו והנגשנו ב״מקור הכסף״ את כל המידע על הכנסות המדינה – כדי שנוכל לדעת מאיפה מגיע הכסף של המדינה';

// ״מקור הכסף״ (the source of money): the state's income - what it's made of, what taxes are and how they work,
// and a game of changing them. It was an app of its own (budgetkey-app-source-of-money), served at the same path.
@UntilDestroy()
@Component({
  selector: 'app-income-page',
  templateUrl: './income-page.component.html',
  styleUrls: ['./income-page.component.less'],
  standalone: false
})
export class IncomePageComponent implements OnInit {

  readonly __ = __T;

  categories: IncomeCategory[] = [];
  deficitFunding: IncomeCategory | null = null;
  items: IncomeItem[] = [];
  totalAmount = 0;
  year = 0;
  translated = false;

  constructor(private api: IncomeApiService, private seo: SeoService, public globalSettings: GlobalSettingsService,
              private http: HttpClient, private ps: PlatformService) {}

  get texts() {
    return INCOME_TEXTS[this.globalSettings.lang] || INCOME_TEXTS['he'];
  }

  ngOnInit() {
    this.globalSettings.ready.pipe(
      switchMap(() => {
        this.seo.setSeo(this.texts.title, 'https://next.obudget.org/income');
        this.seo.setDescription(DESCRIPTION);
        return loadMainPageTranslations(this.globalSettings, this.http, this.ps);
      }),
      untilDestroyed(this),
    ).subscribe(() => this.translated = true);
    // The numbers come from the API's queries, so like the original they're loaded in the browser
    if (this.ps.browser()) {
      this.load().catch((err) => console.error('Failed to load the state\'s income', err));
    }
  }

  async load() {
    this.year = await this.api.getYear();
    const items = await this.api.getIncomeItems();
    this.items = items;

    const byCategory: {[name: string]: IncomeCategory} = {};
    let total = 0;
    for (const item of items) {
      if (!item.allocated) {
        continue;
      }
      const category = byCategory[item.func_title] ||= {name: item.func_title, amount: 0, percent: 0, scale: 1, values: {}};
      category.amount += item.allocated;
      category.values[item.title] = {amount: item.allocated, name: item.title, href: `/i/budget/${item.code}/${item.year}`};
      if (item.func_title !== DEFICIT_FUNDING) {
        total += item.allocated;
      }
    }

    const categories = Object.values(byCategory);
    for (const category of categories) {
      const sorted = Object.values(category.values).sort((a, b) => b.amount - a.amount);
      if (sorted.length >= MAX_ITEMS) {
        const values: IncomeCategory['values'] = {};
        for (const value of sorted.slice(0, MAX_ITEMS - 1)) {
          values[value.name] = {...value, shortName: value.name.length > 10 ? value.name.slice(0, 10) + '...' : value.name};
        }
        const rest = sorted.slice(MAX_ITEMS - 1).reduce((sum, value) => sum + value.amount, 0);
        if (rest > 0) {
          values['אחר'] = {amount: rest, name: 'אחר'};
        }
        category.values = values;
      }
    }

    const deficitFunding = categories.find((category) => category.name === DEFICIT_FUNDING) || null;
    if (deficitFunding) {
      deficitFunding.percent = deficitFunding.amount / (total + deficitFunding.amount) * 100;
    }
    const others = categories.filter((category) => category !== deficitFunding);
    for (const category of others) {
      category.percent = category.amount / total * 100;
    }
    this.totalAmount = total;
    this.deficitFunding = deficitFunding;
    this.categories = others.sort((a, b) => b.amount - a.amount);
  }
}
