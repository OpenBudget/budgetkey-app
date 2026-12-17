// Miriam Libre, the display typeface of the social map's and the open procurement's (רכש פתוח) pages,
// loaded only by them
export function loadMiriamLibreFont(document: Document) {
  const id = 'font-miriam-libre';
  if (!document.getElementById(id)) {
    const link = document.createElement('link');
    link.id = id;
    link.rel = 'stylesheet';
    link.href = 'https://fonts.googleapis.com/css2?family=Miriam+Libre:wght@400;700&display=swap';
    document.head.appendChild(link);
  }
}
