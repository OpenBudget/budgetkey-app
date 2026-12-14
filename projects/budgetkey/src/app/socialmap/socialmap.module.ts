import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';

import { CommonComponentsModule } from '../common-components/common-components.module';
import { ListComponentsModule } from '../list-components/list-components.module';
import { ChartsModule } from '../charts/charts.module';
import { SocialmapApiService } from './socialmap-api.service';
import { SocialmapPageComponent } from './socialmap-page/socialmap-page.component';
import { HakolKorePageComponent } from './hakol-kore-page/hakol-kore-page.component';
import { SocialmapStatAnchorComponent } from './stat-anchor/stat-anchor.component';
import { SocialmapDistrictsMapComponent } from './districts-map/districts-map.component';
import { SocialmapFieldsBubblesComponent } from './fields-bubbles/fields-bubbles.component';
import { SocialmapFieldsBarsComponent } from './fields-bars/fields-bars.component';

// ״המפה החברתית״ (the social map): the third sector's organizations, where they're active and the
// government's money they get. Its pages have the social map's theme even without one in the URL.
@NgModule({
  declarations: [
    SocialmapPageComponent,
    HakolKorePageComponent,
    SocialmapStatAnchorComponent,
    SocialmapDistrictsMapComponent,
    SocialmapFieldsBubblesComponent,
    SocialmapFieldsBarsComponent,
  ],
  imports: [
    CommonModule,
    CommonComponentsModule,
    ListComponentsModule,
    ChartsModule,
    RouterModule.forChild([
      { path: '', component: SocialmapPageComponent, data: {theme: 'socialmap'} },
      { path: 'hakol-kore', component: HakolKorePageComponent, data: {theme: 'socialmap'} },
    ]),
  ],
  providers: [SocialmapApiService, provideHttpClient(withInterceptorsFromDi())],
})
export class SocialmapModule { }
