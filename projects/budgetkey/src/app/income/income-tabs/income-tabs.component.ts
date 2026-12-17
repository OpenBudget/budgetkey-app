import { Component, Input } from '@angular/core';
import { IncomeCategory } from '../income-page/income-page.component';

type Tab = 'topics' | 'breakdowns' | 'game';

// The page's three deeper parts, as tabs: topics to read about, more breakdowns, and the tax game
@Component({
  selector: 'app-income-tabs',
  templateUrl: './income-tabs.component.html',
  styleUrls: ['./income-tabs.component.less'],
  standalone: false
})
export class IncomeTabsComponent {
  @Input() deficitFunding: IncomeCategory | null = null;

  readonly TABS: {id: Tab, title: string}[] = [
    {id: 'topics', title: 'נושאים להעמקה'},
    {id: 'breakdowns', title: 'פילוחים נוספים'},
    {id: 'game', title: 'משחק המסים'},
  ];

  selected: Tab = 'topics';
}
