import { Component, Input } from '@angular/core';
import { MANUAL_DATA } from '../income-api.service';
import { IncomeCategory } from '../income-page/income-page.component';

interface Bracket {
  upTo: number | null;
  rate: number;
}

function formatNumber(value: number) {
  return value.toLocaleString('en-US');
}

// Builds a step chart: each bracket appears twice - once with the previous rate and once with its own
function bracketsChart(brackets: Bracket[]) {
  const x: string[] = [];
  const y: number[] = [];
  let from: number | null = null;
  for (const bracket of brackets) {
    let label;
    if (from === null) {
      label = `עד ${formatNumber(bracket.upTo as number)}`;
    } else if (bracket.upTo === null) {
      label = `${formatNumber(from)} ומעלה`;
    } else {
      label = `מ${formatNumber(from)} עד ${formatNumber(bracket.upTo)}`;
    }
    if (from !== null) {
      x.push(label);
      y.push(y[y.length - 1]);
    }
    x.push(label);
    y.push(bracket.rate);
    from = bracket.upTo;
  }
  return {x, y};
}

// Topics to read about: direct and indirect taxes, how progressive they are, and the deficit and its funding
@Component({
  selector: 'app-income-topics-tab',
  templateUrl: './topics-tab.component.html',
  styleUrls: ['./topics-tab.component.less'],
  standalone: false
})
export class TopicsTabComponent {
  @Input() deficitFunding: IncomeCategory | null = null;

  readonly brackets: {year: number, brackets: Bracket[]} = MANUAL_DATA.incomeTaxBrackets;
  // The income from which the top rate applies, and the top rate itself
  readonly topBracketStart = this.brackets.brackets[this.brackets.brackets.length - 2].upTo as number;
  readonly topRate = this.brackets.brackets[this.brackets.brackets.length - 1].rate;

  readonly bracketsData = [{
    type: 'scatter',
    mode: 'lines+markers',
    name: 'מס הכנסה',
    hovertemplate: '%{y}%<extra></extra>',
    ...bracketsChart(this.brackets.brackets),
  }];
  readonly bracketsLayout = {
    height: 500,
    showlegend: false,
    margin: {b: 140},
    xaxis: {title: {text: 'הכנסה חודשית (₪)', standoff: 20}, type: 'category', automargin: true},
    yaxis: {title: {text: 'שיעור המס (%)'}, type: 'linear', rangemode: 'tozero'},
  };

  formatNumber(value: number) {
    return formatNumber(value);
  }
}
