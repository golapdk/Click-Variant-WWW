// Homepage FAQ: shown on the page and as FAQPage schema. Keep every answer true to the product.
export const faqs = [
  { q: 'Is the free plan really free?', a: 'Yes. No credit card, and it never expires. On one website you get a heatmap plus one popup, form or A/B test running at the same time. Upgrade when you want more running at once.' },
  { q: 'Do I need a developer?', a: 'No. You paste one line of code into your site, or add it through WordPress, Shopify or Google Tag Manager. Everything else happens in the dashboard.' },
  { q: 'Will it slow down my website?', a: 'The snippet loads in the background (async). Only while an A/B or redirect test is live does the page stay hidden for a moment, until the test is applied, so visitors never see the old version flash. Popups and heatmaps never hide the page. Our own test (2 Dec 2026, demo store, simulated slow 4G phone, median of 5 loads): Largest Contentful Paint went from 256 ms to 288 ms with the snippet, with no layout shift and no blocking time. The script is about 30 KB gzipped.' },
  { q: 'Does it work with Shopify, WordPress, Webflow or Wix?', a: 'Yes. It works on any site where you can add a script to the page head, including through Google Tag Manager.' },
  { q: 'What happens when I reach my plan limit?', a: 'Your website keeps working normally. PulseCRO stops recording new events until your next month starts, or until you upgrade.' },
  { q: 'Is it privacy-friendly?', a: 'Turn on consent mode and PulseCRO waits for Cookiebot, OneTrust or Google Consent Mode before it stores a visitor ID or sends any tracking data. It uses browser storage, not cookies. We never sell your data.' },
  { q: 'Can I cancel any time?', a: 'Yes. Cancel from the dashboard and you go back to the free plan. No contracts.' },
];
