import { Component, ElementRef, Inject, OnInit, ViewChild, signal } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { map } from 'rxjs';
import { GlobalSettingsService } from '../../common-components/global-settings.service';
import { SeoService } from '../../common-components/seo.service';
import { loadMiriamLibreFont } from '../../common-components/fonts';
import CONTENT from '../govbuy-content.json';

// The year's procurement, in numbers: one document, made by the data pipelines
interface ProcurementSummary {
  year: number;
  total_amount: number;
  // Central tenders (of the Accountant General), office tenders and the offices that published them
  num_central: number;
  num_office: number;
  num_office_publishers: number;
  // Purchases approved without a tender
  num_exemptions: number;
}

interface Card {
  title: string;
  icon: string;
  text: string;
  // What its button does: 'search', 'modal:<id>' or 'href:<path>'
  action: {text: string, target: string};
}

type Audience = 'supplier' | 'gov';

const DOC_URL = 'https://next.obudget.org/get/' + encodeURIComponent('reports/open-procure-main-page');

const DESCRIPTION = '״רכש פתוח״ מרכז את המידע על הרכש הממשלתי - מכרזים מרכזיים ומשרדיים, פטורים ממכרז והתקשרויות - ' +
  'לספקים שרוצים לעבוד עם הממשלה ולמי שרוכש עבורה';

// The open procurement's main page: the year's purchasing in a sentence, a search, and cards for those
// who sell to the government and for those who buy for it. It was an app of its own, served at the same path.
@UntilDestroy()
@Component({
  selector: 'app-govbuy-page',
  templateUrl: './govbuy-page.component.html',
  styleUrls: ['./govbuy-page.component.less'],
  standalone: false
})
export class GovbuyPageComponent implements OnInit {

  @ViewChild('hero') hero: ElementRef<HTMLElement>;

  readonly CONTENT = CONTENT as {
    cards: {[audience in Audience]: {title: string, cards: Card[]}[]},
    modals: {[id: string]: {title: string, text: string}},
    tooltips: {central: string, office: string, exemptions: string},
  };

  summary: ProcurementSummary | null = null;
  audience: Audience = 'supplier';
  modal: {title: string, text: string} | null = null;
  // The search bar takes its search types from the theme when it's created, so it waits for it
  themeReady = signal(false);

  constructor(private http: HttpClient, private seo: SeoService, public globalSettings: GlobalSettingsService,
              private router: Router, @Inject(DOCUMENT) private document: Document) {}

  ngOnInit() {
    loadMiriamLibreFont(this.document);
    this.globalSettings.ready.pipe(untilDestroyed(this)).subscribe(() => {
      this.seo.setSeo(this.globalSettings.siteName, 'https://next.obudget.org/govbuy');
      this.seo.setDescription(DESCRIPTION);
      this.themeReady.set(true);
    });
    // Loaded on the server too, as its numbers are the page's headline; the browser loads them again,
    // so a page prerendered a while ago still shows the latest
    this.http.get<{value: {details: ProcurementSummary}}>(DOC_URL).pipe(
      map((res) => res.value.details),
      untilDestroyed(this),
    ).subscribe({
      next: (summary) => this.summary = summary,
      error: (err) => console.error('Failed to load the procurement summary', err),
    });
  }

  billions(amount: number) {
    return Math.floor(amount / 1e9);
  }

  action(target: string) {
    if (target.startsWith('href:')) {
      this.router.navigateByUrl(target.slice('href:'.length));
    } else if (target.startsWith('modal:')) {
      this.modal = this.CONTENT.modals[target.slice('modal:'.length)] || null;
    } else if (target === 'search') {
      const hero = this.hero.nativeElement;
      hero.scrollIntoView({behavior: 'smooth'});
      hero.querySelector('input')?.focus({preventScroll: true});
    }
  }

  search(url: string) {
    if (url.startsWith('/')) {
      this.router.navigateByUrl(url);
    } else {
      window.location.href = url;
    }
  }
}
