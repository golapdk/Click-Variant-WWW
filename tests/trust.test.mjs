// Trust pages (2026-12-14): founder note, honest refund answer, "if you leave" section. Claims must match Terms and help articles.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const src = (p) => readFileSync(new URL(`../${p}`, import.meta.url), 'utf8');

test('about page has a founder note in the owner\'s words, with LinkedIn link and the real start year', () => {
  const s = src('src/pages/about-us.astro');
  assert.match(s, /Golap Hazarika/);
  assert.match(s, /Milton Talukdar/);
  assert.match(s, /https:\/\/www\.linkedin\.com\/in\/golap-hazarika\//);
  assert.match(s, /Google Optimize/);
  assert.match(s, /2024/);
  assert.match(s, /AI/);
});

test('about page does not name the owner\'s employer (owner can add it later)', () => {
  assert.doesNotMatch(src('src/pages/about-us.astro'), /Vantage ?Circle/i);
});

test('about page structured data names both co-founders and keeps Golap\'s sameAs link', () => {
  const s = src('src/pages/about-us.astro');
  assert.match(s, /"founder":\s*\[/);
  assert.match(s, /"@type":\s*"Person",\s*"name":\s*"Golap Hazarika",\s*"jobTitle":\s*"Co-founder"/);
  assert.match(s, /"@type":\s*"Person",\s*"name":\s*"Milton Talukdar",\s*"jobTitle":\s*"Co-founder"/);
  assert.match(s, /"sameAs":\s*\[?\s*"https:\/\/www\.linkedin\.com\/in\/golap-hazarika\//);
});

test('pricing FAQ answers refunds plainly and matches the Terms (monthly, no refunds, cancel any time)', () => {
  const s = src('src/pages/plans-and-pricing.astro');
  assert.match(s, /q:\s*'Do you offer refunds\?'/);
  const a = /q:\s*'Do you offer refunds\?',\s*a:\s*'([^']+)'/.exec(s)[1];
  assert.match(a, /not refunded|no refunds/i);
  assert.match(a, /cancel/i);
  assert.match(a, /14-day/i);
  assert.match(src('src/pages/terms.astro'), /no refunds/i);
});

test('security page has an "If you leave" section: remove the snippet, export, delete', () => {
  const s = src('src/pages/security.astro');
  assert.match(s, /h:\s*'If you leave'/);
  assert.match(s, /Download all data/);
  assert.match(s, /Delete account/);
  assert.match(s, /remove the PulseCRO snippet/i);
});

test('founder photo: shown on About, small, and carries no hidden metadata (no EXIF/GPS)', async () => {
  const { statSync } = await import('node:fs');
  const s = src('src/pages/about-us.astro');
  assert.match(s, /<img[^>]+src="\/founder-golap\.webp"[^>]+alt="Golap Hazarika[^"]*"/);
  assert.match(s, /<img[^>]+founder-golap\.webp[^>]+width="\d+"[^>]+height="\d+"/);
  const f = new URL('../public/founder-golap.webp', import.meta.url);
  assert.ok(statSync(f).size < 60_000, 'photo under 60 KB');
  const bytes = readFileSync(f).toString('latin1');
  assert.doesNotMatch(bytes, /EXIF|GPS|Exif/);
});
