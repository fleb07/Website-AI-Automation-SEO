/** Navigation and calls to action, shared by header, footer and pages. */

export const cta = {
  primary: { label: 'Richiedi una consulenza gratuita', href: '/contatti' },
  nav: { label: 'Parliamo del tuo progetto', href: '/contatti' },
  secondary: { label: 'Scopri le nostre soluzioni', href: '/servizi' },
  microcopy: 'Un primo confronto per capire le esigenze della tua impresa, senza impegno.',
} as const;

export interface NavItem {
  label: string;
  href: string;
  description?: string;
  children?: NavItem[];
}

export const mainNav: NavItem[] = [
  {
    label: 'Servizi',
    href: '/servizi',
    children: [
      {
        label: 'Siti web',
        href: '/servizi/siti-web',
        description: 'Siti professionali che fanno capire subito cosa fai e portano richieste.',
      },
      {
        label: 'SEO e visibilità',
        href: '/servizi/seo',
        description: 'Farti trovare da chi cerca i tuoi servizi, anche nella tua zona.',
      },
      {
        label: 'Automazioni e AI',
        href: '/servizi/automazioni-ai',
        description: 'Meno attività ripetitive, richieste più ordinate, più tempo per te.',
      },
    ],
  },
  { label: 'Metodo', href: '/#metodo' },
  { label: 'Progetti', href: '/progetti' },
  { label: 'Chi siamo', href: '/chi-siamo' },
];

export const footerNav = {
  sito: [
    { label: 'Home', href: '/' },
    { label: 'Servizi', href: '/servizi' },
    { label: 'Metodo', href: '/#metodo' },
    { label: 'Progetti', href: '/progetti' },
    { label: 'Chi siamo', href: '/chi-siamo' },
    { label: 'Contatti', href: '/contatti' },
  ],
  servizi: [
    { label: 'Siti web', href: '/servizi/siti-web' },
    { label: 'SEO e visibilità', href: '/servizi/seo' },
    { label: 'Automazioni e AI', href: '/servizi/automazioni-ai' },
  ],
  legale: [
    { label: 'Privacy policy', href: '/privacy-policy' },
    { label: 'Cookie policy', href: '/cookie-policy' },
  ],
} satisfies Record<string, NavItem[]>;
