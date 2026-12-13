// Fixes for markup generated from markdown: named checkboxes, keyboard-scrollable tables,
// and A to Z index links large enough to tap.
export function accessibleHtml(html: string) {
  return html
    .replace(/<input type="checkbox"/g, '<input type="checkbox" aria-label="Checklist item"')
    .replace(/<table>/g, '<table tabindex="0">')
    .replace(/<a href="#([A-Za-z])">/g, '<a class="az" href="#$1">');
}
