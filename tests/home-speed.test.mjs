// Speed fix 2026-12-14: PageSpeed mobile 89, LCP 3.7 s. Hero image + logo were larger than the space they fill.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, statSync, existsSync } from 'node:fs';

const src = (p) => readFileSync(new URL(`../${p}`, import.meta.url), 'utf8');
const size = (p) => (existsSync(new URL(`../${p}`, import.meta.url)) ? statSync(new URL(`../${p}`, import.meta.url)).size : Infinity);

test('hero report image: fetchpriority high, small mobile copy in srcset, sizes, width/height kept', () => {
  const hero = src('src/components/Hero.astro');
  const img = /<img src="\/images\/app\/ab-report\.webp"[^>]*>/.exec(hero)?.[0] || '';
  assert.match(img, /fetchpriority="high"/);
  assert.match(img, /srcset="\/images\/app\/ab-report-720\.webp 720w, \/images\/app\/ab-report\.webp 1100w"/);
  assert.match(img, /sizes="\(min-width: 1024px\) 512px, 92vw"/);
  assert.match(img, /width="1100" height="933"/);
  assert.doesNotMatch(img, /loading="lazy"/);
  assert.ok(size('public/images/app/ab-report-720.webp') <= 36 * 1024, 'mobile hero copy too big');
});

test('logo ships as a small webp sized for its 56px display height (2x), with width/height attributes', () => {
  const logo = src('src/components/Logo.astro');
  assert.match(logo, /src="\/logo\.webp"/);
  assert.match(logo, /width="\d+" height="\d+"/);
  assert.ok(size('public/logo.webp') <= 14 * 1024, 'logo.webp too big');
  assert.ok(existsSync(new URL('../public/logo.png', import.meta.url)), 'keep logo.png for other references');
});
