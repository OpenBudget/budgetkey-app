import { HttpClient } from '@angular/common/http';
import { Injectable, PendingTasks } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { untilDestroyed } from '@ngneat/until-destroy';
import { Observable, ReplaySubject, distinctUntilChanged, from, map, switchMap } from 'rxjs';
import { PlatformService } from './platform.service';
import { DEFAULT_THEME } from './theme.budgetkey.he';

// Themes the server reads from the build rather than over HTTP (see fetchTheme)
const BUILT_IN_THEMES: {[key: string]: () => Promise<any>} = {
  'budgetkey.he': () => import('../../assets/themes/theme.budgetkey.he.json'),
  'socialmap.he': () => import('../../assets/themes/theme.socialmap.he.json'),
  'govbuy.he': () => import('../../assets/themes/theme.govbuy.he.json'),
};

@Injectable()
export class GlobalSettingsService {

  ready = new ReplaySubject<void>(1);
  
  constructor(private ps: PlatformService, private http: HttpClient, private pendingTasks: PendingTasks) { }

  lang = 'he';
  themeId = 'budgetkey';
  siteName = 'מפתח התקציב';
  theme: any = DEFAULT_THEME;

  init(component: any, route: ActivatedRoute) {
    // A page can have a theme of its own (in its route's data), for when it's opened without one in the URL
    const routeTheme = route.snapshot?.data?.['theme'];
    route.queryParams.pipe(
      untilDestroyed(component),
      map((params: any) => {
          const themeId = params.theme || routeTheme || 'budgetkey';
          const lang = params.lang || 'he';
          return {themeId, lang};
      }),
      distinctUntilChanged((a, b) => {
          return a.themeId === b.themeId && a.lang === b.lang;
      }),
      switchMap(({themeId, lang}) => {
          return this.ps.cachedRequest(`theme.${themeId}.${lang}`, this.fetchTheme(themeId, lang)).pipe(
              map((theme: any) => {
                  return {theme, themeId, lang};
              })
          );
      })
    ).subscribe(({theme, themeId, lang}) => {
      const theme_ = Object.assign({}, 
          theme.BUDGETKEY_APP_GENERIC_ITEM_THEME || {},
          theme.BUDGETKEY_NG2_COMPONENTS_THEME || {}
      );
      this.theme = theme_;
      this.lang = lang;
      this.themeId = themeId;
      this.siteName = theme_.siteName;      
      this.ready.next();
      this.ready.complete();
    });
  }

  // On the server the default theme (and the theme of pages that have one of their own, like
  // /socialmap and /govbuy) comes from the build, not over HTTP: when the pages are
  // prerendered at build time there's no server to fetch it from, and a page without its theme
  // renders empty, with the site's generic title and share tags. The browser never loads this chunk.
  // Unlike an HTTP request, the import isn't something the server waits for on its own, so it's
  // registered as a pending task; otherwise the page would be sent before the theme arrives.
  private fetchTheme(themeId: string, lang: string): Observable<any> {
    const builtIn = BUILT_IN_THEMES[`${themeId}.${lang}`];
    if (this.ps.server() && builtIn) {
      return from(this.pendingTasks.run(() => builtIn().then((m) => m.default)));
    }
    return this.http.get(this.ps.BASE + `/assets/themes/theme.${themeId}.${lang}.json`);
  }
}
