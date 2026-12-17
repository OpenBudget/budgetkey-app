import { Component, Inject, OnInit } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { Router } from '@angular/router';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { GlobalSettingsService } from '../../common-components/global-settings.service';
import { SeoService } from '../../common-components/seo.service';
import { SearchBarType } from '../../common-components/components/searchbar/bk-search-bar.component';
import { loadMiriamLibreFont } from '../../common-components/fonts';

const DESCRIPTION = 'עמותה או חל"צ? חפשו ומצאו במרוכז את ההזדמנויות הממשלתיות הרלוונטיות לכם - ' +
  'קולות קוראים לתמיכות, מבחני תמיכות ומכרזים פתוחים, וקבלו עדכונים על הזדמנויות חדשות.';

// ״הקול קורה״: the social map's page for the government's calls for bids, support criteria and
// tenders, with a search box that looks only at them
@UntilDestroy()
@Component({
  selector: 'app-hakol-kore-page',
  templateUrl: './hakol-kore-page.component.html',
  styleUrls: ['./hakol-kore-page.component.less'],
  standalone: false
})
export class HakolKorePageComponent implements OnInit {

  readonly DESCRIPTION = DESCRIPTION;
  readonly JOINT_URL = 'http://www.theinstitute.org.il/index.php?dir=site&page=programs&op=view&cs=131&langpage=heb';
  readonly searchTypes = [{
    id: 'opportunities',
    name: 'הזדמנויות',
    description: 'הזדמנויות במגזר השלישי? כאן תמצאו קולות קוראים, מכרזים, מבחני תמיכה ועוד!',
    types: ['tenders', 'calls_for_bids', 'support_criteria'],
    placeholder: 'הקלידו מילות חיפוש כמו תחום פעילות, נושא או מונח רלוונטי',
  } as SearchBarType];

  constructor(private seo: SeoService, public globalSettings: GlobalSettingsService, private router: Router,
              @Inject(DOCUMENT) private document: Document) {}

  ngOnInit() {
    loadMiriamLibreFont(this.document);
    this.globalSettings.ready.pipe(untilDestroyed(this)).subscribe(() => {
      this.seo.setSeo(this.globalSettings.siteName + ' - הקול קורה', 'https://next.obudget.org/socialmap/hakol-kore');
      this.seo.setDescription(DESCRIPTION);
    });
  }

  search(url: string) {
    if (url.startsWith('/')) {
      this.router.navigateByUrl(url);
    } else {
      window.location.href = url;
    }
  }
}
