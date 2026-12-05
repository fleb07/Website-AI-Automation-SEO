/**
 * Measurement plan (docs/ANALYTICS.md). Events are emitted locally as DOM
 * events so they can be tested; they reach a provider only when the page has
 * <meta name="orqestra-analytics" content="on"> (features.analytics = true).
 */
export type TrackProps = Record<string, string | number | boolean | undefined>;

export const EVENTS = {
  cta_hero: 'Click CTA principale (hero)',
  cta_hero_secondary: 'Click CTA secondaria (hero)',
  cta_nav: 'Click CTA nella navigazione',
  cta_nav_mobile: 'Click CTA nel menu mobile',
  cta_final: 'Click CTA finale',
  cta_service: 'Click CTA in una pagina servizio',
  cta_footer: 'Click contatto nel footer',
  form_start: 'Prima interazione con il modulo',
  form_submit_success: 'Invio del modulo riuscito (lead acquisito)',
  form_submit_error: 'Invio del modulo non riuscito',
  whatsapp_click: 'Click su WhatsApp',
  phone_click: 'Click sul telefono',
  email_click: 'Click sull’email',
  booking_click: 'Click sulla prenotazione',
} as const;

declare global {
  interface Window {
    plausible?: (event: string, opts?: { props?: TrackProps }) => void;
    umami?: { track: (event: string, data?: TrackProps) => void };
  }
}

export function track(name: string, props: TrackProps = {}) {
  document.dispatchEvent(new CustomEvent('orqestra:track', { detail: { name, props } }));
  const on = document.querySelector('meta[name="orqestra-analytics"]')?.getAttribute('content') === 'on';
  if (!on) return;
  window.plausible?.(name, { props });
  window.umami?.track(name, props);
}
