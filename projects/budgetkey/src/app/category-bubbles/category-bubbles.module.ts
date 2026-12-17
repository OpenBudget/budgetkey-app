import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CategoryVisualizationComponent } from './category-visualization/category-visualization.component';
import { CategoryVisualizationInfoPopupComponent } from './category-visualization-info-popup/category-visualization-info-popup.component';

// A budget category as a cluster of bubbles, one for each of its biggest items: the main page's
// expenses and the income page's income
@NgModule({
  declarations: [
    CategoryVisualizationComponent,
    CategoryVisualizationInfoPopupComponent,
  ],
  imports: [
    CommonModule,
  ],
  exports: [
    CategoryVisualizationComponent,
  ],
})
export class CategoryBubblesModule { }
