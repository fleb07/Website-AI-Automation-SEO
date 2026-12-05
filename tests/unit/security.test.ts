import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createHmac } from 'node:crypto';
import {
  createRateLimiter,
  createToken,
  verifyToken,
  webhookSignature,
  TOKEN_TTL_MS,
} from '../../src/lib/leads/security.ts';

test('rate limiter allows max hits per window, per key', () => {
  const rl = createRateLimiter(2, 1000);
  assert.equal(rl.hit('a', 0), true);
  assert.equal(rl.hit('a', 10), true);
  assert.equal(rl.hit('a', 20), false);
  assert.equal(rl.hit('b', 20), true);
  assert.equal(rl.hit('a', 1011), true, 'window slides');
});

test('token round-trip, tamper and expiry', () => {
  const id = '7ac2cadb-b08e-4c28-9a9e-84bc41ee0d34';
  const t = createToken(id, 's3cret', 1_000_000);
  assert.equal(verifyToken(t, 's3cret', 1_000_000 + 1000), true);
  assert.equal(verifyToken(t, 'other', 1_000_000 + 1000), false, 'wrong secret');
  assert.equal(verifyToken(t + 'x', 's3cret', 1_000_000), false, 'tampered');
  assert.equal(verifyToken(t, 's3cret', 1_000_000 + TOKEN_TTL_MS + 1), false, 'expired');
  assert.equal(verifyToken(null), false);
  assert.equal(verifyToken('a.b'), false);
  assert.equal(verifyToken('../etc.passwd.x'), false);
});

test('token with the default per-process secret verifies in the same process', () => {
  assert.equal(verifyToken(createToken('abcdef12-3456')), true);
});

test('webhook signature is HMAC-SHA256 of timestamp.body', () => {
  const body = '{"a":1}';
  const expected = 'sha256=' + createHmac('sha256', 'k').update(`123.${body}`).digest('hex');
  assert.equal(webhookSignature(body, '123', 'k'), expected);
});
