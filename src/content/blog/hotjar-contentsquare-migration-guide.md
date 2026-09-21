---
title: "Hotjar Contentsquare Migration: Your 30-Day Action Plan"
description: "Got your Hotjar Contentsquare migration notice? A step-by-step 30-day plan to audit, export, price your modules, and decide before the cutover."
pubDate: 2026-07-13
author: "Pulse CRO Team"
tags: ["heatmaps", "cro tools", "hotjar"]
faqs:
  - q: "Is Hotjar shutting down?"
    a: "Not exactly. Standalone Hotjar signups have closed, and the product has been split across three separately-billed Contentsquare modules: Experience Analytics, Voice of Customer, and Product Analytics. Existing customers are being migrated on roughly 30-day notices rolling through 2026."
  - q: "Will my Hotjar heatmap and recording data transfer to Contentsquare?"
    a: "Transfer terms vary by account, and historical data is not guaranteed to carry over in a form you can query later. Export your heatmap screenshots, key recordings, and survey CSVs before your cutover date — treat anything not exported as gone."
  - q: "What is the cheapest way to keep heatmaps and recordings after the migration?"
    a: "Microsoft Clarity offers free session recordings and heatmaps with no traffic cap. If you also run A/B tests, a tool like Pulse CRO combines heatmaps with testing at ₹1,856/month ($20), and pairs well with Clarity for recordings."
  - q: "How long do I have before I'm moved to Contentsquare?"
    a: "Migration emails have been going out with roughly 30 days' notice, and the waves are rolling through 2026. Your exact cutover date is in your notice email — put it in your calendar the day it arrives, because the export window closes with it."
---

The email arrives on a Tuesday, somewhere between a client escalation and your standup: *"Important changes to your Hotjar account."* You skim it once, then read it properly. Your Hotjar plan is being migrated to Contentsquare. You have roughly 30 days. The tool your team opens every morning to check heatmaps is about to become three separate products with three separate bills.

If that's you, this guide is your Hotjar Contentsquare migration action plan — what's actually changing, what to do in each week of your notice window, and how to decide whether to migrate, downsize, or switch before the clock runs out.

## What the Hotjar Contentsquare migration actually changes

Hotjar was acquired by Contentsquare back in 2021, but for years it kept running as a standalone product with its own simple pricing. That era is over. As of 2026:

- **You can no longer sign up for standalone Hotjar.** New customers are routed straight to Contentsquare.
- **The product has been split into three separately-billed modules:** Experience Analytics (heatmaps, session recordings), Voice of Customer (surveys, feedback widgets), and Product Analytics (funnels, journeys). Each module has its own Free, Growth, Pro, and Enterprise tier.
- **Existing Hotjar customers are being migrated on roughly 30-day notices**, in waves rolling through 2026.

The practical consequence: features you paid for as one bundle are now priced as up to three line items. If you used heatmaps, surveys, and funnels on a single Hotjar plan, replicating that setup means stacking three module subscriptions — each with its own tier and its own renewal.

The community reaction has been blunt. Forum threads describe it as a decision nobody asked for, and searches for "Hotjar alternatives 2026" are spiking. This isn't happening in isolation, either — VWO and AB Tasty merged under Everstone Capital in January 2026, and their roadmaps are expected to converge. We covered that wave in our [experimentation platform consolidation breakdown](https://pulsecro.com/blog/experimentation-platform-consolidation-2026/); the Hotjar-Contentsquare fold-in is the same story hitting the analytics side of the stack.

You can't stop the migration. What you control is the next 30 days. Here's how to spend them.

## Audit what you actually use (days 1–5)

Before you compare prices or shortlist alternatives, get an honest picture of your real usage — not what your plan includes, what your team actually opens.

Pull up your Hotjar dashboard and answer these:

