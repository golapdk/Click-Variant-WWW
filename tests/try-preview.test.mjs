// CRO 42: "type your site, see a preview". An illustration only; the typed address never leaves the browser.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';

const src = (p) => readFileSync(new URL(`../${p}`, import.meta.url), 'utf8');
const has = (p) => existsSync(new URL(`../${p}`, import.meta.url));
const c = has('src/components/TryPreview.astro') ? src('src/components/TryPreview.astro') : '';

test('homepage uses the small-business narrative and real product proof', () => {
  const page = src('src/pages/index.astro');
  assert.match(page, /Turn more of your existing traffic into leads and sales/);
  assert.match(page, /\/images\/app\/ab-report\.webp/);
  assert.match(page, /Example data/);
  assert.match(page, /Variant B is the winner/);
  assert.match(page, /125 vs 79 conversions/);
  assert.doesNotMatch(page, /81\.2% conversion lift/);
});

test('it is labelled as an illustration, not real data', () => {
  assert.match(c, /Illustration/);
  assert.match(c, /not your (real )?data/i);
});

test('the typed address stays in the browser: no network call, shown via textContent only', () => {
  assert.doesNotMatch(c, /fetch\(|XMLHttpRequest|sendBeacon|<iframe|innerHTML/);
  assert.match(c, /textContent/);
  assert.doesNotMatch(c, /pcroEvent\([^)]*(host|domain|value)/);
});

test('address is cleaned: protocol, path and length', () => {
  assert.match(c, /replace\(\/\^https\?:\\\/\\\//);
  assert.match(c, /slice\(0, 60\)/);
});

test('it leads to sign-up and is tracked without the address', () => {
  assert.match(c, /app\.pulsecro\.com\/auth\/sign-up/);
  assert.match(c, /pcroEvent\('try_preview'\)/);
});
