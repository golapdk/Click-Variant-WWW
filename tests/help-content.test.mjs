// Facts in the help pages that the snippet code decides. Keep them true.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { execSync } from 'node:child_process';

const page = (slug) => readFileSync(new URL(`../src/content/help/${slug}.md`, import.meta.url), 'utf8');

test('track() return value: true means a live goal uses the name, not that it was counted', () => {
  for (const slug of ['snippet-javascript-api', 'custom-events']) {
    const s = page(slug);
    assert.doesNotMatch(s, /goal of a test (the visitor is|you are) in/, slug);
    assert.match(s, /only if (this|the) visitor is in/, slug);
  }
});

test('queue example works before and after the script loads', () => {
  for (const slug of ['snippet-javascript-api', 'custom-events']) {
    const s = page(slug);
    assert.doesNotMatch(s, /^\(window\.pulsecro\.q = /m, `${slug}: bare queue push loses events after load`);
    assert.match(s, /window\.pulsecro && window\.pulsecro\.track/, slug);
  }
});

const ng = new URL('../../ab-tool-angular/src/app/modules/', import.meta.url);
test('dashboard help links name their topic for screen readers', { skip: !existsSync(ng) }, () => {
  const out = execSync(`grep -rn "<app-help-link" ${ng.pathname} || true`).toString().trim().split('\n').filter(Boolean);
  assert.ok(out.length >= 10);
  for (const line of out) assert.doesNotMatch(line, /label="Help"|<app-help-link(?![^>]*label=)/, line);
});

test('sidebar hides the browser arrow in Safari too (it draws its own)', () => {
  const s = readFileSync(new URL('../src/components/help/HelpSidebar.astro', import.meta.url), 'utf8');
  for (const tag of s.match(/<summary[^>]*list-none[^>]*>/g) || []) assert.match(tag, /\[&::-webkit-details-marker\]:hidden/);
  assert.ok((s.match(/<summary/g) || []).length > 0);
});

test('custom events and funnels say goals are added to a stopped experience', () => {
  for (const slug of ['custom-events', 'funnels']) assert.match(page(slug), /stopped/i, slug);
});

test('WordPress help: install from the WordPress.org directory first, zip as the fallback', () => {
  const s = page('install-on-wordpress');
  assert.match(s, /wordpress\.org\/plugins\/pulsecro\//);
  assert.match(s, /search for \*\*PulseCRO\*\*/);
  assert.ok(s.indexOf('wordpress.org/plugins/pulsecro') < s.indexOf('pulsecro-wordpress.zip'), 'directory before zip');
});
