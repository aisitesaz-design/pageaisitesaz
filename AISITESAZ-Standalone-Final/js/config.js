/**
 * AISITESAZ — editable site configuration.
 * Fill in real values here; empty values are rendered as neutral placeholders.
 * No statistics, prices, links or proficiency levels are invented.
 */
window.AISITESAZ_CONFIG = {
  /** Email address that receives contact-form messages (opens the visitor's mail app). Leave empty until known. */
  contactEmail: '',

  /** Statistics shown in the floating panel. Numbers animate; any other text is shown as-is. */
  stats: {
    clients: '—',
    projects: '—',
    years: '—',
    satisfaction: '—'
  },

  /** Social links. Use full URLs (https://…). For email use an address or a `mailto:` link. */
  social: {
    instagram: '',
    telegram: '',
    x: '',
    whatsapp: '',
    youtube: '',
    linkedin: '',
    email: ''
  },

  /** Package prices (free text, e.g. "$499"). Empty = "Price on request". */
  pricing: {
    starter: { price: '', featured: false },
    professional: { price: '', featured: true },
    custom: { price: '', featured: false }
  },

  /** Optional proficiency 0–100 per skill. null hides the indicator. */
  skillLevels: {
    html5: null,
    css3: null,
    javascript: null,
    python: null,
    seo: null,
    uiux: null,
    wordpress: null,
    aitools: null
  },

  /** Publication dates (ISO) of the sample articles. */
  articleDates: {
    'ai-web': '2025-03-12',
    'frontend': '2025-02-20',
    'seo': '2025-01-28',
    'design': '2025-01-10',
    'future-ai': '2024-12-18'
  }
};
