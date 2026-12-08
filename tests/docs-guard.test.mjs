import { test } from 'node:test';
import assert from 'node:assert/strict';
import { assertLocalDb, assertLocalUrl } from '../scripts/docs-screenshots/guard.mjs';

test('refuses non-local DB host', () => { assert.throws(() => assertLocalDb('db.prod.example')); assert.throws(() => assertLocalDb('')); assert.throws(() => assertLocalDb(undefined)); });
test('allows 127.0.0.1', () => { assert.doesNotThrow(() => assertLocalDb('127.0.0.1')); assert.doesNotThrow(() => assertLocalDb('localhost')); });
test('refuses non-localhost base URL', () => { assert.throws(() => assertLocalUrl('https://app.pulsecro.com')); assert.throws(() => assertLocalUrl('http://localhost.evil.com')); });
test('allows http://127.0.0.1:4201', () => { assert.doesNotThrow(() => assertLocalUrl('http://127.0.0.1:4201')); assert.doesNotThrow(() => assertLocalUrl('http://localhost:3999/api')); });

import { blockRequest } from '../scripts/docs-screenshots/guard.mjs';
test('blocks API calls and anything from pulsecro.com that is not local', () => {
  assert.equal(blockRequest('https://app.pulsecro.com/api/users/me', 'xhr'), true);
  assert.equal(blockRequest('https://app.pulsecro.com/logo.svg', 'image'), true);
  assert.equal(blockRequest('https://example.com/data', 'fetch'), true);
  assert.equal(blockRequest('wss://app.pulsecro.com/socket', 'websocket'), true);
});
test('lets local calls, fonts and inline data through', () => {
  assert.equal(blockRequest('http://127.0.0.1:4201/api/users/me', 'xhr'), false);
  assert.equal(blockRequest('http://localhost:3999/api/x', 'fetch'), false);
  assert.equal(blockRequest('https://fonts.googleapis.com/css2?family=Inter', 'stylesheet'), false);
  assert.equal(blockRequest('data:image/png;base64,AAAA', 'image'), false);
});

import { demoIds, DEFAULT_IDS } from '../scripts/docs-screenshots/demo-ids.mjs';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
test('screenshot IDs come from the seed output when it exists', () => {
  const f = join(mkdtempSync(join(tmpdir(), 'ids-')), 'demo-ids.json');
  writeFileSync(f, JSON.stringify({ workspace: 7, container: 8, exps: { ab: 9, redirect: 10, popup: 11, banner: 12, slideIn: 13 } }));
  assert.deepEqual(demoIds(f), { workspace: 7, container: 8, exps: { ab: 9, redirect: 10, popup: 11, banner: 12, slideIn: 13 } });
});
test('screenshot IDs fall back to the defaults without a seed file', () => {
  assert.deepEqual(demoIds('/nonexistent/demo-ids.json'), DEFAULT_IDS);
});
test('the seed writes the IDs file and shots use it', async () => {
  const { readFileSync } = await import('node:fs');
  const seed = readFileSync(new URL('../scripts/docs-screenshots/seed-demo.mjs', import.meta.url), 'utf8');
  const shots = readFileSync(new URL('../scripts/docs-screenshots/shots.mjs', import.meta.url), 'utf8');
  assert.match(seed, /writeDemoIds\(/);
  assert.match(shots, /demoIds\(\)/);
  assert.doesNotMatch(shots, /\b(101|121|317|318|320|321|322)\b/);
});
test('the dev-server proxy file is in the repo', async () => {
  const { existsSync } = await import('node:fs');
  assert.ok(existsSync(new URL('../scripts/docs-screenshots/proxy.json', import.meta.url)));
});
