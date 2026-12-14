// CRO 366: blog card tag chips were 20px tall on phones (hard to tap). They now get 32px on small screens.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const card = readFileSync(new URL('../src/components/BlogCard.astro', import.meta.url), 'utf8');

test('blog card tag chips are at least 32px tall on phones and stay compact from md up', () => {
  const chip = /<a href=\{`\/blog\/tag\/\$\{tagToSlug\(tag\)\}\/`\} class="([^"]+)"/.exec(card);
  assert.ok(chip, 'tag chip link not found');
  assert.match(chip[1], /\bpy-2\b/);
  assert.match(chip[1], /\bmd:py-0\.5\b/);
});
