// CRO 106: public demo report page. Every number on it must come from the real demo-store screenshot.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';

const src = (p) => readFileSync(new URL(`../${p}`, import.meta.url), 'utf8');
const page = existsSync(new URL('../src/pages/demo-report.astro', import.meta.url)) ? src('src/pages/demo-report.astro') : '';

test('demo report page exists, uses the real screenshot, is clearly labelled demo', () => {
  assert.ok(page, 'src/pages/demo-report.astro is missing');
  assert.match(page, /\/images\/app\/ab-report\.webp/);
  assert.match(page, /demo store/i);
  assert.match(page, /example data/i);
  assert.match(page, /canonicalPath="\/demo-report\/"/);
});

test('numbers quoted on the page match the screenshot', () => {
  for (const n of ['10.53%', '11.00%', '55%', '95%', '69,479', '12 of 114', '11 of 100']) assert.ok(page.includes(n), `missing ${n}`);
  assert.doesNotMatch(page, /\b(guarantee|increase(d)? (your )?conversions? by|\d+x)\b/i);
});

test('page has a sign-up call to action and a meta description of at least 110 characters', () => {
  assert.match(page, /app\.pulsecro\.com\/auth\/sign-up/);
  const d = /description="([^"]+)"/.exec(page);
  assert.ok(d && d[1].length >= 110, 'description too short');
});

test('the homepage report caption links to the demo report', () => {
  assert.match(src('src/components/Hero.astro'), /href="\/demo-report\/"/);
});

test('grid children can shrink on narrow phones (no sideways scroll at 320px)', () => {
  assert.match(page, /<figure class="min-w-0">/);
  assert.match(page, /<div class="min-w-0">\s*<h2/);
});
