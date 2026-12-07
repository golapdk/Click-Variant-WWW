// Help centre navigation helpers. Plain JS so Astro pages and `node --test` both use them.
// An article is { slug, data: { title, description, section, order, next?, start?, where? } }.

export const SECTIONS = ['Get started', 'Install', 'Experiences', 'Goals and tracking', 'Results', 'Team and account', 'Troubleshooting', 'Reference'];

export function sortArticles(articles) {
  return [...articles].sort((a, b) => (a.data.order ?? 100) - (b.data.order ?? 100) || a.data.title.localeCompare(b.data.title));
}

export function buildNav(articles, currentSlug) {
  const current = articles.find(a => a.slug === currentSlug);
  return SECTIONS.map(section => {
    const items = sortArticles(articles.filter(a => a.data.section === section))
      .map(a => ({ slug: a.slug, title: a.data.title, current: a.slug === currentSlug }));
    return { section, open: !!current && current.data.section === section, items };
  }).filter(s => s.items.length > 0);
}

export function nextArticle(articles, current) {
  if (current.data.next) return articles.find(a => a.slug === current.data.next) ?? null;
  const same = sortArticles(articles.filter(a => a.data.section === current.data.section));
  const i = same.findIndex(a => a.slug === current.slug);
  return same[i + 1] ?? null;
}

export function startPath(articles) {
  return articles.filter(a => a.data.start).sort((a, b) => a.data.start - b.data.start);
}
