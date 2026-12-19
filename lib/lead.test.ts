import { test } from 'node:test';
import assert from 'node:assert/strict';
import { validateLead, submitLead, emptyLead } from './lead.ts';

const good = { ...emptyLead, name: 'Asha', phone: '+91 98765 43210', gymName: 'Iron House', city: 'Pune' };

test('accepts a complete enquiry without an email', () => {
  assert.deepEqual(validateLead(good), {});
});

test('reports every missing required field', () => {
  assert.deepEqual(Object.keys(validateLead(emptyLead)).sort(), ['city', 'gymName', 'name', 'phone']);
});

test('rejects short or lettered phone numbers and bad emails', () => {
  assert.ok(validateLead({ ...good, phone: '12345' }).phone);
  assert.ok(validateLead({ ...good, phone: '98765abcde' }).phone);
  assert.ok(validateLead({ ...good, email: 'asha@' }).email);
});

test('never reports success when no endpoint is configured', async () => {
  assert.deepEqual(await submitLead(good, ''), { ok: false, reason: 'not-configured' });
});

test('reports a failed request as failed', async () => {
  const down = async () => new Response(null, { status: 500 });
  assert.deepEqual(await submitLead(good, '/leads', down), { ok: false, reason: 'failed' });
  const offline = async () => { throw new Error('offline'); };
  assert.deepEqual(await submitLead(good, '/leads', offline), { ok: false, reason: 'failed' });
});

test('posts the enquiry as JSON', async () => {
  let sent: unknown;
  const up = async (_url: unknown, init?: RequestInit) => {
    sent = JSON.parse(String(init?.body));
    return new Response(null, { status: 201 });
  };
  assert.deepEqual(await submitLead(good, '/leads', up), { ok: true });
  assert.deepEqual(sent, good);
});
