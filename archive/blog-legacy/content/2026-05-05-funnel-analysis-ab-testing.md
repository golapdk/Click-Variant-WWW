---
title: "How to Use Funnel Analysis with A/B Testing (and Why Most Teams Get the Order Wrong)"
description: "Funnel analysis tells you where users drop off. A/B testing tells you what to do about it. Learn how to combine both to find and fix your biggest conversion leaks."
pubDate: 2026-05-05
author: "PulseCRO Team"
tags: ["funnel analysis", "a/b testing", "conversion rate optimisation", "cro tools", "funnel optimization"]
image: /blog/images/funnel-analysis-ab-testing.webp
imageAlt: "How to combine funnel analysis with A/B testing for conversion optimisation"
faqs:
  - q: "What is funnel analysis in CRO?"
    a: "Funnel analysis tracks how users move through a sequence of steps toward a goal — for example, landing page → pricing page → sign-up form → payment. It shows the conversion rate at each step and identifies where the biggest drop-offs occur. In CRO, funnel analysis is used to prioritise which step to A/B test first."
  - q: "What is the difference between funnel analysis and A/B testing?"
    a: "Funnel analysis is diagnostic — it tells you where users are dropping off in your conversion flow. A/B testing is prescriptive — it tests whether a specific change improves the conversion rate at a specific step. You use funnel analysis to identify which step to test, and A/B testing to determine which change works. They are sequential, not interchangeable."
  - q: "Should I run A/B tests before or after funnel analysis?"
    a: "Funnel analysis should come first. Without knowing where your biggest drop-off is, A/B testing is a guess. Teams that skip funnel analysis often test low-leverage pages (like button colours on the homepage) while ignoring the step where 70% of users are leaving. Run funnel analysis first, identify the highest-drop step, then test solutions to that specific drop-off."
  - q: "How does Pulse CRO's funnel analysis work?"
    a: "Pulse CRO's funnel analysis (available on Pro plans) lets you define a sequence of pages or events and measures conversion rates at each step. You can run A/B tests directly on the pages where drop-off is highest and measure whether your variations improve the funnel conversion rate, not just page-level metrics."
  - q: "What are the most common funnel drop-off points for SaaS and D2C teams?"
    a: "For SaaS, the big drops are usually landing page → pricing page, pricing page → sign-up, and sign-up → first meaningful action. For D2C, most visitors leave between product page and add to cart, and many more abandon between cart, checkout and payment. Exact rates vary widely, so measure your own funnel. The highest-leverage A/B tests target the step with the largest absolute drop-off, not just the worst percentage."
seoTitle: "Funnel Analysis with A/B Testing: The Right Order"
---

Most teams run A/B tests in the wrong order.

They test the homepage headline because it is visible and the CEO mentioned it. They test a CTA button colour because it is quick. They run experiments on the blog because it is easy to access in the CMS.

Meanwhile, most of their sign-up flow visitors are leaving at the pricing page and nobody has run a single test there.

Funnel analysis exists to prevent this. It is the diagnostic tool that tells you where to point A/B testing — which is the prescription tool. When you use them in the wrong order, you get precise measurements of the wrong thing.

---

## What Funnel Analysis Actually Tells You

A conversion funnel is a sequence of steps users must complete to reach your goal. For a SaaS product, a typical top-level funnel looks like:

```
Google Ad → Landing Page → Pricing Page → Sign-Up Form → Email Confirmation → First Login
```

Funnel analysis measures the conversion rate at each step — and more importantly, identifies where the largest percentage of users drops off.

A typical result might look like:

| Step | Users | Drop-Off | Conversion |
|------|-------|----------|------------|
| Google Ad → Landing Page | 10,000 | — | 100% |
| Landing Page → Pricing Page | 4,200 | 5,800 (58%) | 42% |
| Pricing Page → Sign-Up Form | 1,800 | 2,400 (57%) | 43% |
| Sign-Up Form → Email Confirmed | 1,400 | 400 (22%) | 78% |
| Email → First Login | 980 | 420 (30%) | 70% |

This funnel tells you something specific: **the landing-page-to-pricing-page transition** and **the pricing-page-to-sign-up transition** are both major drop-offs, each losing roughly 2,400 users. The sign-up form itself converts well (78%). The email confirmation flow loses some users but is not your primary problem.

Without this data, a team might spend weeks A/B testing the sign-up form — optimising something that already converts at 78% — while the real problem (the pricing page) goes untested.

---

## The Right Sequence: Diagnose Before Testing

Here is the framework for combining funnel analysis and A/B testing effectively:

### Step 1: Map your primary funnel

Identify the 4–6 steps that define your core conversion path. For SaaS, this is usually: traffic source → landing page → pricing/feature page → sign-up → first value moment (activation).

For D2C, it is typically: traffic source → product page → cart → checkout initiation → payment → order confirmation.

Do not try to map every possible user path at this stage. Start with the linear path that represents your primary acquisition flow.

