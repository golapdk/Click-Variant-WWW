---
title: "How Long Should You Run an A/B Test? (With Real Numbers)"
description: "Stop guessing when to end your A/B test. Here's the exact formula for calculating test duration, with examples for India/SEA traffic levels."
pubDate: 2026-04-20
author: "PulseCRO Team"
tags: ["a/b testing", "cro", "test duration", "statistical significance"]
image: /blog/images/how-long-to-run-ab-test.webp
imageAlt: "How Long Should You Run an A/B Test? (With Real Numbers)"
faqs:
  - q: "How long should you run an A/B test?"
    a: "Run every test for a minimum of 14 days (2 full business cycles). Beyond that, the duration depends on your traffic and the minimum lift you want to detect. Use a sample size calculator before launch — if you need 10,000 visitors per variant and get 500 per day, your test runs 20 days. Never stop early because one variant looks better."
  - q: "What happens if I stop my A/B test too early?"
    a: "Stopping early inflates your false positive rate. If you stop at 95% confidence before hitting your planned sample size, your actual confidence level can be far lower than the dashboard shows. You'll ship a 'winner' that reverts to baseline or underperforms the control in the real world."
  - q: "Is 2 weeks always enough for an A/B test?"
    a: "Two weeks is a floor, not a ceiling. Two weeks captures one full business cycle and accounts for day-of-week variation. But if your sample size calculation says you need 30,000 visitors per variant and your page gets 500 visitors per day, your test needs to run for 60 days — not 14."
  - q: "How do you calculate the right sample size for an A/B test in India?"
    a: "Use your baseline conversion rate (typically 1.5–2% for Indian e-commerce), your minimum detectable effect (usually 10–15%), and your desired confidence level (95%). Plug into any sample size calculator. Indian conversion rates are lower than global averages, so you will typically need 30–50% more traffic than Western benchmarks suggest."
---

You launched an A/B test on your pricing page three days ago. Variant B is showing 22% more conversions. Your team is asking: can we just call it now and ship Variant B?

No. And here's exactly why — with the maths to back it up.

The test duration question is where most A/B testing programmes go wrong. Stop too early and you're making product decisions based on noise. Run too long and you're leaving money on the table. The right answer is calculable, not instinctual.

## The Minimum: Two Full Business Cycles (14 Days)

No matter what your traffic volume is, no matter how confident the dashboard looks on Day 3, run every test for at least 14 consecutive days.

The reason: weekly traffic patterns are real and consistent. B2B SaaS sees spikes on Tuesday through Thursday. Indian D2C brands see checkout conversion increase significantly on Sundays and around salary dates (1st and 15th of month). E-commerce sees mobile traffic surge on weekday evenings in India (7–10 PM IST) when people are commuting or relaxing.

A test that runs for 9 days might capture two Saturdays and miss both Tuesdays. Your "winner" could be capturing a day-of-week effect, not a real user preference.

14 days = 2 full 7-day cycles = the minimum to rule out weekday/weekend bias.

## Beyond the Minimum: Use a Sample Size Calculator

