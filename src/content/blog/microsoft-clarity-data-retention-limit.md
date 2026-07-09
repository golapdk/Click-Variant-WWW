---
title: "Microsoft Clarity Data Retention Limit: What to Know (2026)"
description: "Microsoft Clarity's data retention limit is about 30 days. What expires, a monthly export workflow to keep key insights, and when Hotjar's 365 days wins."
pubDate: 2026-07-09
author: "PulseCRO Team"
tags: ["microsoft clarity", "data retention", "session recordings", "heatmaps", "cro tools"]
faqs:
  - q: "How long does Microsoft Clarity keep recordings and heatmap data?"
    a: "About 30 days. Clarity is free with unlimited session recordings and unlimited heatmaps, but the data behind them is retained for roughly a month and then expires. There is no paid tier that extends it — the window is the same for every account, because there is no paid tier at all. That makes Clarity excellent for continuous monitoring of recent behavior and unsuitable as a long-term archive. If you'll need a specific recording or heatmap months from now, save it yourself — screenshots and a findings log — before the window closes. Hotjar, by contrast, retains data for 365 days on paid plans, which is its main retention advantage."
  - q: "How do I save Microsoft Clarity data before it expires?"
    a: "Adopt a monthly export ritual. Once a month, screenshot the heatmaps for a fixed set of key pages — homepage, pricing, checkout — so you build a longitudinal series Clarity itself can't show you. Save the handful of recordings that shaped real decisions, capturing the key moments alongside the decision they informed. Most importantly, keep a findings log with the date, page, observation, and action taken: the insight outlives the recording. Clarity also offers export options that can feed your own dashboards, where retention is under your control. Half an hour a month covers all four steps."
  - q: "Is Hotjar's 365-day retention worth paying for?"
    a: "For two groups, yes. Teams with long research cycles — quarterly or half-year UX studies that need original session playback months later — and teams with compliance or archival requirements that a 30-day window structurally can't meet. Hotjar keeps data for 365 days on paid plans, and that retention is its main advantage over Clarity. Budget accurately, though: post-Contentsquare, Hotjar is three separately billed modules with paid plans starting at €39/month, and the free plan is capped at 35 recordings per day, so it can't serve as the archive tier. For everyone else, a monthly export habit plus converting observations into A/B tests within the window covers the gap for free."
---

Six weeks ago your team shipped a new checkout flow. Today a stakeholder asks how mobile users behaved at the old payment step — and the recording you need is gone. If that scenario stings, you have met the **Microsoft Clarity data retention limit**: the one genuine weakness in a tool we otherwise recommend constantly. Clarity is free, with unlimited heatmaps and unlimited session recordings — and the data it collects is retained for roughly **30 days**. Here is exactly what expires, what a sensible workaround looks like, and the honest cases where 30 days is not enough.

## What the Clarity data retention limit actually is

Clarity's pricing model is the simplest in analytics: everything is free, nothing is metered. The trade-off is time. Data is kept for about 30 days, and there is no paid tier to extend it — the window is the same for every account.

Compare that with Hotjar, its closest rival:

| Factor | Microsoft Clarity | Hotjar (2026) |
|--------|-------------------|---------------|
| **Price** | Free | Three separately billed modules; paid entry from **€39/month** |
| **Volume limits** | Unlimited heatmaps and recordings | Free plan capped at **35 recordings/day** |
| **Data retention** | ~**30 days** | **365 days** on paid plans |
| **Buying longer retention** | Not possible at any price | The main thing your money buys |

That last row is the whole comparison in miniature. Hotjar's 365-day retention on paid plans is its main remaining advantage — the [full Clarity vs Hotjar comparison](https://pulsecro.com/blog/microsoft-clarity-vs-hotjar-2026/) covers the rest. For everything recent, Clarity wins on price and volume. For anything old, Clarity simply doesn't have it.

## What expires — and what losing it costs you

Two kinds of artifacts age out:

**Session recordings.** The individual playback — the rage-click on a dead button, the hesitation at the address form — disappears once the window closes. If a recording justified a decision and you didn't save evidence, that decision now rests on memory.

