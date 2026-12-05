import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, readFile, stat } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import {
  deliver,
  driverReady,
  resolveDriver,
  leadText,
  DeliveryError,
  type LeadRecord,
} from '../../src/lib/leads/deliver.ts';
import { webhookSignature } from '../../src/lib/leads/security.ts';

const record: LeadRecord = {
  id: 'abc12345-0000',
  receivedAt: '2026-12-05T10:00:00.000Z',
  source: 'test',
  nome: 'Mario Rossi',
  azienda: 'Rossi Srl',
  email: 'mario@example.com',
  telefono: '',
  sito: '',
  servizio: 'SEO',
  messaggio: 'Vorrei farmi trovare dai clienti della mia zona.',
  marketing: false,
  consents: { privacyNoticeShown: true, marketing: false },
};

test('driver defaults: file in development, none in production', () => {
  assert.equal(resolveDriver(undefined, false), 'file');
  assert.equal(resolveDriver('', true), 'none');
  assert.equal(resolveDriver('WEBHOOK', true), 'webhook');
  assert.equal(resolveDriver('ftp', true), 'none');
});

test('driverReady requires complete configuration', () => {
  assert.equal(driverReady({ driver: 'none' }), false);
  assert.equal(
    driverReady({ driver: 'webhook', webhookUrl: 'https://n8n.example/webhook/x' }),
    false,
    'no secret',
  );
  assert.equal(
    driverReady({ driver: 'webhook', webhookUrl: 'http://insecure.example', webhookSecret: 'k' }),
    false,
    'https only',
  );
  assert.equal(
    driverReady({ driver: 'webhook', webhookUrl: 'https://n8n.example/webhook/x', webhookSecret: 'k' }),
    true,
  );
  assert.equal(driverReady({ driver: 'resend', resendKey: 'k', emailTo: 'a@b.it' }), false);
});

test('none / unconfigured drivers throw, never pretend', async () => {
  await assert.rejects(
    deliver(record, { driver: 'none' }),
    (e: unknown) => e instanceof DeliveryError && e.reason === 'not-configured',
  );
});

test('file driver appends one JSON line with private permissions', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'orq-'));
  const filePath = join(dir, 'leads.jsonl');
  await deliver(record, { driver: 'file', filePath });
  await deliver(record, { driver: 'file', filePath });
  const lines = (await readFile(filePath, 'utf8')).trim().split('\n');
  assert.equal(lines.length, 2);
  assert.equal(JSON.parse(lines[0]!).email, 'mario@example.com');
  assert.equal((await stat(filePath)).mode & 0o777, 0o600);
});

test('webhook driver sends a signed payload and fails on non-2xx', async () => {
  let seen: { url: string; headers: Record<string, string>; body: string } | null = null;
  const fetchImpl = (async (url: string, init: RequestInit) => {
    seen = { url, headers: init.headers as Record<string, string>, body: String(init.body) };
    return new Response('ok', { status: 200 });
  }) as unknown as typeof fetch;
  const cfg = {
    driver: 'webhook' as const,
    webhookUrl: 'https://n8n.example/webhook/lead',
    webhookSecret: 'k',
    fetchImpl,
  };
  await deliver(record, cfg);
  assert.ok(seen);
  const s = seen as { url: string; headers: Record<string, string>; body: string };
  assert.equal(s.url, cfg.webhookUrl);
  assert.equal(JSON.parse(s.body).lead.id, record.id);
  assert.equal(
    s.headers['X-Orqestra-Signature'],
    webhookSignature(s.body, s.headers['X-Orqestra-Timestamp']!, 'k'),
  );

  const failing = (async () => new Response('no', { status: 500 })) as unknown as typeof fetch;
  await assert.rejects(
    deliver(record, { ...cfg, fetchImpl: failing }),
    (e: unknown) => e instanceof DeliveryError && e.reason === 'failed',
  );
});

test('resend driver sends a plain-text email with reply-to the visitor', async () => {
  let payload: Record<string, unknown> = {};
  let auth = '';
  const fetchImpl = (async (_url: string, init: RequestInit) => {
    payload = JSON.parse(String(init.body));
    auth = (init.headers as Record<string, string>).Authorization!;
    return new Response('{}', { status: 200 });
  }) as unknown as typeof fetch;
  await deliver(record, {
    driver: 'resend',
    resendKey: 're_test',
    emailTo: 'info@example.it',
    emailFrom: 'sito@example.it',
    fetchImpl,
  });
  assert.equal(auth, 'Bearer re_test');
  assert.equal(payload.reply_to, 'mario@example.com');
  assert.match(String(payload.text), /Servizio di interesse: SEO/);
});

test('lead text contains every field and the reference', () => {
  const t = leadText(record);
  for (const v of ['Mario Rossi', 'Rossi Srl', 'mario@example.com', 'non indicato', record.id])
    assert.ok(t.includes(v), v);
});
