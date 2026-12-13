/**
 * Language system: five locales, persistence, RTL/LTR and the first-visit gate.
 */
window.AZ = window.AZ || {};

(function () {
  var KEY = 'aisitesaz.lang';
  var LANGS = [
    { code: 'fa', native: 'فارسی', label: 'Persian', dir: 'rtl' },
    { code: 'ar', native: 'العربية', label: 'Arabic', dir: 'rtl' },
    { code: 'en', native: 'English', label: 'English', dir: 'ltr' },
    { code: 'hy', native: 'Հայերեն', label: 'Armenian', dir: 'ltr' },
    { code: 'tr', native: 'Türkçe', label: 'Turkish', dir: 'ltr' }
  ];
  var cache = {};

  function find(code) {
    for (var i = 0; i < LANGS.length; i++) if (LANGS[i].code === code) return LANGS[i];
    return null;
  }

  function stored() {
    try { var c = localStorage.getItem(KEY); return find(c) ? c : null; } catch (e) { return null; }
  }

  function save(code) {
    try { localStorage.setItem(KEY, code); } catch (e) { /* ignore */ }
  }

  /** Fetches (and caches) a locale dictionary. */
  function load(code) {
    if (cache[code]) return Promise.resolve(cache[code]);
    // Embedded dictionaries allow the site to work by double-clicking index.html (file://).
    if (window.AZ_LOCALES && window.AZ_LOCALES[code]) {
      cache[code] = window.AZ_LOCALES[code];
      return Promise.resolve(cache[code]);
    }
    return fetch('locales/' + code + '.json').then(function (r) {
      if (!r.ok) throw new Error('Locale ' + code + ' failed: ' + r.status);
      return r.json();
    }).then(function (d) { cache[code] = d; return d; });
  }

  function applyDocument(code) {
    var l = find(code);
    var root = document.documentElement;
    root.setAttribute('lang', code);
    root.setAttribute('dir', l.dir);
  }

  var lang = {
    list: LANGS,
    code: null,
    dict: null,
    find: find,
    stored: stored,
    load: load,

    /** Reads a dotted path from the current dictionary. Returns the key itself if missing. */
    t: function (path) {
      var cur = lang.dict;
      var parts = path.split('.');
      for (var i = 0; i < parts.length; i++) {
        if (cur == null) return path;
        cur = cur[parts[i]];
      }
      return cur == null ? path : cur;
    },

    /** Switches language, persists it and notifies the app. */
    set: function (code) {
      return load(code).then(function (d) {
        lang.code = code;
        lang.dict = d;
        save(code);
        applyDocument(code);
        document.dispatchEvent(new CustomEvent('az:lang', { detail: { code: code } }));
      });
    },

    /** Applies the dictionary to the document without persisting (used by the gate preview). */
    preview: function (code) {
      return load(code).then(function (d) {
        applyDocument(code);
        return d;
      });
    },

    /** Formats an ISO date in the current language. */
    date: function (iso) {
      try {
        return new Intl.DateTimeFormat(lang.dict.meta.dateLocale, { year: 'numeric', month: 'long', day: 'numeric' }).format(new Date(iso));
      } catch (e) { return iso; }
    }
  };

  /**
   * Builds the first-visit, full-screen language selection page.
   * Resolves once the visitor has chosen a language and pressed Continue.
   */
  lang.showGate = function () {
    return new Promise(function (resolve) {
      var gate = document.createElement('section');
      gate.className = 'gate';
      gate.setAttribute('role', 'dialog');
      gate.setAttribute('aria-modal', 'true');
      gate.setAttribute('aria-labelledby', 'gate-title');
      var selected = null;

      var cards = LANGS.map(function (l) {
        return '<button type="button" class="gate__card" role="radio" aria-checked="false" data-code="' + l.code + '" lang="' + l.code + '" dir="' + l.dir + '">' +
          '<span class="gate__flag">' + AZ.flag(l.code) + '</span>' +
          '<span class="gate__names"><strong>' + l.native + '</strong><small dir="ltr">' + l.label + '</small></span>' +
          '<span class="gate__tick">' + AZ.icon('check') + '</span>' +
          '</button>';
      }).join('');

      gate.innerHTML =
        '<div class="gate__bg" aria-hidden="true"></div>' +
        '<div class="gate__panel glass">' +
        '<img class="gate__logo" src="assets/icons/logo.svg" width="72" height="72" alt="AISITESAZ">' +
        '<p class="gate__brand">AISITESAZ</p>' +
        '<h1 id="gate-title" class="gate__title" lang="en" dir="ltr">Choose your language</h1>' +
        '<p class="gate__sub" id="gate-sub" lang="en" dir="ltr">Select the language you would like to browse the website in.</p>' +
        '<div class="gate__grid" role="radiogroup" aria-labelledby="gate-title">' + cards + '</div>' +
        '<button type="button" class="btn btn--primary gate__continue" disabled><span id="gate-continue" lang="en">Continue</span>' + AZ.icon('arrow', 'icon--dir') + '</button>' +
        '<p class="gate__hint" id="gate-hint" lang="en" dir="ltr">You can change the language at any time from the header.</p>' +
        '</div>';
      document.body.appendChild(gate);

      var btn = gate.querySelector('.gate__continue');
      var title = gate.querySelector('#gate-title');
      var sub = gate.querySelector('#gate-sub');
      var hint = gate.querySelector('#gate-hint');
      var cont = gate.querySelector('#gate-continue');

      function choose(code) {
        selected = code;
        gate.querySelectorAll('.gate__card').forEach(function (c) {
          var on = c.getAttribute('data-code') === code;
          c.classList.toggle('is-selected', on);
          c.setAttribute('aria-checked', on ? 'true' : 'false');
        });
        btn.disabled = false;
        var l = find(code);
        load(code).then(function (d) {
          [title, sub, hint, cont].forEach(function (el) { el.setAttribute('lang', code); });
          [title, sub, hint].forEach(function (el) { el.setAttribute('dir', l.dir); });
          title.textContent = d.gate.title;
          sub.textContent = d.gate.subtitle;
          hint.textContent = d.gate.hint;
          cont.textContent = d.gate.continue;
          gate.setAttribute('data-dir', l.dir);
        });
      }

      gate.querySelectorAll('.gate__card').forEach(function (c) {
        c.addEventListener('click', function () { choose(c.getAttribute('data-code')); });
      });

      btn.addEventListener('click', function () {
        if (!selected) return;
        lang.set(selected).then(function () {
          gate.classList.add('is-leaving');
          document.documentElement.classList.remove('az-gate-open');
          setTimeout(function () { gate.remove(); }, 450);
          resolve(selected);
        });
      });

      // Preload every locale so the gate and the site open instantly.
      LANGS.forEach(function (l) { load(l.code).catch(function () { /* handled on selection */ }); });
      var first = gate.querySelector('.gate__card');
      if (first) first.focus({ preventScroll: true });
    });
  };

  AZ.lang = lang;
})();
