// Zero-budget SEO (2026-12-14): AI-search file lists the comparison pages; tools index describes every tool.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { ALTERNATIVES } from '../src/data/alternatives.mjs';

const src = (p) => readFileSync(new URL(`../${p}`, import.meta.url), 'utf8');

test('llms-base.txt links every alternatives page', () => {
  const t = src('src/data/llms-base.txt');
  for (const a of ALTERNATIVES) assert.ok(t.includes(`https://pulsecro.com/alternatives/${a.slug}/`), a.slug);
});

test('tools index description names heatmap, popup and landing page tools and fits 110-160 characters', () => {
  const d = /title="Free CRO[^"]*"\s+description="([^"]+)"/.exec(src('src/pages/tools/index.astro'))[1];
  assert.ok(d.length >= 110 && d.length <= 160, `length ${d.length}`);
  for (const w of [/heatmap/i, /popup/i, /landing page/i]) assert.match(d, w);
});
