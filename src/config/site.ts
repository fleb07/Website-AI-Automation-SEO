/**
 * Single source of truth for every business fact shown on the site.
 *
 * RULE: never invent values. A field left `null` (or an empty list) is hidden
 * automatically wherever it would appear. `npm run check:launch` lists which
 * missing values block the public launch (see docs/MISSING-INFO.md).
 */

export interface LegalInfo {
  /** Ragione sociale or the founder's legal name as sole trader. */
  companyName: string | null;
  legalForm: string | null;
  vatNumber: string | null;
  taxCode: string | null;
  /** Registered office, full postal address (only for the legal footer and privacy policy). */
  registeredOffice: string | null;
  rea: string | null;
  shareCapital: string | null;
  pec: string | null;
}

export interface Contacts {
  email: string | null;
  /** Shown as a tel: link. Use the international format, e.g. "+39 075 0000000". */
  phone: string | null;
  /** WhatsApp Business number in international format without spaces, e.g. "393331234567". */
  whatsapp: string | null;
  /** Optional booking link (Cal.com, Calendly, ...). Shown on /contatti only when set. */
  bookingUrl: string | null;
}

export interface SocialProfile {
  label: string;
  url: string;
}

export const site = {
  name: 'Orqestra',
  tagline: 'Many intelligences. One direction.',
  claim: 'Orchestriamo la tecnologia. Trasformiamo il tuo business.',
  description:
    'Siti web professionali, SEO e automazioni intelligenti per piccole e medie imprese italiane. Partner tecnologico con base in Umbria.',
  locale: 'it_IT',
  lang: 'it',
  themeColor: '#0B0D12',

  /** Commercial launch, used only in internal docs and copy that talks about timing. */
  launch: '2027-01',

  /** Areas served. Truthful: no physical office is declared. */
  areaServed: ['Perugia', 'Bastia Umbra', 'Umbria', 'Italia'],

  contacts: {
    email: null,
    phone: null,
    whatsapp: null,
    bookingUrl: null,
  } satisfies Contacts as Contacts,

  legal: {
    companyName: null,
    legalForm: null,
    vatNumber: null,
    taxCode: null,
    registeredOffice: null,
    rea: null,
    shareCapital: null,
    pec: null,
  } satisfies LegalInfo as LegalInfo,

  /** Only profiles that really exist and are active. */
  social: [] as SocialProfile[],

  /** Date shown on the legal pages ("Ultimo aggiornamento"). Update when the text changes. */
  legalUpdated: '2026-12-05',
} as const;

/**
 * Feature switches. Everything that depends on an external service or on a
 * commercial decision is OFF until the founder approves it.
 */
export const features = {
  /** Public price list. Prices are an internal hypothesis: keep false until approved. */
  pricing: false,
  /** Floating/inline WhatsApp contact. Also requires site.contacts.whatsapp. */
  whatsapp: true,
  /** Consultation booking link on /contatti. Also requires site.contacts.bookingUrl. */
  booking: true,
  /** Privacy-friendly analytics. Requires a provider and a legal review first (docs/ANALYTICS.md). */
  analytics: false,
  /** Resources / blog section. Pages are generated only when published entries exist. */
  resources: true,
  /**
   * FICTITIOUS demo content (testimonials, clients, figures, case studies, team) from
   * src/data/demo.ts, asked for by the founder to judge the design. Every block carries
   * data-demo. Publishing invented reviews or clients is illegal (D.Lgs. 206/2005, art. 23,
   * EU Directive 2019/2161): `npm run check:launch` blocks the launch while any block is
   * still marked fictitious. false hides every block; real, consented data goes in
   * src/data/demo.ts with `fictitious: false` on that dataset.
   */
  demoContent: true,
} as const;

/**
 * Pricing component configuration (rendered only when features.pricing is true).
 * Values are placeholders for the internal hypothesis and are NOT published.
 */
export const pricing = {
  currency: 'EUR',
  plans: [] as Array<{
    id: string;
    name: string;
    priceYear: number;
    vatIncluded: boolean;
    includes: string[];
    excludes: string[];
  }>,
  note: 'Prezzi IVA esclusa. Il preventivo definitivo dipende dalle esigenze del progetto.',
};

/** Analytics configuration (inactive while features.analytics is false). */
export const analytics = {
  provider: null as null | 'plausible' | 'umami' | 'matomo',
  domain: null as string | null,
  scriptUrl: null as string | null,
};

/** Convenience helpers used by components to decide what to render. */
export const has = {
  email: () => Boolean(site.contacts.email),
  phone: () => Boolean(site.contacts.phone),
  whatsapp: () => features.whatsapp && Boolean(site.contacts.whatsapp),
  booking: () => features.booking && Boolean(site.contacts.bookingUrl),
  legalIdentity: () => Boolean(site.legal.companyName && site.legal.vatNumber),
  social: () => site.social.length > 0,
};