### Step 2: Measure drop-off at each step

Run your funnel analysis for a minimum of 14 days to capture representative traffic patterns (weekday/weekend cycles, traffic source variation). If you have less than 500 visitors per step, extend to 30 days.

Look for two numbers:
- **Drop-off percentage:** What fraction of users leave at this step?
- **Absolute drop-off volume:** How many users leave at this step?

The highest-leverage test targets the step with the largest **absolute** drop-off, not always the worst percentage. A step that converts 42% (58% drop-off) with 5,000 users losing is more valuable to fix than a step that converts 10% (90% drop-off) with 50 users losing.

### Step 3: Diagnose why users drop off at the critical step

Before testing, form a hypothesis. Qualitative signals help here:
- **Heatmaps:** Where are users clicking on the drop-off page? Are they ignoring your CTA?
- **Session recordings:** Are users scrolling past the key section? Are they getting confused at a specific element?
- **User research:** Have you asked 5 users who left at the pricing page why they did not sign up?

A hypothesis grounded in qualitative data produces better A/B tests than guessing. "The pricing page conversion is low because users cannot immediately compare plans side-by-side" is testable. "The pricing page might be the problem" is not.

### Step 4: Design your A/B test around the specific drop-off hypothesis

Your test should directly address the hypothesis. Examples:

| Drop-Off Hypothesis | A/B Test Idea |
|--------------------|---------------|
| Users can't compare pricing plans easily | Test: add a side-by-side feature comparison table |
| CTA is below the fold | Test: move CTA above the fold + sticky CTA bar |
| Price anchoring is wrong | Test: lead with Pro Plus, then Pro as "most popular" |
| Trust is missing at checkout | Test: add security badges and review count near payment button |
| Form is too long | Test: reduce fields from 7 to 3 |

### Step 5: Measure the impact on funnel conversion, not just page metrics

This is the step most teams miss. They measure whether their A/B test improved the metric on the specific page they tested (e.g., "click-through rate on the pricing page CTA increased 18%"). But the real question is: did the funnel conversion rate improve?

An 18% click-through improvement on the pricing page CTA is meaningful only if more people actually complete sign-up. If you drive them to a confusing sign-up form that is now your constraint, the CTA improvement translates to nothing in final conversions.

Configure your A/B test to measure the downstream conversion, not just the immediate step. In Pulse CRO, you can set any downstream page view or event as your conversion goal — not just the immediate next step.

---

## Common Funnel Mistakes That A/B Testing Cannot Fix

A/B testing is powerful, but it cannot fix structural funnel problems. Knowing the difference saves weeks of wasted experiments.

**Mistake 1: Testing variations when the page is fundamentally broken**

If 85% of users leave your pricing page without scrolling below the fold, no amount of button colour or headline testing will fix this. You have a structural problem — users are not getting to the content at all. The fix is a page redesign, not an A/B test. Run heatmap analysis first to rule out structural problems.

**Mistake 2: Testing before you have statistical power**

If your funnel step gets 200 users per week, running a two-week A/B test gives you 400 total users across two variations. At this volume, most meaningful conversion differences (5–10%) will not reach statistical significance. Use a [sample size calculator](/tools/sample-size-calculator/) before launching — know how long your test needs to run before you start.

**Mistake 3: Ignoring the upstream quality problem**

If your landing page converts at 42% but your bounce rate is 75% in the first 3 seconds, you may have a traffic quality problem — you are sending the wrong audience to an otherwise good page. Funnel analysis by traffic source (organic vs paid vs email) reveals this. A/B testing a page with bad traffic is optimising the wrong variable.

---

## Funnel Analysis in Pulse CRO (Pro)

Pulse CRO's funnel analysis is available on Pro plans ($20/month). You define your funnel as a sequence of page URLs or events, and Pulse CRO measures the conversion rate at each step. You can also view funnel conversion rates segmented by A/B test variation — so you see whether your test improved not just the immediate page metric but the full funnel.

Setup takes about 10 minutes:
1. Go to Funnel Analysis in your Pulse CRO dashboard
2. Add each step as a URL or event
3. Set the date range and minimum session count
4. View the waterfall report showing drop-off at each step

You can then create an A/B experiment directly from the funnel step with the highest drop-off — the interface connects diagnosis to action in the same workflow.

---

## The One-Page Summary

1. **Map your funnel** — identify 4–6 steps in your core conversion path
2. **Measure drop-off** — run funnel analysis for 14–30 days
3. **Find your biggest leak** — largest absolute drop-off, not just worst percentage
4. **Form a hypothesis** — use heatmaps and qualitative data to understand why users leave
5. **Run your A/B test** — test one specific change that addresses the hypothesis
6. **Measure funnel impact** — track downstream conversion, not just page-level metrics

Funnel analysis is the map. A/B testing is the route. You need the map first.

[Set up funnel analysis in Pulse CRO](https://app.pulsecro.com/auth/sign-up) — Pro plan includes full funnel reporting alongside your A/B tests.
