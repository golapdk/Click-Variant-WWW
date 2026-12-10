// CRO 406: GTM here only loads the base Google tag (no event tags), so dataLayer-only events never reach GA4.
// Events are sent with gtag('event', …, { send_to }) through window.pcroEvent.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const src = (p) => readFileSync(new URL(`../${p}`, import.meta.url), 'utf8');
const layout = src('src/layouts/Layout.astro');

test('one helper sends events to GA4 (send_to) and keeps the dataLayer push', () => {
  assert.match(layout, /window\.pcroEvent = function \(name, params\)/);
  assert.match(layout, /gtag\('event', name, Object\.assign\(\{ send_to: 'G-2B16E5602M' \}/);
  assert.match(layout, /dataLayer\.push\(Object\.assign\(\{ event: name \}/);
});

test('sign-up / sign-in clicks: cta_click for all, sign_up_click for sign-up links', () => {
  assert.match(layout, /pcroEvent\('cta_click'/);
  assert.match(layout, /pcroEvent\('sign_up_click'/);
  assert.doesNotMatch(layout, /window\.dataLayer\.push\(\{ event: 'cta_click'/);
});

test('sign-up links carry pc=1 only when analytics consent is granted', () => {
  assert.match(layout, /localStorage\.getItem\('pulsecro_consent'\) === 'granted'\) url\.searchParams\.set\('pc', '1'\)/);
});

test('tool events go through the helper', () => {
  assert.match(src('src/layouts/ToolLayout.astro'), /pcroEvent\('tool_used'/);
  assert.match(src('src/pages/tools/index.astro'), /pcroEvent\('/);
});

test('privacy policy mentions Google Analytics on the sign-up page', () => {
  assert.match(src('src/legal/privacy.md'), /the sign-up page on app\.pulsecro\.com also uses Google Analytics/);
});

test('CRO 411: sign-up links inside PulseCRO popups (open shadow DOM) are found and tagged utm_medium=popup', () => {
  assert.match(layout, /e\.composedPath \? e\.composedPath\(\)/);
  assert.match(layout, /var inPopup = a\.getRootNode && a\.getRootNode\(\) !== document/);
  assert.match(layout, /utm_medium: inPopup \? 'popup'/);
  assert.match(layout, /cta_section: inPopup \? 'popup'/);
});
