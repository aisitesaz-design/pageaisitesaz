/**
 * Runs synchronously in <head> (before first paint) so the saved theme,
 * language direction and first-visit gate are applied without any flash.
 */
(function () {
  var root = document.documentElement;
  var dirs = { fa: 'rtl', ar: 'rtl', en: 'ltr', hy: 'ltr', tr: 'ltr' };
  var theme = 'dark';
  var lang = null;
  try {
    theme = localStorage.getItem('aisitesaz.theme') || 'dark';
    lang = localStorage.getItem('aisitesaz.lang');
  } catch (e) { /* storage blocked: fall back to defaults */ }
  if (theme !== 'light') theme = 'dark';
  root.setAttribute('data-theme', theme);
  if (lang && dirs[lang]) {
    root.setAttribute('lang', lang);
    root.setAttribute('dir', dirs[lang]);
  } else {
    root.classList.add('az-gate-open');
  }
  var meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', theme === 'light' ? '#F6F6F8' : '#050507');
})();
