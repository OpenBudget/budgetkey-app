import { Component, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { NavigationError, Router } from '@angular/router';
import { filter } from 'rxjs';
import { isChunkLoadError, shouldReloadForNewVersion } from './version-reload';

@Component({
    selector: 'app-root',
    templateUrl: './app.component.html',
    styleUrls: ['./app.component.less'],
    standalone: false
})
export class AppComponent {

  constructor(router: Router, @Inject(PLATFORM_ID) platformId: object) {
    if (!isPlatformBrowser(platformId)) {
      return;
    }
    // A page whose code is of a version that's no longer served: load the page navigated to anew,
    // with the current version's code, rather than stay on a page that won't change
    router.events.pipe(
      filter((e): e is NavigationError => e instanceof NavigationError),
    ).subscribe((e) => {
      if (isChunkLoadError(e.error) && shouldReloadForNewVersion()) {
        window.location.assign(e.url);
      }
    });
  }
}
