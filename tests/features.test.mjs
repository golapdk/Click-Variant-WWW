import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
const data = read('src/data/features.ts');
const detailData = data.split('export const featurePages')[1];
const blocks = detailData.split(/\n    slug: '/).slice(1).map((block) => `    slug: '${block}`);
const expectedRoutes = ['visual-editor', 'ab-testing', 'heatmaps', 'popups', 'lead-forms'];

test('the five feature routes are unique and have search-focused metadata', () => {
  assert.equal(blocks.length, expectedRoutes.length);
  const routes = blocks.map((block) => /^    slug: '([^']+)'/.exec(block)[1]);
  assert.deepEqual(routes.sort(), expectedRoutes.sort());
  assert.equal(new Set(routes).size, routes.length);
  for (const block of blocks) {
    const route = /^    slug: '([^']+)'/.exec(block)[1];
    const title = /seoTitle: '([^']+)'/.exec(block)[1];
    const description = /description: '([^']+)'/.exec(block)[1];
    assert.ok(title.length <= 60, `${route}: title length ${title.length}`);
    assert.ok(description.length >= 110 && description.length <= 160, `${route}: description length ${description.length}`);
  }
});

test('every feature page has substantial buyer guidance and accurate fit content', () => {
  for (const block of blocks) {
    const route = /^    slug: '([^']+)'/.exec(block)[1];
    assert.ok((block.match(/title: '/g) || []).length >= 11, route);
    assert.equal((block.match(/\{ q: '/g) || []).length, 4, route);
    assert.ok((block.match(/feature: '/g) || []).length >= 4, route);
    assert.ok((block.match(/label: '/g) || []).length >= 4, route);
    assert.match(block, /limitations: \[/);
    assert.match(block, /useCases: \[/);
    assert.match(block, /steps: \[/);
    assert.match(block, /Not included|not |cannot|No /);
  }
});

test('all feature screenshots exist locally', () => {
  for (const match of data.matchAll(/src: '(\/[^']+\.(?:webp|png))'/g)) {
    assert.ok(existsSync(new URL(`../public${match[1]}`, import.meta.url)), match[1]);
  }
});

test('plan wording distinguishes heatmap, slide-in and banner entitlements', () => {
  assert.match(data, /feature: 'Standalone heatmaps'[^\n]+plus: 'Unlimited'/);
  assert.match(data, /Free and Pro each include one live standalone heatmap/);
  assert.match(data, /feature: 'Slide-ins', free: 'Included with PulseCRO link'/);
  assert.match(data, /feature: 'Banners', free: 'Not included'/);
  assert.match(data, /On Free, popups, exit-intent popups and slide-ins carry a small Powered by PulseCRO link\. Pro removes the branding and adds banners\./);
  assert.match(data, /src: '\/help\/images\/add-an-inline-lead-form-1\.webp'/);
  assert.doesNotMatch(data, /no developer\.'/);
});

test('feature routes publish FAQs, breadcrumbs and the shared detail template', () => {
  const route = read('src/pages/features/[feature].astro');
  assert.match(route, /getStaticPaths/);
  assert.match(route, /featurePages\.map/);
  assert.match(route, /FAQPage/);
  assert.match(route, /BreadcrumbList/);
  assert.match(route, /FeatureDetail/);
  const template = read('src/components/FeatureDetail.astro');
  assert.match(template, /page\.capabilities\.map/);
  assert.match(template, /page\.useCases\.map/);
  assert.match(template, /page\.steps\.map/);
  assert.match(template, /page\.planRows\.map/);
  assert.match(template, /page\.limitations\.map/);
  assert.match(template, /page\.resources\.map/);
  assert.match(template, /page\.faqs\.map/);
  assert.match(template, /lowerName/);
  assert.match(template, /mt-10 space-y-4 md:hidden/);
  assert.match(template, /hidden overflow-x-auto[^\"]+md:block/);
  assert.match(read('src/pages/features/index.astro'), /aria-label="Breadcrumb"/);
  assert.match(read('src/components/Footer.astro'), /includes\('@'\) \? 'break-all'/);
});

test('the features hub, navigation, footer and homepage link to the new pages', () => {
  assert.match(read('src/pages/features/index.astro'), /featureSummaries\.map/);
  const navbar = read('src/components/Navbar.astro');
  const homepage = read('src/pages/index.astro');
  for (const route of expectedRoutes) {
    assert.match(navbar, new RegExp(`/features/${route}/`), `navbar: ${route}`);
    assert.match(homepage, new RegExp(`/features/${route}/`), `homepage: ${route}`);
  }
  assert.match(navbar, /href: '\/features\/'/);
  assert.match(read('src/components/Footer.astro'), /href: '\/features\/'/);
});
