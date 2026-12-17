import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, firstValueFrom, map, shareReplay } from 'rxjs';
import MANUAL_DATA_JSON from './income-manual-data.json';

const API_URL = 'https://next.obudget.org/api/query?query=';

export const DEFICIT_FUNDING = 'הכנסות למימון גירעון';

// A budget year counts as loaded once its planned income (excluding deficit funding) passes this amount -
// partially loaded years (e.g. a proposal with only a few rows) are skipped.
// Keep in sync with scripts/check-income-data-freshness.js
const MIN_YEAR_INCOME = 100000000000;

// Facts that don't come from the API, updated by hand (and checked monthly, see the file's comment)
export const MANUAL_DATA: any = MANUAL_DATA_JSON;

export interface IncomeItem {
  year: number;
  func_title: string;
  title: string;
  code: string;
  allocated: number;
}

export interface TaxItem {
  code: string;
  title: string;
  year: number;
  amount: number;
}

// The state's income, from the budget's income items (codes starting with 0000) of the latest year that has them
@Injectable()
export class IncomeApiService {

  private year$: Observable<number>;
  private taxes: Promise<{[code: string]: TaxItem}> | null = null;

  constructor(private http: HttpClient) {
    this.year$ = this.query<{year: number}>(`
      SELECT year FROM budget
      WHERE code LIKE '0000%%' AND length(code) = 6
        AND coalesce(func_cls_title_2->>0, '') != '${DEFICIT_FUNDING}'
      GROUP BY 1
      HAVING sum(net_allocated) > ${MIN_YEAR_INCOME}
      ORDER BY 1 DESC
      LIMIT 1
    `).pipe(
      map((rows) => rows.length ? rows[0].year : new Date().getFullYear()),
      shareReplay(1),
    );
  }

  private query<T>(sql: string): Observable<T[]> {
    return this.http.get<{rows: T[]}>(API_URL + encodeURIComponent(sql)).pipe(map((res) => res.rows || []));
  }

  private queryP<T>(sql: string): Promise<T[]> {
    return firstValueFrom(this.query<T>(sql));
  }

  // The latest year for which the state's income budget is loaded
  getYear(): Promise<number> {
    return firstValueFrom(this.year$);
  }

  // Income items (6 digit codes) for the latest year
  async getIncomeItems(): Promise<IncomeItem[]> {
    const year = await this.getYear();
    return this.queryP<IncomeItem>(`
      SELECT year, func_cls_title_2->>0 AS func_title, title, code, net_allocated AS allocated
      FROM budget
      WHERE year = ${year} AND code LIKE '0000%%' AND length(code) = 6
      ORDER BY func_title, code
    `);
  }

  // Planned income, excluding deficit funding, for the latest year
  async getTotalIncome(): Promise<number> {
    const year = await this.getYear();
    const rows = await this.queryP<{allocated: number}>(`
      SELECT sum(net_allocated) AS allocated
      FROM budget
      WHERE year = ${year} AND code LIKE '0000%%' AND length(code) = 6
        AND coalesce(func_cls_title_2->>0, '') != '${DEFICIT_FUNDING}'
    `);
    return rows.length ? rows[0].allocated : 0;
  }

  private fetchTaxes(): Promise<{[code: string]: TaxItem}> {
    if (!this.taxes) {
      this.taxes = this.getYear().then((year) => {
        const codes = Object.values<any>(MANUAL_DATA.taxRates).map((tax) => tax.code);
        return this.queryP<TaxItem>(`
          SELECT code, title, year, net_allocated AS amount
          FROM budget
          WHERE year = ${year} AND code IN ('${codes.join("','")}')
        `);
      }).then((rows) => Object.fromEntries(rows.map((row) => [row.code, row])));
    }
    return this.taxes;
  }

  // A single income item, by its code, for the latest year
  async get(code: string): Promise<TaxItem> {
    const taxes = await this.fetchTaxes();
    return taxes[code] || {code, title: '', year: await this.getYear(), amount: 0};
  }

  // Income items for the latest year whose title contains the given text
  async fetchTaxByTitle(title: string): Promise<TaxItem[]> {
    const year = await this.getYear();
    return this.queryP<TaxItem>(`
      SELECT DISTINCT ON (title) code, title, year, net_allocated AS amount
      FROM budget
      WHERE year = ${year} AND code LIKE '0000%%'
        AND strpos(title, '${title.replace(/'/g, "''")}') > 0
        AND coalesce(net_allocated, 0) != 0
      ORDER BY title, length(code)
    `);
  }
}
