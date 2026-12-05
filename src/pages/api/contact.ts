/**
 * POST /api/contact — the lead endpoint (runs on the server).
 *
 * Order of checks: size → rate limit → spam signals → validation → driver
 * ready → delivery. The visitor sees success only after delivery succeeded.
 *
 * Two clients:
 *  - the page script (Accept: application/json) gets JSON
 *    { ok, redirect } or { ok: false, message, errors }
 *  - a browser without JavaScript gets a 303 redirect to /grazie or to
 *    /contatti/non-inviato with the reason in the query string
 *
 * Same-origin is enforced by Astro (security.checkOrigin).
 */
import type { APIRoute } from 'astro';
import { randomUUID } from 'node:crypto';
import { spamSignal, validateLead, type Errors } from '@/lib/leads/validate.ts';
import { deliver, driverReady, DeliveryError, type LeadRecord } from '@/lib/leads/deliver.ts';
import { createToken } from '@/lib/leads/security.ts';
import { deliveryConfig, limiter, signingSecret, trustProxy } from '@/lib/leads/server.ts';

export const prerender = false;

const MAX_BYTES = 20_000;

type Reason = 'invalid' | 'rate' | 'spam' | 'unavailable' | 'error' | 'size';

const MESSAGES: Record<Reason, string> = {
  invalid: 'Alcuni campi vanno corretti: li trovi evidenziati nel modulo.',
  rate: 'Hai inviato diverse richieste in poco tempo. Riprova tra qualche minuto.',
  spam: 'Non siamo riusciti a verificare l’invio. Attendi qualche secondo e riprova.',
  unavailable:
    'L’invio dal sito non è ancora attivo, quindi la richiesta non è stata inviata. Riprova più tardi.',
  error: 'Non siamo riusciti a inviare la richiesta per un problema tecnico. Riprova tra qualche minuto.',
  size: 'Il messaggio è troppo lungo. Accorcialo e riprova.',
};

const STATUS: Record<Reason, number> = {
  invalid: 422,
  rate: 429,
  spam: 400,
  unavailable: 503,
  error: 502,
  size: 413,
};

function clientKey(request: Request, clientAddress: string | undefined): string {
  if (trustProxy()) {
    const fwd = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim();
    if (fwd) return fwd;
  }
  return clientAddress || 'unknown';
}

export const POST: APIRoute = async ({ request, clientAddress, redirect }) => {
  const wantsJson = (request.headers.get('accept') ?? '').includes('application/json');

  const fail = (reason: Reason, errors?: Errors) => {
    if (wantsJson) {
      return new Response(
        JSON.stringify({ ok: false, reason, message: MESSAGES[reason], errors: errors ?? {} }),
        {
          status: STATUS[reason],
          headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' },
        },
      );
    }
    const q = new URLSearchParams({ motivo: reason });
    if (errors && Object.keys(errors).length) q.set('campi', Object.keys(errors).join(','));
    return redirect(`/contatti/non-inviato?${q}`, 303);
  };

  const length = Number(request.headers.get('content-length') ?? 0);
  if (length > MAX_BYTES) return fail('size');

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return fail('invalid');
  }

  if (!limiter.hit(clientKey(request, clientAddress))) return fail('rate');
  if (spamSignal(form)) return fail('spam');

  const { ok, lead, errors } = validateLead(form);
  if (!ok) return fail('invalid', errors);

  const cfg = deliveryConfig();
  if (!driverReady(cfg)) return fail('unavailable');

  const record: LeadRecord = {
    ...lead,
    id: randomUUID(),
    receivedAt: new Date().toISOString(),
    source: 'sito:/contatti',
    consents: { privacyNoticeShown: true, marketing: lead.marketing },
  };

  try {
    await deliver(record, cfg);
  } catch (e) {
    // No personal data in logs: only the reference and the reason
    const why = e instanceof DeliveryError ? e.reason : 'failed';
    console.error(`[lead] delivery ${why} (driver ${cfg.driver}, ref ${record.id})`);
    return fail(why === 'not-configured' ? 'unavailable' : 'error');
  }

  const token = createToken(record.id, signingSecret());
  const to = `/grazie?t=${encodeURIComponent(token)}`;
  if (wantsJson) {
    return new Response(JSON.stringify({ ok: true, redirect: to }), {
      status: 200,
      headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' },
    });
  }
  return redirect(to, 303);
};

/** Anything but POST: say what is allowed. */
export const ALL: APIRoute = () =>
  new Response('Metodo non consentito', {
    status: 405,
    headers: { Allow: 'POST', 'Cache-Control': 'no-store' },
  });
