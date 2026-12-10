import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';
import { rehypeHelpImages } from './src/lib/rehype-help-images.mjs';
import { strongTagSlugs } from './src/lib/strong-tags.mjs';

// Tag pages with 5+ posts are indexable, so they belong in the sitemap; thin ones are noindex and stay out.
const STRONG_TAGS = new Set(strongTagSlugs());
const tagOf = (page) => (/\/blog\/tag\/([^/]+)\/?$/.exec(page) || [])[1];

export default defineConfig({
  site: 'https://pulsecro.com',
  markdown: { rehypePlugins: [rehypeHelpImages] },
  redirects: { '/pricing': '/plans-and-pricing/', '/blog/multivariate-testing-vs-ab-testing-2026': '/blog/multivariate-testing-vs-ab-testing/', '/blog/singapore-ab-testing-tools-comparison': '/blog/ab-testing-singapore-2026/', '/blog/no-code-ab-testing-tool': '/blog/2026-05-04-no-code-ab-testing-guide/', '/blog/best-ab-testing-tools-india-2026': '/blog/2026-04-27-website-testing-tool-india/', '/blog/growthbook-alternative-2026': '/blog/growthbook-alternative/' }, // blog duplicates merged (CRO 292)
  integrations: [
    tailwind(),
    sitemap({
      // Not listed: 404, the /pricing redirect, and thin tag pages (fewer than 5 posts, noindex).
      // Listing noindex pages in a sitemap sends Google mixed signals; leaving indexable ones out is the opposite mistake.
      filter: (page) => !page.includes('/404') && (!page.includes('/blog/tag/') || STRONG_TAGS.has(tagOf(page))) && !/pulsecro\.com\/pricing\/?$/.test(page) && !page.endsWith('/links/') && !/\/blog\/(multivariate\-testing\-vs\-ab\-testing\-2026|singapore\-ab\-testing\-tools\-comparison|no\-code\-ab\-testing\-tool|best\-ab\-testing\-tools\-india\-2026|growthbook\-alternative\-2026)\/?$/.test(page),
      serialize(item) {
        const url = item.url;
        let priority = 0.7;
        let changefreq = 'weekly';

        if (url.endsWith('pulsecro.com/'))           { priority = 1.0;  changefreq = 'daily'; }
        else if (url.endsWith('/blog/'))                  { priority = 0.85; changefreq = 'daily'; }
        else if (url.includes('/plans-and-pricing/'))     { priority = 0.85; changefreq = 'weekly'; }
        else if (url.includes('/tools/'))                              { priority = 0.8;  changefreq = 'monthly'; }
        else if (url.includes('/blog/tag/'))              { priority = 0.4;  changefreq = 'weekly'; }
        else if (url.includes('/blog/'))                  { priority = 0.9;  changefreq = 'weekly'; } // individual posts
        else if (url.includes('/about-us/') || url.includes('/request-demo/'))
                                                          { priority = 0.75; changefreq = 'monthly'; }
        else if (url.includes('/privacy/') || url.includes('/terms/'))
                                                          { priority = 0.3;  changefreq = 'monthly'; }

        // No lastmod: it was the build time for every page, which teaches Google to ignore it.
        return { ...item, changefreq, priority };
      },
    }),
  ],
});
