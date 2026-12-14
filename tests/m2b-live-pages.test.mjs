// M2b (2026-12-14): the blog is empty, so the live pages must match what people search. Facts only from existing help pages.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const src = (p) => readFileSync(new URL(`../${p}`, import.meta.url), 'utf8');
const tpl = src('src/pages/templates.astro');
const heat = src('src/pages/tools/free-heatmap.astro');
const attr = (s, n) => (new RegExp(`${n}="([^"]+)"`).exec(s) || [])[1] || '';

test('templates page targets "exit popup software" and has a long enough description', () => {
  assert.match(attr(tpl, 'title'), /Exit Popup Software/);
  assert.ok(attr(tpl, 'title').length <= 62, 'title too long');
  assert.match(attr(tpl, 'description'), /exit popup software/i);
  assert.ok(attr(tpl, 'description').length >= 110);
});

test('templates page explains the product and answers common questions, with FAQ structured data', () => {
  assert.match(tpl, /What is exit popup software\?/);
  assert.match(tpl, /FAQPage/);
  for (const q of ['What is an exit-intent popup\\?', 'Do exit popups work on phones\\?', 'Is exit popup software free', 'Do I need a developer', 'How do I know']) assert.match(tpl, new RegExp(q));
  assert.match(tpl, /every plan, including Free/);
  assert.match(tpl, /scrolls back up/);
  assert.doesNotMatch(tpl, /guarantee|\bdoubles?\b|\d+x\b|increase(s|d)? (your )?conversions? by/i);
});

test('free heatmap page targets "free heatmap tool" and answers the no-credit-card question', () => {
  assert.match(attr(heat, 'title'), /Free Heatmap Tool/);
  assert.match(attr(heat, 'description'), /free heatmap tool/i);
  assert.ok(attr(heat, 'description').length >= 110);
  assert.match(heat, /Is there a free heatmap tool with no credit card\?/);
  assert.match(heat, /What does the free heatmap show\?/);
  assert.match(heat, /10,000 heatmap clicks a month/);
});
