---
title: "Microsoft Clarity Data Retention: 30-Day Recordings, 9-Month Heatmaps"
seoTitle: "Microsoft Clarity Data Retention: How Long Data Is Kept"
description: "Clarity keeps session recordings for 30 days and heatmaps for 9 months. Favorited or labeled recordings last 9 months. What expires and how to keep it."
pubDate: 2026-07-09
updatedDate: 2026-12-08
author: "PulseCRO Team"
tags: ["microsoft clarity", "data retention", "session recordings", "heatmaps", "cro tools"]
faqs:
  - q: "How long does Microsoft Clarity keep recordings and heatmap data?"
    a: "According to Microsoft's Clarity documentation (checked December 2026), session recordings (playback data) are kept for 30 days. Heatmap and click data is kept for 9 months. Recordings you favorite or label are kept for 9 months. After 30 days Clarity also keeps a random sample of recordings (1% or 10 per day, whichever is higher) for up to 9 months. Data is deleted after the retention period, including backups, and cannot be recovered. Clarity is free and there is no paid plan to extend these limits."
  - q: "How do I keep a Microsoft Clarity recording for longer than 30 days?"
    a: "Favorite it or add a label to it within 30 days. Favorited and labeled recordings are kept for 9 months instead of 30 days. Clarity does not let you download individual recordings, so for anything you need beyond 9 months, write down what the recording showed in a findings log (date, page, what happened, what you decided) and take screenshots of the key moments."
  - q: "Can I export Microsoft Clarity data?"
    a: "Partly. Clarity has a download option for dashboard and heatmap data, and a Data Export API that returns up to the last 3 days of dashboard metrics, limited to 10 requests per project per day. Individual recordings cannot be downloaded. If you want a long-term record, download your key heatmaps regularly and keep your own notes."
---

**Microsoft Clarity keeps session recordings for 30 days and heatmap data for 9 months.** Recordings you favorite or label are kept for 9 months too, and after 30 days Clarity also keeps a random sample of recordings (1% or 10 a day, whichever is higher) for up to 9 months. After that the data is deleted, including backups, and can't be recovered. Clarity is free with no paid tier, so these limits are the same for every account (all from [Microsoft's Clarity docs](https://learn.microsoft.com/en-us/clarity/setup-and-installation/data-retention), checked December 2026).

Clarity is a good free tool, and for most sites these limits are fine. The one that catches people out is the 30-day window on recordings. Here is what expires, how to keep what matters, and what to do when you need longer.

## Clarity data retention at a glance

| Data | How long Clarity keeps it |
|------|---------------------------|
| Session recordings (playback) | **30 days** |
| Favorited or labeled recordings | **9 months** |
| Random sample of older recordings (1% or 10/day, whichever is higher) | Up to **9 months** |
| Heatmaps and click data | **9 months** |
| Price | Free, no traffic limits, no paid plan |

Source: Microsoft Learn, [Data retention](https://learn.microsoft.com/en-us/clarity/setup-and-installation/data-retention) and [Recordings overview](https://learn.microsoft.com/en-us/clarity/session-recordings/recordings-overview) (checked December 2026).

## What expires, and what it costs you

**Recordings after 30 days.** Unless you favorited or labeled it, or it happened to land in the random sample, the recording of a specific session is gone after 30 days. If a recording justified a decision and you didn't keep it, that decision now rests on memory.

**Heatmaps after 9 months.** Heatmaps last much longer, but not forever. You can compare this month with last spring; you can't compare this festive season with the one two years ago.

Where this hurts:

1. **Before/after comparisons.** If you redesign a page and want to rewatch sessions from the old version more than a month later, they are gone unless you favorited them.
2. **Seasonal patterns.** Festive-season behavior, often the traffic that matters most for Indian D2C, needs to be saved if you want it for next year's planning beyond 9 months.
3. **Showing evidence.** "Show me the recording" only works for 30 days unless someone saved it.

Which format answers which question is covered in [heatmaps vs session recordings](https://pulsecro.com/blog/heatmap-vs-session-recording/).

## How to keep what matters

A 20-minute monthly routine covers it:

1. **Favorite or label important recordings within 30 days.** This is the simplest fix: it moves a recording from 30 days to 9 months. Clarity does not let you download individual recordings, so this is the only way to keep one inside Clarity.
2. **Download your key heatmaps.** Pick a fixed set of pages (homepage, pricing, checkout, top landing pages) and save them each month using Clarity's download option. After a year you have a record Clarity itself won't hold past 9 months.
3. **Keep a findings log.** Date, page, what you saw, what you decided. This lasts longest, because "users drop off at the address field" stays useful long after the recording that showed it is deleted.
4. **Pull numbers into your own reports if you need them.** Clarity's [Data Export API](https://learn.microsoft.com/en-us/clarity/setup-and-installation/clarity-data-export-api) returns the last 1 to 3 days of dashboard metrics, with 10 requests per project per day. It suits a small daily job, not a bulk backup.

## Turn observations into tests before they expire

A recording of users hesitating at a long form is an observation. An A/B test that shows a shorter form gets more completions is a result you can act on, and you no longer need the original recording once the test has run.

So use the 30-day window as a deadline: each notable Clarity observation either becomes a test idea or a line in your findings log before it expires.

PulseCRO is one way to run those tests. It doesn't do session recordings, so it doesn't replace Clarity; it's for the testing step. The free plan includes A/B tests with a visual editor, and results show the conversion rate per version with a range, the probability each version is best, and a "not enough data yet" warning. Pro is $20/month (₹1,856) if you need more websites or live experiences. Here's how to [run an A/B test](/help/run-an-ab-test/), and the [Clarity + PulseCRO guide](https://pulsecro.com/blog/microsoft-clarity-pulse-cro-integration-2026/) shows the full loop.

![A/B test results report showing conversion rate per version (PulseCRO, demo data)](/help/images/reading-your-results-1.webp)

## When Clarity's limits aren't enough

The routine above doesn't cover:

- **Long research projects** where you need to rewatch many original sessions more than 9 months later. Favorites help, but you have to pick them in advance.
- **Compliance or archive rules** that require keeping raw behavior records for a set period. Clarity's retention is fixed and can't be extended.

If that's you, you'll need a paid tool with a longer retention option. Note that Hotjar, the usual alternative, now says it is part of Contentsquare and no longer accepts new accounts. On [Contentsquare's pricing page](https://contentsquare.com/pricing/) (checked December 2026), the free plan includes 1 month of data and session replay access; the Growth plan, from $39/month, includes 13 months of data access and 2 months of session replay; higher plans offer replay access of up to 24 months at custom prices. Check retention for the specific plan before you buy. For more on how Clarity compares, see [Clarity vs Hotjar](https://pulsecro.com/blog/microsoft-clarity-vs-hotjar-2026/).

For most teams, though, Clarity's free retention plus favoriting the recordings that matter is enough.