1. **Heatmaps:** How many pages do you actively review? Most teams obsess over 3–5 money pages (pricing, signup, top landing pages) and ignore the rest.
2. **Session recordings:** When did someone last watch one to answer a real question, versus browsing them out of curiosity? Check the last 90 days.
3. **Surveys and feedback:** How many live surveys are collecting responses right now? How many responses last month?
4. **Funnels:** Are they duplicating what you already have in GA4?

Write the answers in a shared doc. This 30-minute exercise decides everything downstream: a team that only uses heatmaps on five pages has a very different (and much cheaper) set of options than a team running 12 live surveys with recording-based support triage.

A common finding at this stage: heatmaps and recordings feel like one feature but answer different questions. If your team blurs them together, our guide on [heatmaps vs session recordings](https://pulsecro.com/blog/heatmap-vs-session-recording/) is a useful 5-minute read before you decide what you're actually paying to keep.

## Export your data before the cutover (days 5–10)

Do this early, not on day 28. Data transfer terms vary by account, and you should treat anything not exported by your cutover date as gone.

Your export checklist:

- **Heatmap screenshots** for your key pages — desktop and mobile views. Hotjar lets you download heatmap images; grab your top 10 pages at minimum. These are your "before" baseline for whatever tool comes next.
- **Survey responses** as CSV. This is customer voice data you can never recreate — export every survey, even closed ones.
- **Key session recordings.** You can't bulk-export video, so screen-record the handful of sessions your team references in docs or tickets.
- **Funnel and conversion numbers.** Screenshot or export your funnel dashboards so you can validate that your replacement setup reports the same baseline.
- **Your tracking inventory:** every page with the Hotjar snippet, every event you push, every user attribute you send. This becomes your rebuild spec in step five.

Put the cutover date from your migration email in your team calendar with a reminder 7 days before. The single most expensive mistake in any forced migration is discovering on day 31 that the export button is gone.

## Price out your real module mix (days 10–15)

Now map your audit from step one onto Contentsquare's module structure and get a real number.

The trap here is anchoring on your old Hotjar bill. The question isn't "what did Hotjar cost?" — it's "what does *my usage* cost under per-module billing?" Work it out:

- Heatmaps + recordings → **Experience Analytics** (pick the tier matching your monthly session volume)
- Surveys + feedback widgets → **Voice of Customer**
- Funnels + journeys → **Product Analytics**

If you used all three areas, you're now comparing one old bill against three new ones. Even if each module's entry tier looks reasonable alone, stacking two or three modules at Growth tier routinely lands well above what a bundled Hotjar Business plan cost — and each module renews and upgrades independently, so the number drifts upward over time.

Get your actual quote in writing from your migration contact, per module, with the tier limits spelled out. Then put it next to two more numbers: what a downsized single-module setup costs, and what a switch costs. That three-column comparison is your decision table for the next step.

## Decide: migrate, downsize, or switch (days 15–20)

With your audit and your quote in hand, you have three honest options.

**Migrate everything** if you genuinely use all three modules daily, your team is trained on the interface, and the stacked quote fits your budget. Enterprise teams with deep Hotjar integration often land here — the switching cost exceeds the price increase.

**Downsize to one module** if your audit showed you're really a heatmaps-and-recordings team wearing a full-suite subscription. Keep Experience Analytics, drop the rest, and replace surveys with a lightweight standalone tool if you still need them. This is the quiet middle path most teams overlook.

**Switch** if the quote stings and your usage is concentrated. This is where the 30-day window is actually an opportunity: you were going to have to rebuild tracking anyway (see step five), so the marginal cost of rebuilding on a different tool is near zero. Two switches worth knowing:

- **Microsoft Clarity** — free session recordings and heatmaps with no traffic cap. If recordings are your must-keep feature, Clarity is the escape hatch, full stop. It's what we recommend for recordings even to our own customers, because we don't do session recording ourselves and we'd rather tell you that than pretend. (Clarity has its own quirks — see our note on [Clarity's data retention limits](https://pulsecro.com/blog/microsoft-clarity-data-retention-limit/) before you rely on it for historical analysis.)
- **Pulse CRO** — if your reason for watching heatmaps was to find and fix conversion problems, you eventually need to *test* the fixes. It combines click heatmaps with no-code A/B testing at ₹1,856/month ($20), one bill, no modules. Pair it with Clarity for free recordings and you've replaced a three-module stack with one paid tool and one free one.

## The India and SEA angle: module stacking vs rupee budgets

Per-module USD pricing hits differently when your budget is in rupees, ringgit, or baht.

Run the math for a typical Indian D2C or SaaS team that used Hotjar's mid-tier bundle. Stack Experience Analytics and Voice of Customer at Growth tier and you're plausibly looking at $80–150/month — roughly **₹7,000–₹13,000/month, or ₹84,000–₹1,56,000 a year** — for tooling that used to be one line item. For a team whose entire marketing software budget is ₹25,000/month, the migration email isn't an inconvenience; it's a forced re-evaluation.

Three moves that fit regional budgets:

1. **Take the free tier where it's genuinely good.** Microsoft Clarity's $0 recordings + heatmaps is the best free deal in this category, and it doesn't cap sessions.
2. **Pay in one predictable bill, not modules.** Pulse CRO's Pro plan is ₹1,856/month — about 1.5% of that ₹1,56,000 annual stack — and covers the heatmap-to-test loop that actually moves conversion rates.
3. **Redirect the difference into traffic or testing velocity.** ₹10,000/month saved on analytics tooling buys real ad spend in Indian CPCs.

This is also the third forced repricing event to hit India/SEA teams in eighteen months, after Hotjar's own price hikes — which we unpacked in our [Hotjar pricing increase guide](https://pulsecro.com/blog/hotjar-pricing-increase-2026/) — and VWO's pricing restructure. The pattern is clear: consolidated Western martech reprices for enterprise, and lean teams in growth markets get squeezed first. Owning a stack of cheap, single-purpose tools is increasingly the resilient position.

## Rebuild your tracking on the new setup (days 20–30)

Whichever path you chose, the final week is execution. Use the tracking inventory from your export step as the spec:

1. **Install the new snippet(s)** on every page that had Hotjar — via your tag manager, so the swap is one publish, not a code deploy.
2. **Recreate heatmaps on your money pages first.** Your top 5 pages from the audit, desktop and mobile.
3. **Re-point events and goals.** Signups, add-to-carts, form submits — verify each fires in the new tool before the old one goes dark.
4. **Run both in parallel for at least 7 days** if your cutover date allows. Compare session counts and click patterns; discrepancies above ~10% mean a snippet is missing somewhere.
5. **Rebuild surveys last** — they're the easiest to recreate and the least time-sensitive once responses are exported.
6. **Archive your exports** (heatmap screenshots, survey CSVs, baseline numbers) in a shared drive folder labeled with the cutover date.

Total rebuild time for a typical small team: one focused afternoon for the snippet and heatmaps, another for events and QA. It's genuinely less painful than the migration email makes it feel — the pain is in deciding, not in doing.

## The 30-day window is an opening you didn't ask for

Nobody wanted this email. But a forced migration is also the one moment when switching costs drop to nearly nothing: your data is exported, your tracking has to be rebuilt anyway, and your team is already re-learning a tool. The worst response is passively accepting the default migration and discovering the stacked module bill three renewals later.

Audit what you use, export everything, price your real mix, and make the decision on your terms — not the vendor's timeline.

One question that comes up constantly during these migrations: [is Hotjar still free in 2026?](/blog/is-hotjar-free-2026/) The short answer is that free tiers exist but one free Hotjar does not — the old single plan now spans products that are packaged and priced separately.

See where your visitors click before your Hotjar cutover — set up a free heatmap in minutes at [pulsecro.com](https://pulsecro.com).
