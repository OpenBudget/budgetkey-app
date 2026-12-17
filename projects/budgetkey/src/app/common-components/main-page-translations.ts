import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { GlobalSettingsService } from './global-settings.service';
import { PlatformService } from './platform.service';

// Translations of the main page's texts (and of the income page's, which shares many of them), for ?lang=
const TRANSLATIONS: {[text: string]: string} = {};

// A text in the page's language, if there's a translation for it
export function __T(text: string): string {
  return TRANSLATIONS[text] || text;
}

export function loadMainPageTranslations(globalSettings: GlobalSettingsService, http: HttpClient, ps: PlatformService): Observable<void> {
  const lang = globalSettings.lang;
  return ps.cachedRequest(`translations.${lang}`,
    http.get(ps.BASE + `/assets/themes/main_page.translations.${lang}.json`)
  ).pipe(map((translations: any) => {
    Object.assign(TRANSLATIONS, translations);
  }));
}
