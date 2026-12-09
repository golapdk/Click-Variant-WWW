import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const layout = () => readFileSync(new URL('../src/layouts/Layout.astro', import.meta.url), 'utf8');
const cssText = (src) => src.match(/b\.style\.cssText = '([^']*)'/)[1];

test('cookie bar has the approved wording', () => {
  const src = layout();
  assert.ok(src.includes('We use cookies'));
  assert.ok(src.includes('A few cookies help us see how pulsecro.com is used, so we can make it better. You can change your mind any time.'));
  assert.ok(src.includes('>Accept all<'));
  assert.ok(src.includes('>Decline<'));
  assert.ok(src.includes('href="/privacy/"'));
});

test('cookie bar sits at the bottom centre', () => {
  const css = cssText(layout());
  assert.match(css, /left:50%/);
  assert.match(css, /translateX\(-50%\)/);
  assert.doesNotMatch(css, /left:16px;right:16px/);
});

test('consent logic unchanged', () => {
  const src = layout();
  assert.ok(src.includes("var KEY = 'pulsecro_consent'"));
  assert.ok(src.includes('data-c="0"'));
  assert.ok(src.includes('data-c="1"'));
  assert.ok(src.includes('z-index:2147483000'));
  assert.equal(src.match(/var ASK = \[([^\]]*)\]/)[1].match(/'[A-Z]{2}'/g).length, 32);
  assert.ok(src.includes("if (document.getElementById('cookie-banner')) return;"));
  assert.ok(src.includes("b.setAttribute('role', 'dialog')"));
});

test('phones put the buttons under the text', () => {
  const m = layout().match(/@media\s*\(max-width:\s*700px\)\s*\{([^@]*?)\}\s*\}/);
  assert.ok(m, 'no 700px media block in Layout');
  assert.match(m[1], /#cookie-banner[^{]*\{[^}]*flex-wrap:\s*wrap/);
});

test('slides up; not clickable until visible; reopening from the footer skips the delay', () => {
  const src = layout();
  assert.match(src, /@keyframes pc-rise/);
  assert.match(cssText(src), /pointer-events:none/);
  assert.ok(src.includes("b.style.pointerEvents = 'auto'"));
  assert.match(src, /window\.pulsecroCookieSettings = function \(\) \{.*banner\(true\); \};/);
  assert.ok(src.includes('.catch(function () { banner(); })'), 'fetch error must not be passed as `now`');
});

test('no animation for reduced-motion users', () => {
  assert.match(layout(), /prefers-reduced-motion:\s*reduce\)\s*\{[^}]*#cookie-banner\s*\{\s*animation:\s*none/);
});
