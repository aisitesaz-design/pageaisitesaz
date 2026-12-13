/**
 * Theme system (dark / light) with localStorage persistence.
 */
window.AZ = window.AZ || {};

(function () {
  var KEY = 'aisitesaz.theme';
  var root = document.documentElement;

  AZ.theme = {
    /** @returns {'dark'|'light'} the active theme. */
    get: function () { return root.getAttribute('data-theme') === 'light' ? 'light' : 'dark'; },

    /** Applies and persists a theme. */
    set: function (theme) {
      theme = theme === 'light' ? 'light' : 'dark';
      root.setAttribute('data-theme', theme);
      try { localStorage.setItem(KEY, theme); } catch (e) { /* ignore */ }
      var meta = document.querySelector('meta[name="theme-color"]');
      if (meta) meta.setAttribute('content', theme === 'light' ? '#F6F6F8' : '#050507');
      document.dispatchEvent(new CustomEvent('az:theme', { detail: { theme: theme } }));
    },

    toggle: function () { AZ.theme.set(AZ.theme.get() === 'dark' ? 'light' : 'dark'); }
  };
})();
