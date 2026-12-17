import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';

import { CommonComponentsModule } from '../common-components/common-components.module';
import { ListComponentsModule } from '../list-components/list-components.module';
import { ChartsModule } from '../charts/charts.module';
import { CategoryBubblesModule } from '../category-bubbles/category-bubbles.module';
import { IncomeApiService } from './income-api.service';
import { IncomePageComponent } from './income-page/income-page.component';
import { IncomeSummaryComponent } from './summary/income-summary.component';
import { IncomeTabsComponent } from './income-tabs/income-tabs.component';
import { TopicsTabComponent } from './topics-tab/topics-tab.component';
import { BreakdownsTabComponent } from './breakdowns-tab/breakdowns-tab.component';
import { CitiesMapComponent } from './cities-map/cities-map.component';
import { TaxGameComponent } from './tax-game/tax-game.component';
import { SingleValueTaxComponent } from './tax-game/single-value-tax/single-value-tax.component';
import { JokerTaxComponent } from './tax-game/joker-tax/joker-tax.component';

// ״מקור הכסף״ (the source of money): the state's income
@NgModule({
  declarations: [
    IncomePageComponent,
    IncomeSummaryComponent,
    IncomeTabsComponent,
    TopicsTabComponent,
    BreakdownsTabComponent,
    CitiesMapComponent,
    TaxGameComponent,
    SingleValueTaxComponent,
    JokerTaxComponent,
  ],
  imports: [
    CommonModule,
    FormsModule,
    CommonComponentsModule,
    ListComponentsModule,
    ChartsModule,
    CategoryBubblesModule,
    RouterModule.forChild([
      { path: '', component: IncomePageComponent },
    ]),
  ],
  providers: [IncomeApiService, provideHttpClient(withInterceptorsFromDi())],
})
export class IncomeModule { }
