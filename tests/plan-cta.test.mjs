import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { planSlug } from '../src/lib/plan-cta.mjs';

test('planSlug gives one stable label per plan', () => {
  assert.equal(planSlug('Free'), 'free');
  assert.equal(planSlug('Pro'), 'pro');
  assert.equal(planSlug('Pro Plus'), 'pro-plus');
});

test('pricing page buttons carry data-pcro-plan so goals can count clicks per plan', () => {
  const src = readFileSync(new URL('../src/pages/plans-and-pricing.astro', import.meta.url), 'utf8');
  assert.match(src, /data-pcro-plan=\{planSlug\(plan\.name\)\}/);
});
