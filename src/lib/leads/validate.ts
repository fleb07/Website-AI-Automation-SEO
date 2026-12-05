/**
 * Lead form: one definition of the fields and one validator, shared by the
 * browser (inline errors) and the server (the only check that counts).
 * Pure module, no Astro or DOM imports, so it runs under `node --test`.
 */

export const SERVICES = [
  'Realizzazione sito web',
  'Restyling sito web',
  'SEO',
  'Automazioni AI',
  'Più servizi',
  'Consulenza generale',
] as const;

export type ServiceChoice = (typeof SERVICES)[number];

export interface Lead {
  nome: string;
  azienda: string;
  email: string;
  telefono: string;
  sito: string;
  servizio: ServiceChoice;
  messaggio: string;
  marketing: boolean;
}

export type FieldName = keyof Omit<Lead, 'marketing'>;
export type Errors = Partial<Record<FieldName, string>>;

export const LIMITS = {
  nome: { min: 2, max: 100 },
  azienda: { min: 2, max: 120 },
  email: { max: 254 },
  telefono: { max: 25 },
  sito: { max: 200 },
  messaggio: { min: 20, max: 3000 },
} as const;

/** Honeypot input name: a field people never see and bots tend to fill. */
export const HONEYPOT = 'fax_aziendale';
/** Hidden field the page script fills with the time the form became usable. */
export const STARTED = 'avviato';
/** A person needs more than this to fill the form. */
export const MIN_FILL_MS = 3000;

const EMAIL = /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[^\s@<>()[\]\\,;:"]{2,}$/;
const PHONE = /^\+?[0-9 ().-]{6,25}$/;
const DOMAIN = /^(https?:\/\/)?([a-z0-9-]+\.)+[a-z]{2,}(\/\S*)?$/i;
const CONTROL = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;

/** Trim, drop control characters and collapse runs of spaces (keeps newlines in the message). */
export function clean(value: unknown, multiline = false): string {
  if (typeof value !== 'string') return '';
  const s = value.replace(CONTROL, '').replace(/\r\n?/g, '\n');
  return multiline
    ? s
        .split('\n')
        .map((l) => l.replace(/[ \t]+/g, ' ').trimEnd())
        .join('\n')
        .replace(/\n{3,}/g, '\n\n')
        .trim()
    : s.replace(/\s+/g, ' ').trim();
}

type Source = Record<string, unknown> | { get(name: string): unknown };

function read(src: Source, name: string): unknown {
  if (typeof (src as { get?: unknown }).get === 'function')
    return (src as { get(n: string): unknown }).get(name);
  return (src as Record<string, unknown>)[name];
}

export interface Result {
  ok: boolean;
  lead: Lead;
  errors: Errors;
}

/** Validate raw form values (FormData or a plain object). Messages are Italian and say how to fix. */
export function validateLead(src: Source): Result {
  const lead: Lead = {
    nome: clean(read(src, 'nome')),
    azienda: clean(read(src, 'azienda')),
    email: clean(read(src, 'email')).toLowerCase(),
    telefono: clean(read(src, 'telefono')),
    sito: clean(read(src, 'sito')),
    servizio: clean(read(src, 'servizio')) as ServiceChoice,
    messaggio: clean(read(src, 'messaggio'), true),
    marketing: ['on', 'true', '1', 'si', 'sì'].includes(String(read(src, 'marketing') ?? '').toLowerCase()),
  };
  const errors: Errors = {};

  if (!lead.nome) errors.nome = 'Scrivi il tuo nome e cognome.';
  else if (lead.nome.length < LIMITS.nome.min) errors.nome = 'Il nome è troppo corto.';
  else if (lead.nome.length > LIMITS.nome.max) errors.nome = `Usa al massimo ${LIMITS.nome.max} caratteri.`;

  if (!lead.azienda) errors.azienda = 'Scrivi il nome della tua azienda o attività.';
  else if (lead.azienda.length < LIMITS.azienda.min) errors.azienda = 'Il nome dell’azienda è troppo corto.';
  else if (lead.azienda.length > LIMITS.azienda.max)
    errors.azienda = `Usa al massimo ${LIMITS.azienda.max} caratteri.`;

  if (!lead.email) errors.email = 'Scrivi un indirizzo email per ricevere la risposta.';
  else if (lead.email.length > LIMITS.email.max || !EMAIL.test(lead.email))
    errors.email = 'Controlla l’indirizzo email: deve essere nel formato nome@dominio.it.';

  if (lead.telefono && !PHONE.test(lead.telefono))
    errors.telefono = 'Controlla il numero: usa solo cifre, spazi e il prefisso con +.';

  if (lead.sito && (lead.sito.length > LIMITS.sito.max || !DOMAIN.test(lead.sito)))
    errors.sito = 'Controlla l’indirizzo del sito, ad esempio www.tuaimpresa.it.';

  if (!SERVICES.includes(lead.servizio)) errors.servizio = 'Scegli il servizio che ti interessa.';

  if (!lead.messaggio) errors.messaggio = 'Raccontaci in breve la tua attività e di che cosa hai bisogno.';
  else if (lead.messaggio.length < LIMITS.messaggio.min)
    errors.messaggio = `Aggiungi qualche dettaglio in più (almeno ${LIMITS.messaggio.min} caratteri).`;
  else if (lead.messaggio.length > LIMITS.messaggio.max)
    errors.messaggio = `Il messaggio è troppo lungo: usa al massimo ${LIMITS.messaggio.max} caratteri.`;

  return { ok: Object.keys(errors).length === 0, lead, errors };
}

/** Spam signals: a filled honeypot, or a form sent faster than a person can type. */
export function spamSignal(src: Source, now = Date.now()): 'honeypot' | 'too-fast' | null {
  if (clean(read(src, HONEYPOT))) return 'honeypot';
  const started = Number(clean(read(src, STARTED)));
  if (Number.isFinite(started) && started > 0 && now - started < MIN_FILL_MS) return 'too-fast';
  return null;
}

/** Field labels, for error summaries. */
export const LABELS: Record<FieldName, string> = {
  nome: 'Nome e cognome',
  azienda: 'Azienda',
  email: 'Email',
  telefono: 'Telefono',
  sito: 'Sito web',
  servizio: 'Servizio di interesse',
  messaggio: 'Descrizione',
};
