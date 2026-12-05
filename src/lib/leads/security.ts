/**
 * Server-side helpers for the lead endpoint: per-IP rate limit (in memory,
 * per server instance) and the short-lived signed token that lets /grazie
 * confirm a request really was received. Pure Node, testable with node --test.
 */
import { createHmac, randomBytes, timingSafeEqual } from 'node:crypto';

// ---------- Rate limit ----------

export interface RateLimiter {
  /** Returns true if this hit is allowed, and records it. */
  hit(key: string, now?: number): boolean;
  size(): number;
}

export function createRateLimiter(max: number, windowMs = 10 * 60 * 1000): RateLimiter {
  const hits = new Map<string, number[]>();
  let calls = 0;
  return {
    hit(key, now = Date.now()) {
      // Occasional sweep so the map cannot grow without bound
      if (++calls % 200 === 0) {
        for (const [k, list] of hits) if (!list.some((t) => now - t < windowMs)) hits.delete(k);
      }
      const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
      if (recent.length >= max) {
        hits.set(key, recent);
        return false;
      }
      recent.push(now);
      hits.set(key, recent);
      return true;
    },
    size: () => hits.size,
  };
}

// ---------- Confirmation token ----------

/** When LEAD_SIGNING_SECRET is unset, a random per-process secret is used (tokens die with the process). */
const fallbackSecret = randomBytes(32).toString('hex');
export const TOKEN_TTL_MS = 30 * 60 * 1000;

const sign = (payload: string, secret: string) =>
  createHmac('sha256', secret).update(payload).digest('base64url');

export function createToken(id: string, secret = fallbackSecret, now = Date.now()): string {
  const payload = `${id}.${now.toString(36)}`;
  return `${payload}.${sign(payload, secret)}`;
}

export function verifyToken(
  token: string | null | undefined,
  secret = fallbackSecret,
  now = Date.now(),
): boolean {
  if (!token || token.length > 200) return false;
  const parts = token.split('.');
  if (parts.length !== 3) return false;
  const [id, ts, sig] = parts as [string, string, string];
  if (!/^[a-z0-9-]{8,64}$/i.test(id)) return false;
  const issued = parseInt(ts, 36);
  if (!Number.isFinite(issued) || issued > now + 60_000 || now - issued > TOKEN_TTL_MS) return false;
  const expected = Buffer.from(sign(`${id}.${ts}`, secret));
  const given = Buffer.from(sig);
  return expected.length === given.length && timingSafeEqual(expected, given);
}

// ---------- Webhook signature (for the n8n / CRM receiver) ----------

/** HMAC-SHA256 of `${timestamp}.${body}`, sent as `X-Orqestra-Signature: sha256=<hex>`. */
export function webhookSignature(body: string, timestamp: string, secret: string): string {
  return 'sha256=' + createHmac('sha256', secret).update(`${timestamp}.${body}`).digest('hex');
}
