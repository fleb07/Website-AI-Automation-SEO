/**
 * Runtime configuration for the lead endpoint, read from server-only env
 * (astro:env, access "secret"): values are resolved per request on the server
 * and never end up in the client bundle.
 */
import {
  LEAD_DRIVER,
  LEAD_WEBHOOK_URL,
  LEAD_WEBHOOK_SECRET,
  RESEND_API_KEY,
  LEAD_EMAIL_TO,
  LEAD_EMAIL_FROM,
  LEAD_SIGNING_SECRET,
  LEAD_RATE_LIMIT,
  TRUST_PROXY,
} from 'astro:env/server';
import { resolveDriver, type DeliveryConfig } from './deliver.ts';
import { createRateLimiter } from './security.ts';

export const deliveryConfig = (): DeliveryConfig => ({
  driver: resolveDriver(LEAD_DRIVER, import.meta.env.PROD),
  webhookUrl: LEAD_WEBHOOK_URL,
  webhookSecret: LEAD_WEBHOOK_SECRET,
  resendKey: RESEND_API_KEY,
  emailTo: LEAD_EMAIL_TO,
  emailFrom: LEAD_EMAIL_FROM,
});

/** undefined lets security.ts fall back to its random per-process secret. */
export const signingSecret = (): string | undefined => LEAD_SIGNING_SECRET || undefined;

export const trustProxy = (): boolean => Boolean(TRUST_PROXY);

// One limiter per server process
export const limiter = createRateLimiter(Math.max(1, Number(LEAD_RATE_LIMIT) || 5));
