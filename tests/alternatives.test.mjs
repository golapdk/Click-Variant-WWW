// "Alternative to" pages (zero-budget SEO plan, 2026-12-14): data rules + page wiring.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { ALTERNATIVES } from '../src/data/alternatives.mjs';

const src = (p) => readFileSync(new URL(`../${p}`, import.meta.url), 'utf8');

test('alternatives pages exist: hotjar, vwo, google-optimize, optimizely', () => {
  assert.deepEqual(ALTERNATIVES.map((a) => a.slug).sort(), ['google-optimize', 'hotjar', 'optimizely', 'vwo']);
});

for (const a of ALTERNATIVES) {
  test(`${a.slug}: title, description and sections are complete`, () => {
    assert.ok(a.title.length >= 30 && a.title.length <= 65, `title ${a.title.length}`);
    assert.ok(a.description.length >= 110 && a.description.length <= 160, `description ${a.description.length}`);
    assert.ok(a.name && a.summary && a.chooseThem.length >= 2 && a.chooseUs.length >= 2);
    assert.ok(a.rows.length >= 6, 'table has at least 6 rows');
    assert.ok(a.faq.length >= 3, 'at least 3 faq items');
    for (const r of a.rows) assert.ok(r.feature && r.us && r.them, `row ${r.feature}`);
  });

  test(`${a.slug}: says plainly what PulseCRO does not do, and never quotes the competitor's prices`, () => {
    assert.ok(a.rows.some((r) => /^(no|not)\b/i.test(r.us)), 'at least one honest "No" for PulseCRO');
    // PulseCRO's own prices are fine; the competitor's side (and the summary) must not contain any price.
    const themText = JSON.stringify(a.rows.map((r) => r.them)) + JSON.stringify(a.chooseThem) + a.summary;
    assert.doesNotMatch(themText, /[$₹]\s?\d/, 'no competitor prices');
  });

  test(`${a.slug}: every claim about the competitor is dated`, () => {
    assert.match(a.checkedOn, /^2026-\d{2}-\d{2}$/);
  });
}

test('page template publishes FAQ structured data, canonical path and a sign-up link', () => {
  const s = src('src/pages/alternatives/[slug].astro');
  assert.match(s, /"@type":\s*"FAQPage"/);
  assert.match(s, /canonicalPath=\{`\/alternatives\/\$\{a\.slug\}\/`\}/);
  assert.match(s, /app\.pulsecro\.com\/auth\/sign-up/);
  assert.match(s, /getStaticPaths/);
});

test('footer links to the alternatives pages', () => {
  const f = src('src/components/Footer.astro');
  for (const a of ALTERNATIVES) assert.ok(f.includes(`/alternatives/${a.slug}/`), a.slug);
});
