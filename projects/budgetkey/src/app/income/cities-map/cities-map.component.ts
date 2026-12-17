import { Component, OnInit, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { geoMercator, geoPath } from 'd3-geo';
import type { FeatureCollection, Geometry } from 'geojson';
import { GlobalSettingsService } from '../../common-components/global-settings.service';
import { PlatformService } from '../../common-components/platform.service';
import { formatNumberWithSuffix } from '../income-format';

interface CityProperties {
  name: string;
  name_ar: string | null;
  // Income tax paid by the city's employees, in ₪
  income: number;
}

interface City {
  name: string;
  income: number;
  path: string;
  fill: string;
  // Where its popup points to, in the map's coordinates
  x: number;
  y: number;
}

// The country is tall and narrow
const WIDTH = 400;
const HEIGHT = 840;

// The cities' boundaries (from OpenStreetMap, simplified) and income tax (from the Israel Tax Authority)
const DATA_URL = 'assets/income/cities.geo.json';

// From almost white to red, rising quickly at first so that the many cities with little income are told apart
function fill(share: number) {
  const t = Math.pow(Math.max(0, Math.min(1, share)), 0.25);
  return `hsla(0, 100%, ${98 - 44 * t}%, 0.8)`;
}

// The income tax that employees pay, by the city they live in, on a map drawn from the cities' boundaries
@UntilDestroy()
@Component({
  selector: 'app-income-cities-map',
  templateUrl: './cities-map.component.html',
  styleUrls: ['./cities-map.component.less'],
  standalone: false
})
export class CitiesMapComponent implements OnInit {

  readonly WIDTH = WIDTH;
  readonly HEIGHT = HEIGHT;
  readonly legend = [0, 0.25, 0.5, 0.75, 1].map((share) => fill(share));

  cities = signal<City[]>([]);
  selected = signal<City | null>(null);
  maxIncome = 0;

  constructor(private http: HttpClient, private ps: PlatformService, private globalSettings: GlobalSettingsService) {}

  ngOnInit() {
    if (!this.ps.browser()) {
      return;
    }
    this.http.get<FeatureCollection<Geometry, CityProperties>>(this.ps.BASE + '/' + DATA_URL)
      .pipe(untilDestroyed(this))
      .subscribe({
        next: (collection) => this.draw(collection),
        error: (err) => console.error('Failed to load the cities\' map', err),
      });
  }

  draw(collection: FeatureCollection<Geometry, CityProperties>) {
    const projection = geoMercator().fitSize([WIDTH, HEIGHT], collection);
    const path = geoPath(projection);
    const arabic = this.globalSettings.lang === 'ar';
    this.maxIncome = Math.max(...collection.features.map((f) => f.properties.income));
    const cities = collection.features.map((feature) => {
      const [x, y] = path.centroid(feature);
      return {
        name: (arabic && feature.properties.name_ar) || feature.properties.name,
        income: feature.properties.income,
        path: path(feature) || '',
        fill: fill(feature.properties.income / this.maxIncome),
        x, y,
      };
    });
    // The bigger ones on top, so that their outline isn't hidden by their neighbors'
    this.cities.set(cities.sort((a, b) => a.income - b.income));
  }

  select(city: City | null) {
    this.selected.set(city);
  }

  format(amount: number) {
    return formatNumberWithSuffix(amount, 2);
  }
}
