/**
 * AISITESAZ — page rendering, navigation and interactions.
 * Every visible string comes from /locales/<lang>.json.
 */
(function () {
  var D = AZ.data;
  var C = window.AISITESAZ_CONFIG || {};
  var t = function (p) { return AZ.lang.t(p); };
  var file = (location.pathname.split('/').pop() || 'index.html').replace(/\.html$/, '');
  var page = { '': 'home', index: 'home' }[file] || file;
  document.body.setAttribute('data-page', page);
  var params = new URLSearchParams(location.search);

  /** Escapes text for safe HTML insertion. */
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function arrow() { return AZ.icon('arrow', 'icon--dir'); }

  /* ---------- Header ---------- */
  function header() {
    var links = D.nav.map(function (n) {
      var cur = n.pages.indexOf(page) > -1;
      return '<a class="nav__link' + (cur ? ' is-current' : '') + '" href="' + n.href + '"' + (cur ? ' aria-current="page"' : '') + '>' + esc(t('nav.' + n.key)) + '</a>';
    }).join('');
    var langs = AZ.lang.list.map(function (l) {
      var on = l.code === AZ.lang.code;
      return '<li role="option" aria-selected="' + on + '"><button type="button" class="langsel__item' + (on ? ' is-on' : '') + '" data-lang="' + l.code + '" lang="' + l.code + '">' + AZ.flag(l.code) + '<span>' + l.native + '</span>' + (on ? AZ.icon('check') : '') + '</button></li>';
    }).join('');
    var dark = AZ.theme.get() === 'dark';
    return '<header class="header" id="header"><div class="container"><div class="header__bar glass">' +
      '<a class="brand" href="index.html" aria-label="' + esc(t('a11y.home')) + '"><img src="assets/icons/logo.svg" width="40" height="40" alt=""><span class="brand__text"><b>AISITESAZ</b><small>' + esc(t('site.tagline')) + '</small></span></a>' +
      '<nav class="nav" id="nav" aria-label="' + esc(t('a11y.mainNav')) + '">' + links +
      '<a class="btn btn--primary btn--sm nav__cta" href="contact.html">' + esc(t('nav.talk')) + '</a></nav>' +
      '<div class="header__tools">' +
      '<div class="langsel"><button type="button" class="iconbtn langsel__btn" data-action="lang-toggle" aria-haspopup="listbox" aria-expanded="false" aria-label="' + esc(t('a11y.language')) + '">' + AZ.icon('globe') + '<span class="langsel__code">' + AZ.lang.code.toUpperCase() + '</span>' + AZ.icon('chevron', 'langsel__chev') + '</button><ul class="langsel__menu" role="listbox" hidden>' + langs + '</ul></div>' +
      '<button type="button" class="iconbtn theme-btn" data-action="theme" aria-label="' + esc(t(dark ? 'a11y.toLight' : 'a11y.toDark')) + '" title="' + esc(t('a11y.theme')) + '">' + AZ.icon(dark ? 'sun' : 'moon') + '</button>' +
      '<a class="btn btn--primary btn--sm header__cta" href="contact.html">' + esc(t('nav.talk')) + '</a>' +
      '<button type="button" class="iconbtn burger" data-action="menu" aria-expanded="false" aria-controls="nav" aria-label="' + esc(t('a11y.menu')) + '">' + AZ.icon('menu') + '</button>' +
      '</div></div></div></header>';
  }

  /* ---------- Shared blocks ---------- */
  function sectionHead(key, extra) {
    return '<div class="sec-head reveal"><span class="eyebrow">' + esc(t('sections.' + key + '.eyebrow')) + '</span><h2 class="sec-title">' + esc(t('sections.' + key + '.title')) + '</h2><p class="sec-desc">' + esc(t('sections.' + key + '.desc')) + '</p>' + (extra || '') + '</div>';
  }

  function projectCard(p, i) {
    var k = 'projects.' + p.id;
    return '<article class="pcard reveal" style="--d:' + (i % 3) * 80 + 'ms"><a class="pcard__link" href="project.html?id=' + p.id + '" aria-label="' + esc(t(k + '.title') + ' — ' + t('project.view')) + '">' +
      '<div class="pcard__media"><img src="' + p.img + '" alt="' + esc(t(k + '.title') + ' — ' + t(k + '.tag')) + '" loading="lazy" width="1200" height="896" style="object-position:' + p.pos + '"><span class="pcard__tag">' + esc(t(k + '.tag')) + '</span></div>' +
      '<div class="pcard__body"><h3>' + esc(t(k + '.title')) + '</h3><p>' + esc(t(k + '.desc')) + '</p><span class="pcard__more">' + esc(t('project.view')) + arrow() + '</span></div></a></article>';
  }

  function portfolioSection(limit) {
    var list = limit ? D.projects.slice(0, limit) : D.projects;
    return '<section class="section" id="portfolio"><div class="container">' + sectionHead('portfolio') +
      '<div class="grid grid--projects">' + list.map(projectCard).join('') + '</div></div></section>';
  }

  function skillCard(s, i) {
    var lvl = (C.skillLevels || {})[s.key];
    var bar = typeof lvl === 'number' ? '<div class="skill__bar" role="img" aria-label="' + esc(t('sections.skills.level')) + ' ' + lvl + '%"><i style="--w:' + lvl + '%"></i></div>' : '';
    return '<article class="skill reveal glass" style="--d:' + (i % 4) * 70 + 'ms"><div class="skill__icon"><img src="' + s.img + '" alt="' + esc(t('skills.' + s.key + '.name')) + '" loading="lazy" width="256" height="256"></div>' +
      '<h3>' + esc(t('skills.' + s.key + '.name')) + '</h3><p>' + esc(t('skills.' + s.key + '.desc')) + '</p>' + bar + '</article>';
  }

  function skillsSection(withLink) {
    return '<section class="section" id="skills"><div class="container">' + sectionHead('skills') +
      '<div class="grid grid--skills">' + D.skills.map(skillCard).join('') + '</div>' +
      (withLink ? '<div class="center reveal"><a class="btn btn--ghost" href="skills.html">' + esc(t('sections.skills.all')) + arrow() + '</a></div>' : '') +
      '</div></section>';
  }

  function articleCard(a, i) {
    var k = 'articles.items.' + a.id;
    return '<article class="acard reveal glass" style="--d:' + (i % 4) * 70 + 'ms"><a class="acard__link" href="article.html?id=' + a.id + '" aria-label="' + esc(t(k + '.title')) + '">' +
      '<div class="acard__media"><img src="' + a.img + '" alt="' + esc(t(k + '.title')) + '" loading="lazy" width="1376" height="768"></div>' +
      '<div class="acard__body"><time datetime="' + esc((C.articleDates || {})[a.id]) + '">' + esc(AZ.lang.date((C.articleDates || {})[a.id])) + '</time><h3>' + esc(t(k + '.title')) + '</h3><p>' + esc(t(k + '.desc')) + '</p>' +
      '<span class="pcard__more">' + esc(t('articles.readMore')) + arrow() + '</span></div></a></article>';
  }

  function articlesSection(limit, withLink) {
    var list = limit ? D.articles.slice(0, limit) : D.articles;
    return '<section class="section" id="articles"><div class="container">' + sectionHead('articles') +
      '<div class="grid grid--articles">' + list.map(articleCard).join('') + '</div>' +
      (withLink ? '<div class="center reveal"><a class="btn btn--ghost" href="articles.html">' + esc(t('sections.articles.all')) + arrow() + '</a></div>' : '') +
      '</div></section>';
  }

  function pricingSection() {
    var keys = ['starter', 'professional', 'custom'];
    var cards = keys.map(function (k, i) {
      var cfg = (C.pricing || {})[k] || {};
      var feats = t('pricing.' + k + '.features').map(function (f) { return '<li>' + AZ.icon('check') + '<span>' + esc(f) + '</span></li>'; }).join('');
      return '<article class="plan reveal glass' + (cfg.featured ? ' plan--featured' : '') + '" style="--d:' + i * 80 + 'ms">' +
        (cfg.featured ? '<span class="plan__badge">' + esc(t('pricing.popular')) + '</span>' : '') +
        '<h3>' + esc(t('pricing.' + k + '.name')) + '</h3><p class="plan__desc">' + esc(t('pricing.' + k + '.desc')) + '</p>' +
        '<div class="plan__price' + (cfg.price ? '' : ' is-empty') + '" dir="auto">' + esc(cfg.price || t('pricing.priceOnRequest')) + '</div>' +
        '<ul class="plan__list">' + feats + '</ul>' +
        '<a class="btn ' + (cfg.featured ? 'btn--primary' : 'btn--ghost') + '" href="contact.html">' + esc(t('pricing.cta')) + arrow() + '</a></article>';
    }).join('');
    return '<section class="section" id="pricing"><div class="container">' + sectionHead('pricing') + '<div class="grid grid--plans">' + cards + '</div></div></section>';
  }

  function banner() {
    return '<section class="section section--tight"><div class="container"><div class="banner reveal"><div class="banner__glow" aria-hidden="true"></div>' +
      '<div class="banner__text"><h2>' + esc(t('banner.title')) + '</h2><p>' + esc(t('banner.desc')) + '</p></div>' +
      '<a class="btn btn--primary btn--lg" href="contact.html">' + esc(t('banner.cta')) + arrow() + '</a></div></div></section>';
  }

  function socialLinks(variant) {
    return '<ul class="social social--' + (variant || 'row') + '" aria-label="' + esc(t('a11y.social')) + '">' + D.social.map(function (k) {
      var url = (C.social || {})[k] || '';
      var label = t('social.' + k);
      if (k === 'email' && url && url.indexOf('mailto:') !== 0) url = 'mailto:' + url;
      var inner = AZ.icon(k) + (variant === 'cards' ? '<span>' + esc(label) + '</span>' : '');
      if (url) return '<li><a class="social__item" href="' + esc(url) + '" target="' + (k === 'email' ? '_self' : '_blank') + '" rel="noopener noreferrer" aria-label="' + esc(label) + '" title="' + esc(label) + '">' + inner + '</a></li>';
      return '<li><span class="social__item is-off" aria-disabled="true" aria-label="' + esc(label) + '" title="' + esc(label) + '">' + inner + '</span></li>';
    }).join('') + '</ul>';
  }

  function socialSection() {
    return '<section class="section section--tight" id="social"><div class="container">' + sectionHead('social') + '<div class="reveal">' + socialLinks('cards') + '</div></div></section>';
  }

  function stats() {
    var items = [['clients', 'users'], ['projects', 'briefcase'], ['years', 'calendar'], ['satisfaction', 'smile']];
    return '<section class="stats-wrap"><div class="container"><div class="stats glass reveal">' + items.map(function (it) {
      return '<div class="stat"><span class="stat__icon">' + AZ.icon(it[1]) + '</span><div><b class="stat__num" dir="auto">' + esc((C.stats || {})[it[0]] || '—') + '</b><span class="stat__label">' + esc(t('stats.' + it[0])) + '</span></div></div>';
    }).join('') + '</div></div></section>';
  }

  /* ---------- Footer ---------- */
  function footer() {
    var quick = D.nav.map(function (n) { return '<li><a href="' + n.href + '">' + esc(t('nav.' + n.key)) + '</a></li>'; }).join('');
    var services = t('footer.serviceItems').map(function (s) { return '<li><a href="contact.html">' + esc(s) + '</a></li>'; }).join('');
    var email = (C.social || {}).email || C.contactEmail;
    return '<footer class="footer"><div class="footer__map" aria-hidden="true"></div><div class="container"><div class="footer__grid">' +
      '<div class="footer__col footer__col--brand"><a class="brand" href="index.html"><img src="assets/icons/logo.svg" width="48" height="48" alt=""><span class="brand__text"><b>AISITESAZ</b><small>' + esc(t('site.slogan')) + '</small></span></a><p>' + esc(t('footer.about')) + '</p>' + socialLinks('row') + '</div>' +
      '<div class="footer__col"><h3>' + esc(t('footer.quick')) + '</h3><ul class="footer__list">' + quick + '</ul></div>' +
      '<div class="footer__col"><h3>' + esc(t('footer.services')) + '</h3><ul class="footer__list">' + services + '</ul></div>' +
      '<div class="footer__col"><h3>' + esc(t('footer.contact')) + '</h3><p>' + esc(t('footer.contactText')) + '</p>' +
      (email ? '<p><a class="footer__mail" href="mailto:' + esc(email.replace(/^mailto:/, '')) + '" dir="ltr">' + esc(email.replace(/^mailto:/, '')) + '</a></p>' : '') +
      '<a class="btn btn--ghost btn--sm" href="contact.html">' + esc(t('banner.cta')) + arrow() + '</a></div>' +
      '</div><div class="footer__bar"><span>© ' + new Date().getFullYear() + ' AISITESAZ. ' + esc(t('footer.rights')) + '</span><button type="button" class="linkbtn" data-action="change-lang">' + AZ.icon('globe') + esc(t('footer.changeLang')) + '</button></div></div></footer>';
  }

  /* ---------- Pages ---------- */
  function hero() {
    return '<section class="hero"><div class="hero__scene"><img src="assets/images/hero-scene.webp" alt="' + esc(t('hero.alt')) + '" width="1376" height="768" fetchpriority="high"></div><div class="hero__cube" aria-hidden="true"><img src="assets/images/hero-cube.webp" alt="" width="1024" height="1024"></div><div class="hero__shade" aria-hidden="true"></div>' +
      '<div class="container hero__inner"><div class="hero__text">' +
      '<p class="eyebrow eyebrow--line">' + esc(t('hero.eyebrow')) + '</p>' +
      '<h1 class="hero__title"><span class="hero__hi">' + esc(t('hero.hi')) + '</span> <span class="grad">' + esc(t('hero.name')) + '</span></h1>' +
      '<p class="hero__role">' + esc(t('hero.title')) + '</p>' +
      '<p class="hero__desc">' + esc(t('hero.desc')) + '</p>' +
      '<div class="hero__cta"><a class="btn btn--primary btn--lg" href="portfolio.html">' + esc(t('hero.cta1')) + arrow() + '</a><a class="btn btn--ghost btn--lg" href="about.html">' + esc(t('hero.cta2')) + '</a></div>' +
      '</div></div></section>';
  }

  function home() {
    return hero() + stats() + portfolioSection(0).replace('<section class="section" id="portfolio">', '<section class="section" id="portfolio">').replace('</div></section>', '<div class="center reveal"><a class="btn btn--ghost" href="portfolio.html">' + esc(t('sections.portfolio.all')) + arrow() + '</a></div></div></section>') +
      skillsSection(true) + articlesSection(4, true) + pricingSection() + banner() + socialSection();
  }

  function pageHero(eyebrow, title, desc) {
    return '<section class="phero"><div class="container"><span class="eyebrow">' + esc(eyebrow) + '</span><h1>' + esc(title) + '</h1>' + (desc ? '<p>' + esc(desc) + '</p>' : '') + '</div></section>';
  }

  function about() {
    var pillars = t('about.pillars').map(function (p, i) {
      return '<div class="pillar glass reveal" style="--d:' + i * 80 + 'ms"><span class="pillar__n">0' + (i + 1) + '</span><h3>' + esc(p.title) + '</h3><p>' + esc(p.desc) + '</p></div>';
    }).join('');
    return pageHero(t('about.eyebrow'), t('about.title'), '') +
      '<section class="section section--tight"><div class="container about"><div class="about__media reveal"><img src="assets/images/hero.webp" alt="' + esc(t('about.imageAlt')) + '" loading="lazy" width="1376" height="768"></div>' +
      '<div class="about__text reveal"><p class="lead">' + esc(t('about.p1')) + '</p><p>' + esc(t('about.p2')) + '</p><div class="hero__cta"><a class="btn btn--primary" href="portfolio.html">' + esc(t('hero.cta1')) + arrow() + '</a><a class="btn btn--ghost" href="contact.html">' + esc(t('nav.talk')) + '</a></div></div></div></section>' +
      '<section class="section section--tight"><div class="container"><h2 class="sec-title sec-title--sm reveal">' + esc(t('about.pillarsTitle')) + '</h2><div class="grid grid--pillars">' + pillars + '</div></div></section>' +
      stats().replace('stats-wrap', 'stats-wrap stats-wrap--flat') + banner();
  }

  function portfolioPage() {
    return pageHero(t('sections.portfolio.eyebrow'), t('sections.portfolio.title'), t('sections.portfolio.desc')) +
      '<section class="section section--tight"><div class="container"><div class="grid grid--projects">' + D.projects.map(projectCard).join('') + '</div></div></section>' + banner();
  }

  function skillsPage() {
    return pageHero(t('sections.skills.eyebrow'), t('sections.skills.title'), t('sections.skills.desc')) +
      '<section class="section section--tight"><div class="container"><div class="grid grid--skills">' + D.skills.map(skillCard).join('') + '</div></div></section>' + banner();
  }

  function articlesPage() {
    return pageHero(t('sections.articles.eyebrow'), t('sections.articles.title'), t('sections.articles.desc')) +
      '<section class="section section--tight"><div class="container"><div class="grid grid--articles">' + D.articles.map(articleCard).join('') + '</div></div></section>' + banner();
  }

  function notFound() {
    return pageHero('404', t('notFound.title'), t('notFound.desc')) + '<section class="section section--tight"><div class="container center"><a class="btn btn--primary" href="index.html">' + esc(t('notFound.cta')) + arrow() + '</a></div></section>';
  }

  function projectPage() {
    var id = params.get('id');
    var idx = D.projects.findIndex(function (p) { return p.id === id; });
    if (idx < 0) return notFound();
    var p = D.projects[idx], k = 'projects.' + id;
    var items = t('project.deliveredItems').map(function (x) { return '<li>' + AZ.icon('check') + '<span>' + esc(x) + '</span></li>'; }).join('');
    var others = D.projects.filter(function (x) { return x.id !== id; }).slice(0, 3);
    document.title = t(k + '.title') + ' — AISITESAZ';
    return '<section class="phero phero--left"><div class="container"><a class="backlink" href="portfolio.html">' + AZ.icon('arrow', 'icon--back') + esc(t('project.back')) + '</a><span class="eyebrow">' + esc(t(k + '.tag')) + '</span><h1>' + esc(t(k + '.title')) + '</h1></div></section>' +
      '<section class="section section--tight"><div class="container detail"><div class="detail__media reveal"><img src="' + p.img + '" alt="' + esc(t(k + '.title') + ' — ' + t(k + '.tag')) + '" width="1200" height="896" style="object-position:' + p.pos + '"></div>' +
      '<div class="detail__body reveal"><dl class="detail__meta"><div><dt>' + esc(t('project.category')) + '</dt><dd>' + esc(t(k + '.tag')) + '</dd></div></dl>' +
      '<h2>' + esc(t('project.overview')) + '</h2><p class="lead">' + esc(t(k + '.long')) + '</p><h2>' + esc(t('project.delivered')) + '</h2><ul class="ticks">' + items + '</ul>' +
      '<p class="note">' + esc(t('project.note')) + '</p><a class="btn btn--primary" href="contact.html">' + esc(t('project.cta')) + arrow() + '</a></div></div></section>' +
      '<section class="section section--tight"><div class="container"><h2 class="sec-title sec-title--sm reveal">' + esc(t('project.more')) + '</h2><div class="grid grid--projects">' + others.map(projectCard).join('') + '</div></div></section>';
  }

  function articlePage() {
    var id = params.get('id');
    var a = D.articles.filter(function (x) { return x.id === id; })[0];
    if (!a) return notFound();
    var k = 'articles.items.' + id;
    var body = t(k + '.body').map(function (x) { return '<p>' + esc(x) + '</p>'; }).join('');
    var others = D.articles.filter(function (x) { return x.id !== id; }).slice(0, 3);
    document.title = t(k + '.title') + ' — AISITESAZ';
    return '<section class="phero phero--left"><div class="container"><a class="backlink" href="articles.html">' + AZ.icon('arrow', 'icon--back') + esc(t('articles.back')) + '</a><h1>' + esc(t(k + '.title')) + '</h1><p><time datetime="' + esc((C.articleDates || {})[id]) + '">' + esc(t('articles.published')) + ': ' + esc(AZ.lang.date((C.articleDates || {})[id])) + '</time></p></div></section>' +
      '<section class="section section--tight"><div class="container container--narrow"><figure class="article__fig reveal"><img src="' + a.img + '" alt="' + esc(t(k + '.title')) + '" width="1376" height="768"></figure><div class="prose reveal"><p class="lead">' + esc(t(k + '.desc')) + '</p>' + body + '</div></div></section>' +
      '<section class="section section--tight"><div class="container"><h2 class="sec-title sec-title--sm reveal">' + esc(t('articles.more')) + '</h2><div class="grid grid--articles grid--three">' + others.map(articleCard).join('') + '</div></div></section>';
  }

  function contactPage() {
    var field = function (id, label, type, extra) {
      return '<div class="field"><label for="f-' + id + '">' + esc(label) + '</label>' +
        (type === 'textarea' ? '<textarea id="f-' + id + '" name="' + id + '" rows="6" ' + (extra || '') + '></textarea>' : '<input id="f-' + id + '" name="' + id + '" type="' + type + '" ' + (extra || '') + '>') +
        '<p class="field__err" id="e-' + id + '" role="alert"></p></div>';
    };
    return pageHero(t('contactPage.eyebrow'), t('contactPage.title'), t('contactPage.desc')) +
      '<section class="section section--tight"><div class="container contact"><form class="form glass reveal" id="contact-form" novalidate>' +
      field('name', t('contactPage.name'), 'text', 'autocomplete="name" required') +
      field('email', t('contactPage.email'), 'email', 'autocomplete="email" dir="ltr" required') +
      field('subject', t('contactPage.subject'), 'text', 'required') +
      field('message', t('contactPage.message'), 'textarea', 'required') +
      '<button class="btn btn--primary btn--lg" type="submit">' + esc(t('contactPage.send')) + arrow() + '</button><p class="form__status" id="form-status" role="status" aria-live="polite"></p></form>' +
      '<aside class="contact__side glass reveal"><h2>' + esc(t('contactPage.infoTitle')) + '</h2><p>' + esc(t('contactPage.infoText')) + '</p>' + socialLinks('cards') + '</aside></div></section>';
  }

  var pages = { home: home, about: about, portfolio: portfolioPage, skills: skillsPage, articles: articlesPage, contact: contactPage, project: projectPage, article: articlePage };

  /* ---------- Render ---------- */
  var hostH = document.getElementById('app-header');
  var hostM = document.getElementById('main');
  var hostF = document.getElementById('app-footer');

  function setMeta() {
    var key = page === 'project' || page === 'article' ? page : page;
    var title = t('page.' + key + '.title');
    var desc = t('page.' + key + '.desc');
    document.title = title;
    var md = document.querySelector('meta[name="description"]');
    if (md) md.setAttribute('content', desc);
    var pairs = { 'og:title': title, 'og:description': desc, 'twitter:title': title, 'twitter:description': desc };
    Object.keys(pairs).forEach(function (k) {
      var el = document.querySelector('meta[property="' + k + '"],meta[name="' + k + '"]');
      if (el) el.setAttribute('content', pairs[k]);
    });
    var skip = document.querySelector('.skip');
    if (skip) skip.textContent = t('a11y.skip');
  }

  var observer;
  function reveal() {
    var els = document.querySelectorAll('.reveal');
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !('IntersectionObserver' in window)) { els.forEach(function (e) { e.classList.add('is-in'); }); return; }
    if (observer) observer.disconnect();
    observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('is-in'); observer.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    els.forEach(function (e) { observer.observe(e); });
  }

  function bindForm() {
    var form = document.getElementById('contact-form');
    if (!form) return;
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var v = function (n) { return form.elements[n].value.trim(); };
      var errs = {};
      ['name', 'email', 'subject', 'message'].forEach(function (n) { if (!v(n)) errs[n] = t('contactPage.errors.required'); });
      if (!errs.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v('email'))) errs.email = t('contactPage.errors.email');
      if (!errs.message && v('message').length < 10) errs.message = t('contactPage.errors.short');
      ['name', 'email', 'subject', 'message'].forEach(function (n) {
        var box = document.getElementById('e-' + n);
        box.textContent = errs[n] || '';
        form.elements[n].setAttribute('aria-invalid', errs[n] ? 'true' : 'false');
        if (errs[n]) form.elements[n].setAttribute('aria-describedby', 'e-' + n); else form.elements[n].removeAttribute('aria-describedby');
      });
      var status = document.getElementById('form-status');
      var first = Object.keys(errs)[0];
      if (first) { status.className = 'form__status is-bad'; status.textContent = t('contactPage.invalid'); form.elements[first].focus(); return; }
      if (!C.contactEmail) { status.className = 'form__status is-bad'; status.textContent = t('contactPage.notConfigured'); return; }
      var body = v('message') + '\n\n— ' + v('name') + ' <' + v('email') + '>';
      location.href = 'mailto:' + encodeURIComponent(C.contactEmail) + '?subject=' + encodeURIComponent(v('subject')) + '&body=' + encodeURIComponent(body);
      status.className = 'form__status is-ok'; status.textContent = t('contactPage.success');
    });
  }

  function renderAll() {
    hostH.innerHTML = header();
    hostM.innerHTML = (pages[page] || home)();
    hostF.innerHTML = footer();
    setMeta();
    reveal();
    bindForm();
    onScroll();
  }

  function renderHeader() { hostH.innerHTML = header(); onScroll(); }

  /* ---------- Interactions ---------- */
  function closeMenus() {
    var m = document.querySelector('.langsel__menu');
    var b = document.querySelector('.langsel__btn');
    if (m) m.hidden = true;
    if (b) b.setAttribute('aria-expanded', 'false');
  }

  function toggleBurger(force) {
    var h = document.getElementById('header');
    var b = document.querySelector('.burger');
    if (!h || !b) return;
    var open = typeof force === 'boolean' ? force : !h.classList.contains('is-open');
    h.classList.toggle('is-open', open);
    document.documentElement.classList.toggle('az-menu-open', open);
    b.setAttribute('aria-expanded', open ? 'true' : 'false');
    b.setAttribute('aria-label', t(open ? 'a11y.closeMenu' : 'a11y.menu'));
    b.innerHTML = AZ.icon(open ? 'close' : 'menu');
  }

  function onScroll() {
    var h = document.getElementById('header');
    if (h) h.classList.toggle('is-stuck', window.scrollY > 12);
  }

  document.addEventListener('click', function (e) {
    var el = e.target.closest('[data-action],[data-lang]');
    if (!el) {
      closeMenus();
      return;
    }
    var act = el.getAttribute('data-action');
    if (el.hasAttribute('data-lang')) {
      var code = el.getAttribute('data-lang');
      closeMenus();
      toggleBurger(false);
      if (code !== AZ.lang.code) AZ.lang.set(code);
      return;
    }
    if (act === 'lang-toggle') {
      var menu = document.querySelector('.langsel__menu');
      var open = menu.hidden;
      menu.hidden = !open;
      el.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (open) { var on = menu.querySelector('.is-on') || menu.querySelector('button'); if (on) on.focus(); }
    } else if (act === 'theme') {
      AZ.theme.toggle();
    } else if (act === 'menu') {
      toggleBurger();
    } else if (act === 'change-lang') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      setTimeout(function () { var b = document.querySelector('.langsel__btn'); if (b) b.click(); }, 350);
    }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      var b = document.querySelector('.langsel__btn');
      var wasOpen = b && b.getAttribute('aria-expanded') === 'true';
      closeMenus();
      toggleBurger(false);
      if (wasOpen && b) b.focus();
    }
  });

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', function () { if (window.innerWidth > 1024) toggleBurger(false); });
  document.addEventListener('click', function (e) {
    if (e.target.closest('.nav__link, .nav__cta')) toggleBurger(false);
  });

  document.addEventListener('az:lang', renderAll);
  document.addEventListener('az:theme', renderHeader);

  /* ---------- Start ---------- */
  function start(code) {
    return AZ.lang.set(code);
  }

  var saved = AZ.lang.stored();
  if (saved) {
    start(saved).catch(function () {
      document.documentElement.classList.remove('az-gate-open');
      hostM.innerHTML = '<p style="padding:6rem 1rem;text-align:center">Unable to load translations.</p>';
    });
  } else {
    // First visit: show the language gate, then the site opens in the chosen language.
    AZ.lang.showGate();
  }
})();
