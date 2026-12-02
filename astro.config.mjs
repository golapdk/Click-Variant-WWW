import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://pulsecro.com',
  redirects: { '/pricing': '/plans-and-pricing/' },
  integrations: [
    tailwind(),
    sitemap({
      // Exclude 404 page; tag pages are included but ranked low
      filter: (page) => !page.includes('/404'),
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

        return { ...item, changefreq, priority, lastmod: new Date().toISOString() };
      },
    }),
  ],
});