The 14-day minimum assumes you'll hit your required sample size within that period. If you won't — which is common for lower-traffic pages in India and SEA — your test duration is driven by sample size, not calendar time. For a deeper explanation of significance thresholds and the peeking problem, see our guide on [statistical significance in A/B testing](https://pulsecro.com/blog/statistical-significance-ab-testing/).

**The calculation:**

1. **Baseline conversion rate** — current conversion rate of the page you're testing
2. **Minimum detectable effect (MDE)** — smallest relative improvement that would actually matter to your business
3. **Statistical confidence** — typically 95% (meaning 5% chance of false positive)
4. **Power** — typically 80% (meaning 80% chance of detecting a real effect)

From these four inputs, you get: **visitors needed per variant**.

Divide by the number of visitors your page receives per day (divided by number of variants — usually 2 for a standard A/B test) and you have your test duration in days.

## The India/SEA Adjustment: Lower Conversion Rates Mean Longer Tests

This is the number most Indian teams get wrong. Many duration examples online assume US/EU e-commerce conversion rates. Indian e-commerce often converts lower — figures around 1.5–2% are commonly cited. That difference significantly changes the required sample size.

Here's an illustrative comparison (95% confidence, 80% power, two-sided):

| Scenario | Baseline | MDE | Confidence | Visitors/Variant | Daily Traffic (50/50) | Duration |
|----------|----------|-----|------------|------------------|-----------------------|---------|
| Higher-baseline example | 2.86% | 15% lift | 95% | ~25,400 | 500/day per variant | **~51 days** |
| India/SEA typical | 2.0% | 15% lift | 95% | ~36,700 | 500/day per variant | **~73 days** |
| India/SEA low-traffic | 1.5% | 15% lift | 95% | ~49,200 | 200/day per variant | **~246 days** |

The same test, on the same page, with a lower conversion rate and lower traffic, takes nearly 5x longer to reach significance. Teams that set 2-week test windows for all their tests and run on Indian traffic levels are systematically underpowering their experiments.

## Worked Example: A Bangalore SaaS Startup

Let's calculate the right test duration for a real scenario.

**Company:** Indian B2B SaaS, 40,000 monthly website visitors
**Page being tested:** Pricing page
**Baseline conversion rate:** 3.2% (trial signup from pricing page)
**MDE:** 10% relative lift (3.2% → 3.52%) — this is the minimum they'd ship
**Confidence:** 95%
**Power:** 80%

**Sample size needed per variant:** ~49,800 visitors
**Daily traffic to pricing page:** ~800 visitors (split 50/50 = 400 per variant per day)
**Test duration:** 49,800 ÷ 400 = **124.5 days → round to 126 days (18 weeks)**

They'd been planning to run the test for 2 weeks. At 2 weeks, they'd have about 5,600 visitors per variant — around 11% of the required sample. Any "winner" declared at 2 weeks would be badly underpowered and likely to be noise or an exaggerated effect — which is also a signal to test a bolder change with a larger MDE.

## Common Test Duration Mistakes and How to Fix Them

### "We hit 95% confidence on Day 5 — can we stop?"

No. Reaching 95% confidence before hitting your planned sample size is statistically invalid. Every time you check the results and make a stop/continue decision based on what you see, you're running what statisticians call a "sequential test" — and your actual confidence level is far lower than what the dashboard shows.

The fix: Set your sample size before launch. Only make a stop/continue decision once you've reached that number and your minimum test duration.

### "The test has been running for 3 months and never reached significance"

After 90 days with no significance, the effect you're looking for is either too small to detect at your current traffic level or doesn't exist. This is useful information. Close the test, document the insight ("H1 size change has no detectable effect at this traffic level"), and move on.

Don't keep running forever hoping significance will appear. After 90 days, you've collected enough data to know the effect is smaller than your MDE.

### "Different pages on our site have very different traffic — should we use the same duration for all?"

No. Calculate duration per test. Your homepage might get 5,000 visitors per day and reach significance in 5 days (plus the 14-day minimum). Your pricing page might get 200 visitors per day and need 45 days. Treat each experiment independently.

### "We split traffic 80/20 to protect the control — do we need more time?"

Yes. Uneven traffic splits increase the time to significance because your smaller variant cohort is the bottleneck. A 50/50 split is fastest. An 80/20 split on the same page would require roughly 50% longer to reach the same significance level. Use unequal splits only when you're testing something risky and need to protect most users from potential downside.

## When You Can Stop Early (Legitimately)

There are two valid reasons to stop an A/B test before reaching your planned sample size:

**1. The variant is causing measurable harm**
If conversion rate, revenue, error rate, or any core metric is significantly worse for the variant — not just directionally worse, but a meaningful absolute drop — stop the test. This is a product emergency, not a testing decision.

**2. An external event has contaminated the test**
If a major sale, a PR event, an algorithm update, a server outage, or a critical product change happened during your test, the data is uninterpretable. Stop the test, note the contamination, and rerun once conditions are stable.

Everything else — "Variant A looks like it's winning," "We want to ship something before the sprint ends," "The investor demo is Tuesday" — is not a valid reason to stop.

## Using PulseCRO's Duration Calculator

When you create a new experiment in PulseCRO, the sample size calculator is built into the experiment setup flow. Before you pick your traffic split, you enter:

- Your current conversion rate for the goal you're tracking
- The minimum improvement you want to be able to detect
- Your confidence level

PulseCRO tells you how many visitors per variant you need and — based on your page's recent traffic — estimates the calendar days to completion. You set this number as your test's "scheduled review date" and resist peeking until the dashboard pings you.

This removes the temptation to stop early. The experiment dashboard shows progress toward the required sample size, not just the current conversion rate comparison. It's the single feature that most reduces premature test endings among teams new to structured experimentation.

---

Calculate your test duration before you launch — [start at pulsecro.com](https://pulsecro.com) and run your first experiment with the built-in sample size calculator. Free on all plans.
