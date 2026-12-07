// Checks for help articles. Used by scripts/check-help.mjs (before every build) and
// scripts/check-help-links.mjs (dashboard "?" links). Articles: { slug, data, body }.

const NO_WHERE_OK = new Set(['what-pulsecro-does', 'words-we-use', 'ab-test-ideas', 'switching-from-another-tool', 'where-your-data-is-stored', 'for-ai-agents']);

export function parseFrontmatter(src) {
  const m = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/.exec(src);
  if (!m) return { data: {}, body: src };
  const data = {};
  for (const line of m[1].split(/\r?\n/)) {
    const kv = /^([A-Za-z0-9_]+):\s*(.*)$/.exec(line);
    if (!kv) continue;
    let v = kv[2].trim();
    if (/^".*"$/.test(v) || /^'.*'$/.test(v)) v = v.slice(1, -1);
    else if (/^-?\d+(\.\d+)?$/.test(v)) v = Number(v);
    data[kv[1]] = v;
  }
  return { data, body: m[2] };
}

export function checkArticles(articles, fileExists) {
  const errors = [];
  const slugs = new Set(articles.map(a => a.slug));
  const starts = new Map();
  for (const a of articles) {
    const d = a.data;
    if (d.next && !slugs.has(d.next)) errors.push(`${a.slug}: next "${d.next}" is not a help page`);
    if (!d.where && d.section !== 'Reference' && d.section !== 'Troubleshooting' && !NO_WHERE_OK.has(a.slug))
      errors.push(`${a.slug}: no "Where to find it" (frontmatter where:)`);
    if (d.start) {
      if (starts.has(d.start)) errors.push(`${a.slug}: start ${d.start} is also used by ${starts.get(d.start)}`);
      starts.set(d.start, a.slug);
    }
    for (const m of (a.body ?? '').matchAll(/!\[([^\]]*)\]\(([^)\s]+)[^)]*\)/g)) {
      const [, alt, src] = m;
      if (!alt.trim()) errors.push(`${a.slug}: image ${src} has no alt text`);
      if (src.startsWith('/') && !fileExists(src)) errors.push(`${a.slug}: missing image ${src}`);
    }
  }
  if (starts.size > 5) errors.push(`more than 5 Start here pages`);
  return errors;
}

export function parseHelpSlugs(tsSource) {
  const block = /HELP_SLUGS\s*=\s*\{([\s\S]*?)\}/.exec(tsSource);
  if (!block) return [];
  return [...block[1].matchAll(/:\s*['"]([^'"]+)['"]/g)].map(m => m[1]);
}

export function checkLinks(slugs, articleSlugs) {
  const have = new Set(articleSlugs);
  return [...new Set(slugs)].filter(s => !have.has(s)).map(s => `Dashboard links to /help/${s}/ but no such page`);
}
