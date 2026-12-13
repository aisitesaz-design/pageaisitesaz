/**
 * Static structure of portfolio projects, skills and articles.
 * All human-readable text lives in /locales/*.json.
 */
window.AZ = window.AZ || {};

AZ.data = {
  /** Portfolio projects, in display order. */
  projects: [
    { id: 'lazat', img: 'assets/projects/lazat.webp', pos: '50% 50%' },
    { id: 'travel', img: 'assets/projects/travel.webp', pos: '50% 50%' },
    { id: 'silveraura', img: 'assets/projects/silveraura.webp', pos: '50% 45%' },
    { id: 'timelux', img: 'assets/projects/timelux.webp', pos: '50% 50%' },
    { id: 'khas', img: 'assets/projects/khas.webp', pos: '50% 50%' },
    { id: 'beauty', img: 'assets/projects/beauty.webp', pos: '50% 50%' }
  ],

  /** Skill cards. `key` maps to locales skills.<key>. */
  skills: [
    { key: 'html5', img: 'assets/skills/html5.webp' },
    { key: 'css3', img: 'assets/skills/css3.webp' },
    { key: 'javascript', img: 'assets/skills/javascript.webp' },
    { key: 'python', img: 'assets/skills/python.webp' },
    { key: 'seo', img: 'assets/skills/seo.webp' },
    { key: 'uiux', img: 'assets/skills/ui-ux.webp' },
    { key: 'wordpress', img: 'assets/skills/wordpress.webp' },
    { key: 'aitools', img: 'assets/skills/ai-tools.webp' }
  ],

  /** Articles. `id` maps to locales articles.items.<id>. */
  articles: [
    { id: 'ai-web', img: 'assets/articles/ai-web.webp' },
    { id: 'frontend', img: 'assets/articles/frontend.webp' },
    { id: 'seo', img: 'assets/articles/seo.webp' },
    { id: 'design', img: 'assets/articles/design.webp' },
    { id: 'future-ai', img: 'assets/articles/future-ai.webp' }
  ],

  /** Navigation entries. */
  nav: [
    { key: 'home', href: 'index.html', pages: ['home'] },
    { key: 'about', href: 'about.html', pages: ['about'] },
    { key: 'portfolio', href: 'portfolio.html', pages: ['portfolio', 'project'] },
    { key: 'skills', href: 'skills.html', pages: ['skills'] },
    { key: 'articles', href: 'articles.html', pages: ['articles', 'article'] },
    { key: 'contact', href: 'contact.html', pages: ['contact'] }
  ],

  /** Social platforms (order of display). */
  social: ['instagram', 'telegram', 'x', 'whatsapp', 'youtube', 'linkedin', 'email']
};