**Heatmap data.** Aggregated click and scroll behavior is built from the same expiring data. You cannot pull up "how did the pricing page perform in March" in July; if you didn't capture it in March, that view is gone.

The practical costs show up in three places:

1. **Before/after comparisons.** A redesign evaluated more than a month after the baseline period has no baseline left to compare against.
2. **Seasonal patterns.** Festive-season behavior — the traffic that matters most for Indian D2C — can't be re-examined when planning next year's campaign.
3. **Stakeholder evidence.** "Show me the recording" only works for the last 30 days. After that, you're arguing from notes.

Which artifact deserves preserving depends on the job — the [heatmap vs session recording breakdown](https://pulsecro.com/blog/heatmap-vs-session-recording/) covers which format answers which question.

## The monthly export discipline

The workaround is not a tool; it's a calendar entry. Once a month, before the window closes on the period you care about, spend 30 minutes:

1. **Screenshot the heatmaps that matter.** Pick a fixed set of pages — homepage, pricing, checkout, top landing pages — and capture the same set every month. Twelve months of screenshots is a longitudinal record Clarity itself will never show you.
2. **Save the recordings behind decisions.** Not all of them — the handful that shaped a conclusion. Capture the key moments and store them next to the decision they informed.
3. **Keep a findings log.** Date, page, observation, hypothesis, action taken. This is the highest-value artifact of the three, because the insight outlives the recording: "users abandon at the address field" stays true and useful long after the session that showed it has expired.
4. **Push ongoing numbers into your own dashboards.** Clarity offers export options that can feed your reporting, where retention is under your control. Keep it lean: track the handful of metrics you actually review, not everything.

The discipline costs half an hour a month. The alternative is the six-weeks-ago scenario at the top of this post.

## Experiments outlive recordings: make the insight permanent

Here's the reframe that makes the 30-day limit matter far less: **passive analytics data expires; experiment results don't.**

A Clarity recording of users hesitating at a long form is an observation with a 30-day shelf life. An A/B test showing that the shortened form lifted completions is a conclusion — permanent knowledge about your audience. Once the test has run, nobody needs the original recording again; it did its job the moment it produced the hypothesis.

That's the division of labour: Clarity for watching, an experimentation tool for proving. In Pulse CRO, experiment history and statistical significance results persist indefinitely on every plan — including the free plan, which covers visual A/B tests, heatmap experiments, and full significance reporting. Pro is **$20/month (₹1,856) flat**, with no traffic metering. The [Clarity + Pulse CRO integration guide](https://pulsecro.com/blog/microsoft-clarity-pulse-cro-integration-2026/) shows the full loop: watch in Clarity, prove it with a test, keep the conclusion forever.

Treat the retention window as a monthly deadline: every notable Clarity observation either becomes a test hypothesis or a findings-log entry before it expires. Run that loop consistently and the 30-day limit stops being a wall and starts being a cadence.

## When 30 days genuinely isn't enough

Honesty requires naming the cases the workarounds don't cover:

- **Long research cycles.** UX teams running quarterly or half-year studies who need to re-watch original sessions months later — summaries and screenshots aren't a substitute for raw playback.
- **Compliance or archival requirements.** If policy requires retaining raw behavioral records, a 30-day window is a structural mismatch, full stop.

In those cases, Hotjar's 365-day retention on paid plans is the right buy — it is precisely what the subscription is for. Go in with clear eyes on the bill: post-Contentsquare, Hotjar is three separately billed modules with paid plans from €39/month, and the free plan's 35-recordings-a-day cap rules it out as the archive tier — the [Hotjar pricing breakdown](https://pulsecro.com/blog/hotjar-pricing-increase-2026/) has the details. Paying for retention you demonstrably need is good procurement. Paying for it "just in case," when a monthly export ritual would do, is how tool budgets bloat.

## The takeaway

Clarity's retention limit is real, but it's a constraint you can design around, not a reason to skip the category's best free behavior analytics tool. Screenshot monthly, log findings, and — most important — convert observations into experiments while the data is live, because tested conclusions never expire. This month's Clarity data has about 30 days to live: pick its sharpest observation and turn it into an A/B test whose result is permanent, free at [pulsecro.com](https://pulsecro.com).
