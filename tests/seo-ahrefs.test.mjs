// Ahrefs site audit fixes (2026-12-10): descriptions, structured data, sitemap, robots.txt.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';

const src = (p) => readFileSync(new URL(`../${p}`, import.meta.url), 'utf8');
const desc = (md) => (/^description:\s*"((?:[^"\\]|\\.)*)"/m.exec(md) || /^description:\s*'([^']*)'/m.exec(md) || /^description:\s*(.+)$/m.exec(md) || [])[1] || '';

for (const dir of ['help', 'blog']) {
  test(`every ${dir} page has a meta description of at least 110 characters`, () => {
    const bad = [];
    for (const f of readdirSync(new URL(`../src/content/${dir}/`, import.meta.url)).filter((f) => f.endsWith('.md'))) {
      const md = src(`src/content/${dir}/${f}`);
      if (/^draft:\s*true/m.test(md)) continue;
      const d = desc(md);
      if (d.length < 110) bad.push(`${f} (${d.length})`);
    }
    assert.deepEqual(bad, []);
  });
}

test('changelog and help index descriptions are at least 110 characters', () => {
  for (const p of ['src/pages/changelog.astro', 'src/pages/help/index.astro']) {
    const d = /description="([^"]+)"/.exec(src(p))[1];
    assert.ok(d.length >= 110 && d.length <= 160, `${p}: ${d.length}`);
  }
});

test('help articles publish Article data with dateModified from updatedDate', () => {
  const s = src('src/pages/help/[slug].astro');
  assert.match(s, /"@type":\s*"TechArticle"/);
  assert.match(s, /"dateModified":\s*a\.data\.updatedDate\.toISOString\(\)/);
  assert.match(s, /structuredData=\{/);
  assert.match(s, /ogType="article"/);
});

test('help index and tag pages publish an ItemList', () => {
  for (const p of ['src/pages/help/index.astro', 'src/pages/blog/tag/[tag].astro']) {
    assert.match(src(p), /"@type":\s*"ItemList"/, p);
  }
});

test('indexable tag pages (5+ posts) are in the sitemap; thin ones stay out', async () => {
  const { strongTagSlugs, MIN_TAG_POSTS } = await import('../src/lib/strong-tags.mjs');
  const strong = strongTagSlugs();
  assert.equal(MIN_TAG_POSTS, 5);
  assert.ok(strong.includes('ecommerce') && strong.includes('saas'), strong.join(','));
  const cfg = src('astro.config.mjs');
  assert.match(cfg, /strongTagSlugs\(\)/);
  assert.doesNotMatch(cfg, /!page\.includes\('\/blog\/tag\/'\) &&/);
  assert.match(src('src/pages/blog/tag/[tag].astro'), /MIN_TAG_POSTS/);
});

test('robots.txt: AI crawlers get the same app-route rules as everyone else', () => {
  const groups = src('public/robots.txt').split(/\n\s*\n/).filter((g) => /^User-agent:/m.test(g));
  for (const g of groups) {
    if (/^Allow:/m.test(g)) assert.match(g, /^Disallow: \/auth\//m, g.split('\n')[0]);
  }
});

test('sitemap: the /pricing redirect rule does not hide /blog/tag/pricing/', async () => {
  const cfg = (await import('../astro.config.mjs')).default;
  const sm = cfg.integrations.flat().find((i) => i?.name === '@astrojs/sitemap');
  assert.ok(sm, 'sitemap integration');
  const filter = /filter: \(page\) => (.*),\n/.exec(src('astro.config.mjs'))[1];
  const keep = new Function('page', 'STRONG_TAGS', 'tagOf', `return ${filter}`);
  const tagOf = (p) => (/\/blog\/tag\/([^/]+)\/?$/.exec(p) || [])[1];
  const strong = new Set(['pricing']);
  assert.equal(keep('https://pulsecro.com/blog/tag/pricing/', strong, tagOf), true);
  assert.equal(keep('https://pulsecro.com/pricing/', strong, tagOf), false);
});
