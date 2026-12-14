// After a deploy, a page can ask for a file of a version that's no longer served (a tab opened before the
// deploy), or not yet served by every server (during the deploy, while old and new run side by side).
// Loading the page again gets the current version's files. It's done at most once in a while, so that a
// file that's really missing doesn't make the page reload forever.
// index.html does the same for the files the page starts with, before the app runs, with the same key.

const KEY = 'bk-version-reload';
const MIN_INTERVAL = 30 * 1000;

// A lazy-loaded part of the app that failed to load, as each browser words it
export function isChunkLoadError(error: any): boolean {
  const message = String(error?.message || error || '');
  return /dynamically imported module|Importing a module script failed/i.test(message);
}

// Whether to load the page again now; false if it was done just before, or there's nowhere to keep that
export function shouldReloadForNewVersion(): boolean {
  try {
    const last = Number(sessionStorage.getItem(KEY)) || 0;
    if (Date.now() - last < MIN_INTERVAL) {
      return false;
    }
    sessionStorage.setItem(KEY, String(Date.now()));
    return true;
  } catch {
    return false;
  }
}
