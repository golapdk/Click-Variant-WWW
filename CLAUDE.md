# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this project is

Marketing website for **PulseCRO** (`https://pulsecro.com`) — a no-code CRO platform offering A/B testing, exit-intent popups, lead forms, and click heatmaps. The site is a static Astro build with a content-heavy blog targeting SEO.

## Commands

```bash
npm run dev      # local dev server (http://localhost:4321)
npm run build    # production build → dist/
npm run preview  # preview the built dist/ locally
```

No linter or test runner is configured.

## Architecture

**Framework:** Astro 4 (static site generation, no JS framework)  
**Styling:** Tailwind CSS 3 + `@tailwindcss/typography` for blog prose  
**Content:** Astro Content Collections (`src/content/blog/`) — new Markdown files with Zod-validated frontmatter; all legacy posts are preserved outside the publishing pipeline in `archive/blog-legacy/`

**Font:** Inter Variable, self-hosted and preloaded (no external font requests)

### Key structure

```
src/
  layouts/Layout.astro        # Single base layout — handles all <head> SEO, OG, JSON-LD
  components/                 # Section-level Astro components (Navbar, Footer, Hero, etc.)
  pages/
    index.astro               # Homepage (assembles section components)
    blog/
      index.astro             # Blog listing (featured post + card grid, tag filter bar)
      [slug].astro            # Dynamic post page (static paths from content collection)
      tag/[tag].astro         # Tag filtered listing
  content/
    config.ts                 # Zod schema for blog collection
    blog/*.md                 # Blog posts (Markdown with frontmatter)
  utils/tags.ts               # tagToSlug / slugToLabel helpers
public/
  blog/images/                # New post hero images (legacy images are in archive/blog-legacy/public/images/)
```

`archive/blog-legacy/` preserves all 220 legacy Markdown posts and 272 public blog assets, plus a SHA-256 manifest. It is not part of the content collection or public build.

### Layout.astro props

Every page passes these to `<Layout>`:
- `title` — appended with `" | PulseCRO"` automatically
- `description` — used for meta description and OG
- `canonicalPath` — e.g. `"/blog/my-post/"` (always trailing slash)
- `ogImage` — path or full URL; defaults to `/og-image.svg`
- `structuredData` — JSON-LD object or array; merged with org/website schemas always injected
- `ogType` / `ogArticle` — for blog posts use `ogType="article"` with `ogArticle` times/tags

### Blog post frontmatter schema

```yaml
title: string          # required
description: string    # required
pubDate: date          # required (YYYY-MM-DD)
updatedDate: date      # optional
author: string         # default "PulseCRO Team"
tags: string[]         # default []
image: string          # optional, e.g. /blog/images/filename.jpg
imageAlt: string       # optional
draft: boolean         # default false; draft posts excluded from build
faqs:                  # optional; generates FAQPage JSON-LD on the post
  - q: string
    a: string
```

Posts with `draft: true` are excluded from all collection queries via `({ data }) => !data.draft`.

## Conventions

- **Trailing slashes on all internal URLs** — `canonicalPath`, `href` values, and `getStaticPaths` slugs all use trailing slash format.
- **Brand colours** are defined in `tailwind.config.mjs` as `brand-navy`, `brand-purple`, `brand-coral`, `brand-orange`. Use these instead of raw hex values in components.
- **`bg-brand-gradient`** and **`hero-gradient`** are custom `backgroundImage` utilities defined in Tailwind config — use them for CTA and hero sections.
- **`gradient-text`** is a global CSS class in `Layout.astro` for the coral-to-orange gradient text effect.
- **`fade-up` / `fade-up-2` / `fade-up-3`** are global animation utility classes (staggered entry animations).
- Tag slugs are derived via `tagToSlug()` from `src/utils/tags.ts` — strip slashes, lowercase, non-alphanumeric → hyphen. Always use this helper when linking to tag pages.
- Sitemap priority and `changefreq` are configured per URL pattern in `astro.config.mjs`. Update there when adding new page types.
- GTM container ID: `GTM-KC47NSHQ` — embedded inline in `Layout.astro`.
- App signup link: `https://app.pulsecro.com/auth/sign-up` — used consistently in CTA sections across the site.
