---
title: "VWO Free Plan Ended: What Replaced It and the Best Free A/B Testing Alternatives (2026)"
description: "VWO's free Starter plan (50K visitors/month) has been sunset. Only a 30-day trial is left. What to export, and which free A/B testing tools to use instead."
pubDate: 2026-07-03
updatedDate: 2026-12-08
author: "PulseCRO Team"
tags: ["vwo free plan discontinued", "vwo alternative", "free a/b testing tool", "vwo pricing", "cro"]
faqs:
  - q: "Does VWO still have a free plan?"
    a: "No. VWO's own blog post that launched the free plan now says \"The Starter Plan has been sunset.\" The free Starter plan covered up to 50,000 tested visitors a month. What remains is a 30-day free trial with no credit card. VWO is now part of Wingify (vwo.com redirects to wingify.com), and its pricing page lists Growth, Pro and Enterprise plans with no prices and a \"Schedule a Demo\" button (checked December 2026)."
  - q: "How is VWO priced now?"
    a: "Wingify's pricing page says pricing is custom and based on traffic: mostly monthly active users (MAU), and monthly tracked users (MTU) for behavior analytics. No prices are published; you get a quote through a demo (checked December 2026)."
  - q: "What is the best free alternative to VWO's Starter plan?"
    a: "It depends on who runs your tests. If developers do, GrowthBook is free (Starter cloud plan for up to 3 users, or self-hosted open source), but its visual editor is on paid plans only. If marketers do, PulseCRO's Free plan includes a visual editor for A/B tests, exit-intent popups and a heatmap, for 1 website and 10,000 events a month. Microsoft Clarity is free for heatmaps and session recordings but does not run A/B tests."
  - q: "Can I migrate my VWO test history to another tool?"
    a: "Not as live data. Visitor bucketing and conversion tracking are specific to each platform. Before you lose access, export each completed test report (winner, lift, confidence, dates, screenshots of variants), and write down your goals and targeting rules. You will rebuild the setup in the new tool, but you keep the record of what won and why."
seoTitle: "VWO Free Plan (2026): Ended. Free Alternatives That Work"
---

**No, VWO no longer has a free plan.** VWO's free Starter plan (up to 50,000 tested visitors a month) has been sunset; new users get a 30-day free trial, then a paid plan quoted through a demo. Free options that still exist: **PulseCRO Free** (visual A/B tests, exit-intent popups, a heatmap), **GrowthBook** (free open-source or 3-user cloud plan, best for developers) and **Microsoft Clarity** (free heatmaps and recordings, no A/B tests).

## What changed at VWO

All checked on VWO's own sites in December 2026:

1. **The free Starter plan is gone.** VWO's [post announcing the free plan](https://wingify.com/blog/launching-a-free-plan-of-vwo-testing-a-better-google-optimize) now carries the note: "The Starter Plan has been sunset." It also says the 30-day free trial is still available.
2. **VWO is now Wingify.** vwo.com redirects to wingify.com, and the Wingify homepage describes the VWO and AB Tasty merger.
3. **No public prices.** The [pricing page](https://wingify.com/pricing/) lists Growth, Pro and Enterprise with "Schedule a Demo" buttons and no prices. Its FAQ says pricing is custom, based on monthly active users (MAU), or monthly tracked users (MTU) for behavior analytics. More on that model in our [MTU billing guide](/blog/vwo-mtu-billing-guide).

None of this makes VWO a bad product. It has a mature visual editor, personalization, feature flags and behavior analytics in one platform. It is now sold the way enterprise software is sold, which leaves small teams that relied on the free tier looking elsewhere.

## Before you leave: export your data

Do this while your VWO login still works:

- **Export every completed test report**: winning variant, lift, confidence, run dates, sample size. Save screenshots of the variants too.
- **Write down goals and audiences**: how each conversion goal was defined and what targeting you used.
- **Copy your test backlog**: queued ideas don't export anywhere.

No tool can import another tool's test data, but the record of what won and why is worth keeping.

## Free alternatives in 2026, by team type

### If a marketer runs your tests: PulseCRO (Free plan)

PulseCRO's Free plan covers what most teams used VWO Starter for:

- **A/B tests with a visual editor**, no developer needed for page changes
- **Results** showing conversion rate per version with a range, the probability each version is best, and a "not enough data yet" warning. A deploy-winner button unlocks at 95%.
- **Exit-intent popups** on every plan, including Free
- **A click and scroll heatmap**, with dead and rage clicks
- **One snippet** that works on WordPress, Shopify, Webflow, Wix or custom code, or through Google Tag Manager

![The New experience drawer in PulseCRO with "Test a change to a page" selected (PulseCRO, demo data)](/help/images/run-an-ab-test-1.webp)

The limits: Free is 1 website, 1 live experience plus 1 heatmap, 10,000 events a month and 1 team member, with no card needed. Pro is **$20/month (₹1,856)** for 5 websites, 20 live experiences, 200,000 events, redirect tests, audience targeting and all four popup triggers, with a 14-day free trial. PulseCRO has no session recordings. Step-by-step: [run an A/B test](/help/run-an-ab-test/).

### If developers run your tests: GrowthBook

GrowthBook is free in two ways (checked December 2026): the **cloud Starter plan** (up to 3 users, 1 project, unlimited experiments and traffic) or the **self-hosted open-source** version. It is strong on feature flags and experiment analysis. The catch for marketers: its visual editor is only on the paid Pro ($40 per seat/month) and Enterprise plans, so on the free plans most tests are code changes. ([GrowthBook pricing](https://www.growthbook.io/pricing))

### If you only need behavior insight: Microsoft Clarity

[Clarity](https://clarity.microsoft.com/) is free and gives you heatmaps and session recordings. It does not run A/B tests, so pair it with a testing tool ([Clarity + PulseCRO](/blog/microsoft-clarity-pulse-cro-integration-2026)) rather than treating it as a VWO replacement. See also [Clarity vs Hotjar](/blog/microsoft-clarity-vs-hotjar-2026).

### Paid options worth knowing

- **Convert.com**: no free plan; Growth starts at $299/month billed annually ($399 monthly), with a 15-day free trial (checked December 2026).
- **Optimizely**: custom quotes only, no public prices (checked December 2026).
- **AB Tasty**: now part of Wingify alongside VWO.
- **Google Optimize**: shut down in 2023. If an old guide sent you here, that option is gone.

Our [free CRO tools roundup for India](/blog/best-free-cro-tools-india-2026) and [India CRO tools comparison](/blog/cro-tools-comparison-india-2026) cover the wider stack.

## Rebuilding your first test

1. **Start with the test whose winner is live.** Rebuild it in the new tool. It doubles as a check that tracking works.
2. **Check whether a test can finish.** Before relaunching a paused test, put your traffic into a [sample size calculator](/tools/sample-size-calculator/) to see how long it needs.
3. **Record a new baseline.** Tools count conversions slightly differently, so note week-one conversion rates in the new tool before comparing anything to your VWO history.

## Bottom line

VWO's free plan is gone and its pricing is now demo-only. Export your test history, then pick the free tool that fits who runs your tests: PulseCRO for marketers, GrowthBook for developers, Clarity for watching behavior.
