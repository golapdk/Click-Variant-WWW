import { test } from 'node:test';
import assert from 'node:assert/strict';
import { helpIndexSection, llmsTxt, llmsFullTxt, articleMarkdown } from '../src/lib/help-ai.mjs';

const arts = [
  { slug: 'goals', data: { title: 'Goals', description: 'What counts as success.', section: 'Goals and tracking', order: 1, where: 'Goals' }, body: 'Goal body.' },
  { slug: 'install-on-any-website', data: { title: 'Install', description: 'Add the snippet.', section: 'Install', order: 1 }, body: 'Install body.' },
];
const base = '# PulseCRO\n\n> Tool.\n\n## Pricing\n\nstuff\n';

test('llms.txt starts with the base text byte-for-byte', () => {
  assert.ok(llmsTxt(base, arts).startsWith(base.trimEnd()));
});
test('llms.txt lists every article URL with trailing slash', () => {
  const out = llmsTxt(base, arts);
  assert.match(out, /## Help and docs/);
  assert.match(out, /- \[Goals\]\(https:\/\/pulsecro\.com\/help\/goals\/\) — What counts as success\./);
  assert.match(out, /https:\/\/pulsecro\.com\/help\/install-on-any-website\//);
  assert.ok(out.indexOf('### Install') < out.indexOf('### Goals and tracking'), 'sections in SECTIONS order');
});
test('llms-full contains every article body', () => {
  const out = llmsFullTxt(arts);
  assert.match(out, /^# PulseCRO help and docs \(full text\)/);
  assert.match(out, /Goal body\./); assert.match(out, /Install body\./);
  assert.match(out, /Where to find it: Goals/);
  assert.equal((out.match(/Where to find it:/g) || []).length, 1);
});
test('articleMarkdown starts with title heading', () => {
  assert.equal(articleMarkdown(arts[0]), '# Goals\n\nWhat counts as success.\n\nWhere to find it: Goals\n\nGoal body.\n');
});

test('links and images in AI text use the full https://pulsecro.com address', () => {
  const a = { slug: 'x', body: 'See [Goals](/help/goals/) and ![shot](/help/images/x-1.webp). Keep [ext](https://example.com/a) and `](/code)` in code? no.', data: { title: 'X', description: 'd', section: 'Reference' } };
  for (const out of [llmsFullTxt([a]), articleMarkdown(a)]) {
    assert.match(out, /\[Goals\]\(https:\/\/pulsecro\.com\/help\/goals\/\)/);
    assert.match(out, /!\[shot\]\(https:\/\/pulsecro\.com\/help\/images\/x-1\.webp\)/);
    assert.match(out, /\[ext\]\(https:\/\/example\.com\/a\)/);
    assert.doesNotMatch(out, /\]\(\/(?!code)/);
  }
});
