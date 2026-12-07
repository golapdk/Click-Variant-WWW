import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync } from 'node:fs';
import { SECTIONS, sortArticles, buildNav, nextArticle, startPath } from '../src/lib/help-nav.mjs';

const art = (slug, section, order, extra = {}) => ({ slug, data: { title: slug.toUpperCase(), description: '', section, order, ...extra } });

test('SECTIONS is the 8 sections in order', () => {
  assert.deepEqual(SECTIONS, ['Get started', 'Install', 'Experiences', 'Goals and tracking', 'Results', 'Team and account', 'Troubleshooting', 'Reference']);
});

test('sortArticles sorts by order then title', () => {
  const out = sortArticles([art('b', 'Install', 2), art('c', 'Install', 1), art('a', 'Install', 2)]);
  assert.deepEqual(out.map(a => a.slug), ['c', 'a', 'b']);
});

test('buildNav opens only the current section and marks the current page', () => {
  const nav = buildNav([art('x', 'Install', 1), art('y', 'Results', 1), art('z', 'Results', 2)], 'z');
  const results = nav.find(s => s.section === 'Results');
  const install = nav.find(s => s.section === 'Install');
  assert.equal(results.open, true);
  assert.equal(install.open, false);
  assert.deepEqual(results.items.map(i => [i.slug, i.current]), [['y', false], ['z', true]]);
  assert.deepEqual(nav.map(s => s.section), ['Install', 'Results']);
});

test('buildNav drops empty sections', () => {
  const nav = buildNav([art('x', 'Reference', 1)], null);
  assert.deepEqual(nav.map(s => s.section), ['Reference']);
});

test('nextArticle prefers frontmatter next', () => {
  const all = [art('a', 'Install', 1, { next: 'c' }), art('b', 'Install', 2), art('c', 'Results', 1)];
  assert.equal(nextArticle(all, all[0]).slug, 'c');
});

test('nextArticle falls back to next in section', () => {
  const all = [art('b', 'Install', 2), art('a', 'Install', 1), art('c', 'Results', 1)];
  assert.equal(nextArticle(all, all[1]).slug, 'b');
});

test('nextArticle returns null at end of section', () => {
  const all = [art('a', 'Install', 1), art('c', 'Results', 1)];
  assert.equal(nextArticle(all, all[0]), null);
});

test('startPath returns start 1..5 in order', () => {
  const all = [art('e', 'Results', 1, { start: 5 }), art('a', 'Get started', 1, { start: 1 }), art('n', 'Install', 1), art('c', 'Install', 2, { start: 3 })];
  assert.deepEqual(startPath(all).map(a => a.slug), ['a', 'c', 'e']);
});

test('every existing slug is still a help article', () => {
  const slugs = readdirSync(new URL('../src/content/help/', import.meta.url)).filter(f => f.endsWith('.md')).map(f => f.slice(0, -3));
  const existing = 'ab-test-ideas add-an-inline-lead-form consent-mode create-an-exit-intent-popup experiment-webhooks first-10-minutes flicker-and-page-speed google-analytics-4 install-on-any-website install-on-react-nextjs-vue install-on-shopify install-on-webflow install-on-wix install-on-wordpress install-with-google-tag-manager plans-limits-and-billing preview-a-variant reading-your-results run-a-heatmap run-a-redirect-test run-an-ab-test switching-from-another-tool verify-says-not-found what-pulsecro-does where-your-data-is-stored words-we-use'.split(' ');
  for (const s of existing) assert.ok(slugs.includes(s), `missing help article: ${s}`);
});
