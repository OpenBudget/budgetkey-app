import { Component, Inject, OnInit, signal } from '@angular/core';
import { DOCUMENT, Location } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { interval, timer } from 'rxjs';
import { GlobalSettingsService } from '../../common-components/global-settings.service';
import { PlatformService } from '../../common-components/platform.service';
import { SeoService } from '../../common-components/seo.service';
import { SocialmapApiService, SocialmapData } from '../socialmap-api.service';
import { ACTIVE_ORG_TOOLTIP, SocialmapTab } from '../socialmap-utils';
import { loadMiriamLibreFont } from '../../common-components/fonts';

const BACKGROUNDS = [
  {
    src: 'assets/socialmap/bg1.jpg',
    credit: ['בקורס מכונאות אופניים.', 'המכללה - בית ספר חברתי למען נשים חוזרות למעגל העבודה', 'צילום: איריס שטרן לוי'],
  },
  {
    src: 'assets/socialmap/bg2.jpg',
    credit: ['מחאת האימוץ, 2017.', 'צילום: האגודה למען הלהט"ב'],
  },
  {
    src: 'assets/socialmap/bg3.jpg',
    credit: ['מצעד האקלים 2018.', 'צילום: עמותת חיים וסביבה'],
  },
];

const DESCRIPTION = '״המפה החברתית״ הינו מיזם חדשני ליצירת בסיס נתונים ראשון מסוגו, המאפשר לציבור הרחב לקבל תמונה רחבה ' +
  'ומקיפה על הארגונים והעמותות הפועלים בישראל ועל מידת המעורבות והתמיכה הממשלתית בפעילותם';

// The social map's main page: what's going on in the third sector, in three numbers and the charts behind them,
// and a way into searching the organizations. It was a site of its own, at socialmap.org.il, which now
// redirects here.
@UntilDestroy()
@Component({
  selector: 'app-socialmap-page',
  templateUrl: './socialmap-page.component.html',
  styleUrls: ['./socialmap-page.component.less'],
  standalone: false
})
export class SocialmapPageComponent implements OnInit {

  readonly BACKGROUNDS = BACKGROUNDS;
  readonly DESCRIPTION = DESCRIPTION;
  readonly ACTIVE_ORG_TOOLTIP = ACTIVE_ORG_TOOLTIP;
  readonly TABS: SocialmapTab[] = ['flag', 'hadash', 'coins'];
  readonly MOBILE_TABS: SocialmapTab[] = ['hadash', 'coins', 'flag'];
  readonly EXAMPLES = ['ארגונים פעילים בתחום התרבות והאמנות', 'ארגונים הפעילים במחוז הדרום', '״המרכז לעיוור בישראל״'];

  data: SocialmapData | null = null;
  failed = false;
  initialQuery = '';
  active = signal<SocialmapTab>('hadash');
  // The tabs open on mobile, where any of them can be
  open = signal<SocialmapTab[]>([]);
  // The hero's background, which changes every few seconds; the other pictures load a little after the page
  background = signal(0);
  backgroundsLoaded = signal(false);

  constructor(private api: SocialmapApiService, private seo: SeoService, public globalSettings: GlobalSettingsService,
              private ps: PlatformService, private router: Router, private route: ActivatedRoute,
              private location: Location, @Inject(DOCUMENT) private document: Document) {}

  ngOnInit() {
    loadMiriamLibreFont(this.document);
    this.initialQuery = this.route.snapshot.queryParamMap.get('q') || '';
    this.globalSettings.ready.pipe(untilDestroyed(this)).subscribe(() => {
      this.seo.setSeo(this.globalSettings.siteName, 'https://next.obudget.org/socialmap');
      this.seo.setDescription(DESCRIPTION);
      this.seo.setImage('https://next.obudget.org/assets/socialmap/bg1.jpg');
    });
    // Like the comptroller's page, it's prerendered for its title and share tags, and its numbers
    // are loaded only in the browser, so they're never those of the last build.
    // The timers too run only in the browser: on the server they'd keep the page from ever being done.
    if (!this.ps.browser()) {
      return;
    }
    timer(3000).pipe(untilDestroyed(this)).subscribe(() => this.backgroundsLoaded.set(true));
    interval(7000).pipe(untilDestroyed(this)).subscribe(() => {
      this.background.update((i) => (i + 1) % BACKGROUNDS.length);
    });
    this.api.mainPage().pipe(untilDestroyed(this)).subscribe({
      next: (data) => this.data = data,
      error: (err) => {
        console.error('Failed to load the social map\'s numbers', err);
        this.failed = true;
      },
    });
  }

  // The search term goes in the URL as it's typed, so going back to the page finds it there
  updateTerm(term: string) {
    const tree = this.router.createUrlTree([], {
      relativeTo: this.route, queryParams: {q: term || null}, queryParamsHandling: 'merge'
    });
    this.location.replaceState(this.router.serializeUrl(tree));
  }

  search(url: string) {
    if (url.startsWith('/')) {
      this.router.navigateByUrl(url);
    } else {
      window.location.href = url;
    }
  }

  isOpen(tab: SocialmapTab) {
    return this.open().includes(tab);
  }

  toggle(tab: SocialmapTab) {
    this.open.update((open) => open.includes(tab) ? open.filter((t) => t !== tab) : [...open, tab]);
  }
}
