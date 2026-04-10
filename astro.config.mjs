import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://www.clickvariant.com',
  integrations: [
    tailwind(),
    sitemap({
      filter: (page) => !page.includes('/404'),
      serialize(item) {
        return {
          ...item,
          changefreq: 'weekly',
          priority: item.url.endsWith('.com/') ? 1.0 : 0.8,
          lastmod: new Date().toISOString(),
        };
      },
    }),
  ],
});
