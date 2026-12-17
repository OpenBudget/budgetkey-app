import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MainPageComponent } from './main-page.component';
import { MainPageRoutingModule } from './main-page-routing.module';
import { CommonComponentsModule } from '../common-components/common-components.module';
import { SpeechBubbleComponent } from './speech-bubble/speech-bubble.component';
import { MainPageSummaryComponent } from './main-page-summary/main-page-summary.component';
import { HeroComponent } from './hero/hero.component';
import { CategoryBubblesModule } from '../category-bubbles/category-bubbles.module';
import { AnalysisShowcaseComponent } from './analysis-showcase/analysis-showcase.component';
import { MushonkeyModule } from 'mushonkey';
import {} from '@angular/common/http';
import { UtilsService } from './utils.service';
import { NgxSeoModule } from '@avivharuzi/ngx-seo';
import { ListComponentsModule } from '../list-components/list-components.module';


@NgModule({
  declarations: [
    MainPageComponent,
    SpeechBubbleComponent,
    MainPageSummaryComponent,
    HeroComponent,
    AnalysisShowcaseComponent
  ],
  imports: [
    CommonModule,
    CommonComponentsModule,
    ListComponentsModule,
    MainPageRoutingModule,
    MushonkeyModule,
    CategoryBubblesModule,
  ],
  providers: [
    UtilsService
  ]
})
export class MainPageModule { }
