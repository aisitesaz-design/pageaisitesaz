/**
 * Inline SVG icon set (stroke icons, 24x24) and language flags.
 */
window.AZ = window.AZ || {};

(function () {
  function svg(inner, extra) {
    return '<svg class="icon" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"' + (extra || '') + '>' + inner + '</svg>';
  }

  var paths = {
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    moon: '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',
    globe: '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20M2 12h20"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    close: '<path d="M6 6l12 12M18 6 6 18"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    chevron: '<path d="m6 9 6 6 6-6"/>',
    check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/>',
    briefcase: '<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>',
    calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
    smile: '<circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01"/>',
    instagram: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/>',
    telegram: '<path d="M22 2 11 13M22 2l-7 20-4-9-9-4z"/>',
    x: '<path d="M18.9 2H22l-7.1 8.1L23.3 22h-6.6l-5.1-6.7L5.7 22H2.6l7.6-8.7L2.2 2h6.7l4.6 6.1L18.9 2Zm-1.2 18h1.8L7.5 3.9H5.6L17.7 20Z" fill="currentColor" stroke="none"/>',
    whatsapp: '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22z"/><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1.2-1.4-2-1-1 .6a4 4 0 0 1-1.9-1.9l.6-1-1-2z"/>',
    youtube: '<path d="M2.5 17a24 24 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.6 49.6 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24 24 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.6 49.6 0 0 1-16.2 0A2 2 0 0 1 2.5 17z"/><path d="m10 15 5-3-5-3z"/>',
    linkedin: '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z"/><circle cx="4" cy="4" r="2"/>',
    email: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
    pin: '<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/>'
  };

  AZ.icon = function (name, cls) {
    var s = svg(paths[name] || '');
    return cls ? s.replace('class="icon"', 'class="icon ' + cls + '"') : s;
  };

  /** Round language flags / symbols (inline SVG, 40x40). */
  AZ.flag = function (code) {
    var wrap = function (inner) {
      return '<svg class="flag" viewBox="0 0 40 40" width="40" height="40" aria-hidden="true" focusable="false"><defs><clipPath id="fc-' + code + '"><circle cx="20" cy="20" r="19"/></clipPath></defs><g clip-path="url(#fc-' + code + ')">' + inner + '</g><circle cx="20" cy="20" r="19" fill="none" stroke="rgba(255,255,255,.35)" stroke-width="1"/></svg>';
    };
    switch (code) {
      case 'fa':
        return wrap('<rect width="40" height="14" fill="#239F40"/><rect y="13" width="40" height="14" fill="#fff"/><rect y="26" width="40" height="14" fill="#DA0000"/><circle cx="20" cy="20" r="3.2" fill="none" stroke="#DA0000" stroke-width="1.4"/>');
      case 'ar':
        return wrap('<rect width="40" height="40" fill="#0b6b3a"/><circle cx="20" cy="20" r="15" fill="none" stroke="#E9B85D" stroke-width="1.2" opacity=".8"/><text x="20" y="27" text-anchor="middle" font-size="22" font-weight="700" fill="#fff" font-family="Vazirmatn, sans-serif">ع</text>');
      case 'en':
        return wrap('<rect width="40" height="40" fill="#1d2f6f"/><path d="M0 0 40 40M40 0 0 40" stroke="#fff" stroke-width="7"/><path d="M0 0 40 40M40 0 0 40" stroke="#C8102E" stroke-width="3"/><path d="M20 0v40M0 20h40" stroke="#fff" stroke-width="11"/><path d="M20 0v40M0 20h40" stroke="#C8102E" stroke-width="6"/>');
      case 'hy':
        return wrap('<rect width="40" height="14" fill="#D90012"/><rect y="13" width="40" height="14" fill="#0033A0"/><rect y="26" width="40" height="14" fill="#F2A800"/>');
      case 'tr':
        return wrap('<rect width="40" height="40" fill="#E30A17"/><circle cx="17" cy="20" r="8" fill="#fff"/><circle cx="19.5" cy="20" r="6.4" fill="#E30A17"/><path d="m27 20 5-1.7-3.1 4.3v-5.2l3.1 4.3z" fill="#fff"/>');
      default:
        return '';
    }
  };
})();
