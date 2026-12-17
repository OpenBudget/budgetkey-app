import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';

import { CommonComponentsModule } from '../common-components/common-components.module';
import { ListComponentsModule } from '../list-components/list-components.module';
import { GovbuyPageComponent } from './govbuy-page/govbuy-page.component';

// ״רכש פתוח״ (open procurement): the government's purchasing - tenders, exemptions and contracts - for its
// suppliers and for those who buy for it. Its page has the open procurement theme even without one in the URL.
@NgModule({
  declarations: [
    GovbuyPageComponent,
  ],
  imports: [
    CommonModule,
    CommonComponentsModule,
    ListComponentsModule,
    RouterModule.forChild([
      { path: '', component: GovbuyPageComponent, data: {theme: 'govbuy'} },
    ]),
  ],
  providers: [provideHttpClient(withInterceptorsFromDi())],
})
export class GovbuyModule { }
