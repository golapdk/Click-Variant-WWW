// Blog tags with enough posts to be worth indexing. Tag pages below MIN_TAG_POSTS are noindex and
// stay out of the sitemap; the rest are indexable and listed (Ahrefs: "indexable page not in sitemap").
import { readdirSync, readFileSync } from 'node:fs';

export const MIN_TAG_POSTS = 5;

/** Same rule as src/utils/tags.ts tagToSlug (this file is also used by astro.config.mjs). */
export function tagToSlug(tag) {
  return String(tag).toLowerCase().replace(/\//g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

function tagsOf(md) {
  const fm = (/^---\n([\s\S]*?)\n---/.exec(md) || [])[1] || '';
  if (/^draft:\s*true/m.test(fm)) return null;
  const inline = /^tags:\s*\[(.*)\]\s*$/m.exec(fm);
  if (inline) return [...inline[1].matchAll(/"([^"]*)"|'([^']*)'/g)].map((m) => m[1] ?? m[2]);
  const block = /^tags:\s*\n((?:\s+-\s.*\n?)+)/m.exec(fm);
  return block ? block[1].split('\n').map((l) => l.replace(/^\s+-\s*/, '').replace(/^["']|["']$/g, '').trim()).filter(Boolean) : [];
}

export function strongTagSlugs(dir = new URL('../content/blog/', import.meta.url)) {
  const count = new Map();
  for (const f of readdirSync(dir).filter((f) => f.endsWith('.md'))) {
    const tags = tagsOf(readFileSync(new URL(f, dir), 'utf8'));
    if (!tags) continue;
    for (const s of new Set(tags.map(tagToSlug))) count.set(s, (count.get(s) || 0) + 1);
  }
  return [...count].filter(([, n]) => n >= MIN_TAG_POSTS).map(([s]) => s).sort();
}
