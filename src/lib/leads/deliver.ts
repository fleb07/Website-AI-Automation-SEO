/**
 * Lead delivery drivers. Exactly one runs per request, chosen by LEAD_DRIVER:
 *   file     dev only: appends to .data/leads.jsonl (personal data, keep local)
 *   webhook  signed JSON POST to LEAD_WEBHOOK_URL (n8n, Make, a CRM endpoint)
 *   resend   email through the Resend API
 *   none     no delivery: the endpoint answers 503, the visitor is told honestly
 * A driver either delivers or throws: the endpoint never reports a success
 * that did not happen.
 */
import { appendFile, mkdir } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import type { Lead } from './validate.ts';
import { webhookSignature } from './security.ts';

export type Driver = 'file' | 'webhook' | 'resend' | 'none';

export interface DeliveryConfig {
  driver: Driver;
  webhookUrl?: string;
  webhookSecret?: string;
  resendKey?: string;
  emailTo?: string;
  emailFrom?: string;
  filePath?: string;
  fetchImpl?: typeof fetch;
}

export interface LeadRecord extends Lead {
  id: string;
  receivedAt: string;
  source: string;
  consents: { privacyNoticeShown: true; marketing: boolean };
}

export class DeliveryError extends Error {
  readonly reason: 'not-configured' | 'failed';
  constructor(message: string, reason: 'not-configured' | 'failed') {
    super(message);
    this.reason = reason;
  }
}

/** Which driver applies, given the configured value and the mode. */
export function resolveDriver(value: string | undefined, isProd: boolean): Driver {
  const v = (value ?? '').trim().toLowerCase();
  if (v === 'file' || v === 'webhook' || v === 'resend' || v === 'none') return v;
  return isProd ? 'none' : 'file';
}

/** Is the chosen driver usable with the values provided? (Checked before accepting any lead.) */
export function driverReady(cfg: DeliveryConfig): boolean {
  switch (cfg.driver) {
    case 'file':
      return true;
    case 'webhook':
      return Boolean(cfg.webhookUrl && /^https:\/\//.test(cfg.webhookUrl) && cfg.webhookSecret);
    case 'resend':
      return Boolean(cfg.resendKey && cfg.emailTo && cfg.emailFrom);
    default:
      return false;
  }
}

const TIMEOUT_MS = 8000;

async function post(cfg: DeliveryConfig, url: string, init: RequestInit) {
  const f = cfg.fetchImpl ?? fetch;
  const res = await f(url, { ...init, method: 'POST', signal: AbortSignal.timeout(TIMEOUT_MS) });
  if (!res.ok) throw new DeliveryError(`HTTP ${res.status}`, 'failed');
}

export function leadText(r: LeadRecord): string {
  return [
    `Nuova richiesta dal sito (${r.receivedAt})`,
    '',
    `Nome e cognome: ${r.nome}`,
    `Azienda: ${r.azienda}`,
    `Email: ${r.email}`,
    `Telefono: ${r.telefono || 'non indicato'}`,
    `Sito web: ${r.sito || 'non indicato'}`,
    `Servizio di interesse: ${r.servizio}`,
    `Consenso comunicazioni commerciali: ${r.marketing ? 'sì' : 'no'}`,
    '',
    'Descrizione:',
    r.messaggio,
    '',
    `Riferimento: ${r.id}`,
  ].join('\n');
}

export async function deliver(record: LeadRecord, cfg: DeliveryConfig): Promise<void> {
  if (!driverReady(cfg)) throw new DeliveryError(`Driver "${cfg.driver}" not configured`, 'not-configured');

  if (cfg.driver === 'file') {
    const path = resolve(cfg.filePath ?? '.data/leads.jsonl');
    await mkdir(dirname(path), { recursive: true });
    await appendFile(path, JSON.stringify(record) + '\n', { encoding: 'utf8', mode: 0o600 });
    return;
  }

  if (cfg.driver === 'webhook') {
    const body = JSON.stringify({ type: 'lead.created', version: 1, lead: record });
    const ts = String(Math.floor(Date.now() / 1000));
    await post(cfg, cfg.webhookUrl!, {
      headers: {
        'Content-Type': 'application/json',
        'X-Orqestra-Timestamp': ts,
        'X-Orqestra-Signature': webhookSignature(body, ts, cfg.webhookSecret!),
        'X-Orqestra-Lead-Id': record.id,
      },
      body,
    });
    return;
  }

  if (cfg.driver === 'resend') {
    await post(cfg, 'https://api.resend.com/emails', {
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${cfg.resendKey}` },
      body: JSON.stringify({
        from: cfg.emailFrom,
        to: [cfg.emailTo],
        reply_to: record.email,
        subject: `Nuova richiesta: ${record.servizio} da ${record.azienda}`.slice(0, 180),
        text: leadText(record),
      }),
    });
    return;
  }

  throw new DeliveryError('No delivery driver', 'not-configured');
}
