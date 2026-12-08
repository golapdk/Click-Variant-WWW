# PulseCRO Marketing — Project Map

> Static Astro 4 site for [pulsecro.com](https://pulsecro.com) — a no-code CRO platform (A/B testing, exit-intent popups, lead forms, heatmaps).

---

## Root Config Files

| File | What it does |
|------|-------------|
| `astro.config.mjs` | Astro entrypoint — registers Tailwind & Sitemap integrations; sets `site: "https://pulsecro.com"`; defines per-URL sitemap priority & `changefreq` rules |
| `tailwind.config.mjs` | Custom Tailwind theme — brand colors, gradient utilities (`brand-gradient`, `hero-gradient`), Inter font |
| `package.json` | Scripts (`dev`, `build`, `preview`); deps: astro 4.15, tailwind 3.4, @astrojs/sitemap, @fontsource-variable/inter |
| `tsconfig.json` | Extends `astro/tsconfigs/base` |

---

## `src/` — Source Tree

### `src/layouts/`

| File | What it does |
|------|-------------|
| `Layout.astro` | **Master layout** used by every page. Handles: `<head>` SEO meta (title, description, canonical, robots), OG/Twitter Card tags, Schema.org JSON-LD (Organization, WebSite, SoftwareApplication + per-page extras), GTM (`GTM-KC47NSHQ`), Inter font preload, global CSS (animations, `gradient-text`, `fade-up*`, focus ring, skip-to-main). Props: `title`, `description`, `canonicalPath`, `ogImage`, `structuredData`, `ogType`, `ogArticle`. |
| `ToolLayout.astro` | Layout for free tool pages. Adds tool header with back-link to `/tools/`, supports `?embed=1` query param (hides nav/footer, shows "Powered by PulseCRO" watermark for iframe embeds). |

---

### `src/pages/`

| File | Route | What it does |
|------|-------|-------------|
| `index.astro` | `/` | Homepage — assembles Hero, ProductsSection, StatsSection, IntegrationsSection, TestimonialsSection, CTASection |
| `plans-and-pricing.astro` | `/plans-and-pricing/` | 3-tier pricing (Free / Pro $20 / Pro Plus $99), 25+ feature comparison matrix, FAQ accordion, plan CTAs |
| `about-us.astro` | `/about-us/` | Company mission, 6 core values, 5-year timeline (2022–2026) |
| `request-demo.astro` | `/request-demo/` | Redirects to `https://app.pulsecro.com/auth/sign-up` |
| `privacy.astro` | `/privacy/` | Privacy Policy (last updated Jan 2025) |
| `terms.astro` | `/terms/` | Terms of Service (last updated Jan 2025) |
| `blog/index.astro` | `/blog/` | Blog listing — featured post highlight, sticky tag filter bar, 3-column card grid of all 81 posts |
| `blog/[slug].astro` | `/blog/[slug]/` | Dynamic post page — renders Markdown content, FAQs accordion, related articles, related tools sidebar |
| `blog/tag/[tag].astro` | `/blog/tag/[tag]/` | Tag archive — filtered post list for each unique tag |
| `tools/index.astro` | `/tools/` | Free tools hub — 5 calculator cards with descriptions |
| `tools/ab-test-calculator.astro` | `/tools/ab-test-calculator/` | Statistical significance calculator (p-value, confidence, winner verdict) |
| `tools/sample-size-calculator.astro` | `/tools/sample-size-calculator/` | Sample size per variant estimator |
| `tools/conversion-rate-calculator.astro` | `/tools/conversion-rate-calculator/` | CR + confidence interval calculator |
| `tools/ab-test-duration-calculator.astro` | `/tools/ab-test-duration-calculator/` | Test runtime estimator |
| `tools/revenue-uplift-calculator.astro` | `/tools/revenue-uplift-calculator/` | Monetary value of a CR improvement |

---

### `src/components/`

| File | What it does |
|------|-------------|
| `Navbar.astro` | Sticky header — logo, dropdown menus (Features → 8 items, Integrations → 4 items), Sign In link, "Start Free Trial" CTA button, mobile hamburger toggle |
| `Hero.astro` | Homepage hero — H1 "Convert more visitors. No code.", 4 value-prop badges, Sign Up + See Demo CTAs, animated browser mockup showing A/B test results |
| `ProductsSection.astro` | 6 feature deep-dives: Visual Editor, A/B Testing, Exit-Intent Popup, Analytics, Inline Forms, Heatmaps — each with screenshot mockup, benefits list, CTA |
| `StatsSection.astro` | 5-stat social-proof bar: 2 min install · 10K+ experiments · 99.9% uptime · 4 tools in 1 · $0 to start |
| `IntegrationsSection.astro` | 4-step "How it works" process + 12-logo integration grid (WordPress, Shopify, Webflow, Framer, Wix, custom HTML, etc.) |
| `TestimonialsSection.astro` | 7 customer testimonials — gradient avatar, quote, name, title, company; horizontally scrollable on mobile |
| `CTASection.astro` | Full-width bottom funnel CTA — dark `hero-gradient` bg, "Stop guessing. Start testing." headline, Sign Up + View Pricing buttons, 3 trust indicators |
| `Footer.astro` | 4-column link grid (Product, Use Cases, Resources, Company), social icons, copyright, Privacy/Terms links |
| `BlogCard.astro` | Reusable post card — lazy-loaded hero image with CV fallback, up to 3 tag pills, title, excerpt, author avatar + name, publication date |
| `Logo.astro` | SVG logo — purple circle icon + "Click / Variant" wordmark; configurable `height` prop, light/dark mode aware |

---

### `src/content/`

| File/Dir | What it does |
|----------|-------------|
| `config.ts` | Zod schema for the `blog` collection. Fields: `title` (req), `description` (req), `pubDate` (req date), `updatedDate` (opt), `author` (default "PulseCRO Team"), `tags` (default []), `image` (opt path), `imageAlt` (opt), `draft` (default false — excluded from all queries), `faqs` (opt `[{q,a}]` array → FAQPage JSON-LD) |
| `blog/*.md` | **81 blog posts** (17 dated April 2026 + 64 undated). Topics: A/B testing guides, alternatives (VWO, Optimizely, GrowthBook, AB Tasty, PostHog), regional SEO (India, Singapore, SEA), verticals (SaaS, e-commerce, fintech, EdTech), feature deep-dives (exit-intent, heatmaps, forms), strategy & best practices |

---

### `src/utils/`

| File | What it does |
|------|-------------|
| `tags.ts` | `tagToSlug(tag)` — lowercase, strip slashes, non-alphanumeric → hyphen, trim. `slugToLabel(slug)` — reverse for display. Always use `tagToSlug` when building `/blog/tag/` hrefs. |

---

## `public/` — Static Assets

| Path | What it is |
|------|-----------|
| `favicon.svg` | Site favicon |
| `logo.svg` | Standalone logo SVG |
| `og-image.svg` | Default OpenGraph preview image (1200×630) |
| `robots.txt` | Crawl directives |
| `help/images/*.webp` + `sizes.json` | Help page screenshots (made by `npm run docs:shots`) |
| `blog/images/*.png|jpg` | ~70 featured images referenced in blog frontmatter as `/blog/images/<filename>` |

---

## AI files (`/llms.txt`, `/llms-full.txt`, `/help/<slug>.md`)

Not in `public/` any more: they are built. **Do not create `public/llms.txt`** (it would clash with the built one).

| Path | What it is |
|------|-----------|
| `src/data/llms-base.txt` | Hand-written top of `/llms.txt` (policy, product facts, **Latest Blog Posts** list — edit here when adding a blog post) |
| `src/pages/llms.txt.ts` | `/llms.txt` = `llms-base.txt` + an auto list of every help page |
| `src/pages/llms-full.txt.ts` | `/llms-full.txt` = full text of every help page |
| `src/pages/help/[slug].md.ts` | `/help/<slug>.md` = one help page as markdown |
| `src/lib/help-ai.mjs` | Builds the three (links made absolute) |

---

## Brand & Design Tokens

### Colors (`tailwind.config.mjs`)

| Token | Hex | Usage |
|-------|-----|-------|
| `brand-navy` | `#29294c` | Dark backgrounds, footer |
| `brand-purple` | `#4f4fa3` | Primary accent, logo |
| `brand-coral` | `#f15162` | Gradient start, highlights |
| `brand-orange` | `#f4705a` | Gradient end |

### Gradients

| Utility | Definition |
|---------|-----------|
| `bg-brand-gradient` | Coral → orange (125deg) — used on CTAs, buttons |
| `hero-gradient` | Dark navy → lighter purple (135deg) — used on hero & CTASection bg |

### Global CSS Classes (defined in `Layout.astro`)

| Class | Effect |
|-------|--------|
| `gradient-text` | Coral-to-orange gradient fill on text |
| `fade-up` | Entry animation, delay 0 |
| `fade-up-2` | Entry animation, delay 150ms |
| `fade-up-3` | Entry animation, delay 300ms |

---

## Key Constants

| Constant | Value |
|----------|-------|
| App signup URL | `https://app.pulsecro.com/auth/sign-up` |
| GTM container | `GTM-KC47NSHQ` |
| Support email | `support@pulsecro.com` |
| Base URL | `https://pulsecro.com` |
| Service areas | IN, SG, MY, PH, ID, US, GB |

---

## Sitemap Priority (from `astro.config.mjs`)

| Pattern | Priority | `changefreq` |
|---------|----------|-------------|
| `/` | 1.0 | daily |
| `/blog/` | 0.85 | daily |
| `/blog/*/` (posts) | 0.9 | weekly |
| `/plans-and-pricing/` | 0.85 | weekly |
| `/tools/` | 0.8 | monthly |
| `/tools/*/` | 0.75 | monthly |
| `/about-us/`, `/request-demo/` | 0.75 | monthly |
| `/privacy/`, `/terms/` | 0.3 | monthly |
| Tag archives | excluded | — |

---

## Structured Data (Schema.org) — always injected by `Layout.astro`

- **Organization** — name, URL, logo, contact (support@pulsecro.com), service areas
- **WebSite** — name, URL, description
- **SoftwareApplication** — category, features, offer pricing

Per-page extras passed via `structuredData` prop:
- **Article** — blog posts (title, dates, author, tags)
- **FAQPage** — blog posts with `faqs:` frontmatter, tool pages, pricing page
- **ItemList** — blog index listing
- **BreadcrumbList** — blog, tools, individual pages

---

## Blog Content Summary

| Metric | Count |
|--------|-------|
| Total published posts | 81 |
| Dated posts (April 2026) | 17 |
| Undated posts | 64 |
| Unique tags (approx.) | ~40 |
| Featured images | ~70 |

**Major tag groups:** `a-b-testing`, `cro`, `saas`, `ecommerce`, `india`, `singapore`, `startups`, `exit-intent`, `heatmaps`, `forms`, `analytics`, `ai`, `alternatives`, `fintech`, `edtech`

---

## Stats at a Glance

| Item | Count |
|------|-------|
| Pages | 15 |
| Components | 10 |
| Layouts | 2 |
| Blog posts | 81 |
| Free tools | 5 |
| Pricing tiers | 3 (Free / Pro $20 / Pro Plus $99) |
