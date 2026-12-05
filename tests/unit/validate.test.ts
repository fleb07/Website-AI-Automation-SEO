import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  validateLead,
  spamSignal,
  clean,
  HONEYPOT,
  STARTED,
  MIN_FILL_MS,
  SERVICES,
} from '../../src/lib/leads/validate.ts';

const good = {
  nome: '  Mario   Rossi ',
  azienda: 'Rossi Srl',
  email: 'Mario@Example.COM',
  telefono: '+39 075 123 4567',
  sito: 'www.rossi.it',
  servizio: 'SEO',
  messaggio: 'Vorrei capire come farmi trovare dai clienti della mia zona.',
  marketing: 'on',
};

test('accepts a complete lead and normalises it', () => {
  const r = validateLead(good);
  assert.equal(r.ok, true);
  assert.deepEqual(r.errors, {});
  assert.equal(r.lead.nome, 'Mario Rossi');
  assert.equal(r.lead.email, 'mario@example.com');
  assert.equal(r.lead.marketing, true);
});

test('marketing consent is false unless explicitly given', () => {
  const { marketing, ...rest } = good;
  void marketing;
  assert.equal(validateLead(rest).lead.marketing, false);
});

test('works with FormData too', () => {
  const fd = new FormData();
  for (const [k, v] of Object.entries(good)) fd.set(k, v);
  assert.equal(validateLead(fd).ok, true);
});

test('reports every required field with an actionable message', () => {
  const r = validateLead({});
  assert.equal(r.ok, false);
  assert.deepEqual(Object.keys(r.errors).sort(), ['azienda', 'email', 'messaggio', 'nome', 'servizio']);
  assert.match(r.errors.email!, /email/i);
});

test('optional fields are validated only when filled', () => {
  assert.equal(validateLead({ ...good, telefono: '', sito: '' }).ok, true);
  assert.ok(validateLead({ ...good, telefono: 'chiamami' }).errors.telefono);
  assert.ok(validateLead({ ...good, sito: 'non ho un sito' }).errors.sito);
});

test('rejects malformed emails and unknown services', () => {
  for (const email of ['a@b', 'mario@', '@example.com', 'mario example@x.it', 'a<b>@x.it']) {
    assert.ok(validateLead({ ...good, email }).errors.email, email);
  }
  assert.ok(validateLead({ ...good, servizio: 'Hacking' }).errors.servizio);
  for (const s of SERVICES) assert.equal(validateLead({ ...good, servizio: s }).ok, true, s);
});

test('enforces message length bounds', () => {
  assert.ok(validateLead({ ...good, messaggio: 'troppo corto' }).errors.messaggio);
  assert.ok(validateLead({ ...good, messaggio: 'x'.repeat(3001) }).errors.messaggio);
});

test('clean strips control characters and keeps paragraphs in multiline text', () => {
  assert.equal(clean('a\u0000b\u0007c'), 'abc');
  assert.equal(clean('riga 1\r\n\r\n\r\n\r\nriga   2  ', true), 'riga 1\n\nriga 2');
  assert.equal(clean(42 as unknown), '');
});

test('spam signals: honeypot and too-fast submissions', () => {
  const now = 1_000_000;
  assert.equal(spamSignal({ ...good }, now), null);
  assert.equal(spamSignal({ ...good, [HONEYPOT]: 'http://spam' }, now), 'honeypot');
  assert.equal(spamSignal({ ...good, [STARTED]: String(now - 500) }, now), 'too-fast');
  assert.equal(spamSignal({ ...good, [STARTED]: String(now - MIN_FILL_MS - 1) }, now), null);
});
