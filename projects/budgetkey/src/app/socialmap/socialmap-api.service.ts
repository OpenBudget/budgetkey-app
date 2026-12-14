import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, map } from 'rxjs';

// The numbers on the social map's main page: one document, made by the data pipelines
export interface DistrictTotals {
  // Its most prominent fields of activity, relative to the other districts
  foas: string[];
  // Its active organizations
  totals: number;
}

export interface FieldOfActivity {
  label: string;
  // Active organizations in the field
  num: number;
  // The bubble, and where its label goes, in the chart's coordinates
  x: number;
  y: number;
  r: number;
  label_x: number;
  label_y: number;
}

export interface Funder {
  label: string;
  amount: number;
  amount_fmt: string;
}

export interface SocialmapData {
  details: {
    district_totals: {[district: string]: DistrictTotals};
    foa_stats: {width: number, height: number, items: FieldOfActivity[]};
    total_active_cities: number;
    total_active_foas: number;
    total_active_orgs: number;
    total_received: number;
  };
  // The first one is the government ministries' transfers to organizations, as an adamkey chart
  charts: {type: string, chart: {values: Funder[]}}[];
}

const DOC_URL = 'https://next.obudget.org/get/' + encodeURIComponent('reports/ngos-main-page');

@Injectable()
export class SocialmapApiService {

  constructor(private http: HttpClient) {}

  mainPage(): Observable<SocialmapData> {
    return this.http.get<{value: SocialmapData}>(DOC_URL).pipe(map((res) => res.value));
  }
}
