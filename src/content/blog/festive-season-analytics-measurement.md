---
title: "What to Measure During Big Billion Days (Because You Can't Change Anything)"
description: "Your checkout is frozen for a month during peak traffic. Here's the measurement setup that turns a locked site into the best dataset you'll get all year."
pubDate: 2026-09-25
author: "Pulse CRO Team"
tags: ["analytics", "heatmaps", "ecommerce", "india", "festive season"]
faqs:
  - q: "What should I measure during a festive sale if I cannot run tests?"
    a: "Click heatmaps on your top landing pages, funnel drop-off split by traffic source, form abandonment at the address step, and filter and sort usage on category pages. All four are observational, none require changing the site, and none can be collected retroactively."
  - q: "Why can't I just look at this data after the sale?"
    a: "Because heatmaps, scroll depth and form-field abandonment are only recorded if the tracking was running at the time. Conversion and revenue are in your order database forever, but behavioural data is not retrospective. If it was not on before 8 October, that month is simply missing."
  - q: "Is festive data even useful, given the traffic is unusual?"
    a: "It is useful for festive decisions specifically, which is most of what it should be used for. Label it as festive and compare it against next year's festive window rather than against a normal month. Treated that way it is the most valuable dataset you collect all year."
  - q: "What is the single most useful thing to instrument?"
    a: "Funnel drop-off split by traffic source. Quick commerce spillover, marketplace referral, paid social and direct convert very differently during a sale, and a blended funnel hides which one collapsed. It is also the cheapest to set up."
  - q: "When should I analyse what I collected?"
    a: "After the window closes. Diwali 2026 runs 6-10 November, so start the analysis on 11 November when the freeze lifts and you have a full month of traffic on an unchanged site — a controlled measurement you cannot get at any other time of year."
seoTitle: "What to Measure During Big Billion Days"
---

From 8 October to 10 November your checkout is frozen, your tests are concluded, and the biggest traffic month of your year happens to a site you are not allowed to touch.

Most teams spend that month firefighting and collect nothing. Then in January they start planning next festive season with exactly the same information they had this January.

The frozen month is not dead time. It is the only controlled experiment you get all year: a full month of enormous, varied traffic on a site that does not change. You just have to turn the recording on before it starts.

## The thing people get wrong about retrospective data

Conversion rate, revenue, order count and AOV live in your database permanently. You can query them in December for anything that happened in October.

Behavioural data does not work that way. Heatmaps, scroll depth, click patterns, form-field abandonment and session recordings exist only if something was recording at the time. There is no way to reconstruct where people clicked on 9 October if nothing was watching on 9 October.

That asymmetry is the entire argument for setting this up now. You have until **8 October**.

## The four things to instrument

### 1. Click heatmaps on your top five landing pages

Run them continuously from before the freeze through after it, so you capture a normal week, the sale, and the return to normal. The comparison is the insight; a single heatmap from the middle of Big Billion Days tells you very little on its own.

What you are looking for: festive visitors scan rather than read. They go for price, discount percentage, delivery date and stock status, roughly in that order, and they ignore the value-proposition copy you spent a month on. Seeing exactly where that attention lands on *your* pages is the input to next year's entire test backlog.

Include your **checkout** in the five. It is the page you are most forbidden from changing and the one where a heatmap most reliably shows you a field people stall on.

### 2. Funnel drop-off split by traffic source

This is the cheapest to set up and usually the most actionable.

Quick-commerce spillover, marketplace referral, paid social and direct traffic convert very differently during a sale, and a blended funnel averages them into something that describes none of them. When your conversion rate dips on 14 October, the useful question is not "why did conversion drop" but "which source collapsed" — and you can only answer that if the split was recorded.

Set up at minimum: source, device, and new-versus-returning.

### 3. Form abandonment at the address step

Your address form is where [COD returns get manufactured](/blog/cod-returns-cro-india-2026/) three weeks before they appear as a logistics cost. During a sale, at volume, on mobile, field-level friction becomes visible in a way it never is in a normal month.

Track which field people abandon on. If it is the pin code, you have a validation problem. If it is the flat number, you have a structure problem. Either way you now know what to fix on 11 November instead of guessing.

### 4. Filter and sort usage on category pages

Almost nobody instruments this, and on a large catalogue it is frequently the most valuable thing you learn all year.

Two numbers: what share of sessions apply any filter at all, and which filters get used. If most sessions never filter, your category pages are functioning as a wall rather than a browsing tool — and that is a merchandising fix worth more than any button test.

## What to write down while it happens

Data without context is a folder of forgotten screenshots. Keep a running log through the window, because you will not remember in November:

- **Dates and times of every external event** — when BBD opened, when your own sale started and ended, when a big campaign went live, when a courier partner had problems
- **Stock-out events on major SKUs**, with times. A conversion dip on 16 October that was actually a stock-out is a trap you will fall into twice if it is not written down.
- **Any freeze exception** that got deployed, with the reason
- **Discount depth by day**, if it varied

This log is what makes the numbers interpretable later. It takes five minutes a day and it is the difference between analysis and archaeology.

## Label everything as festive

The single most important discipline: record this as a **festive baseline**, separate from your normal one, and never merge them.

Festive conversion lifts are mostly composition — marketplace conversion moved from roughly 4.4% to 6.1% across the 2025 festive period on unchanged pages, because the arriving audience had already decided to buy. Carrying a festive number into a normal month, or sizing a January test against an October baseline, produces confident nonsense. [The baseline problem is worth understanding properly](/blog/festive-traffic-test-baseline-2026/) before you start reading any of this data.

Every artefact you collect should carry: dates, traffic sources, whether a sale was running, and discount depth. A result without its conditions is not reusable.

## What not to do

**Do not start a test after the sale opens.** It is measuring the sale, not your change.

**Do not act on a mid-sale observation.** You will see something alarming around 12 October and want to fix it. The [freeze exists for that exact moment](/blog/ecommerce-code-freeze-checklist-india/) — write it down, fix it on 11 November.

**Do not compare October to September and conclude anything about your site.** You changed nothing. The audience changed.

**Do not average across the whole window.** Early sale and late sale are different populations, and the [need-it-now versus planned-premium split](/blog/need-it-now-vs-planned-premium-shopper/) moves substantially between them.

## The payoff is in November

On **11 November** the freeze lifts and you have something almost nobody in Indian e-commerce has: a month of high-volume traffic on an unchanged site, segmented, labelled, with a written log of what happened when.

That is a genuine dataset, and it converts next year's festive planning from opinion into evidence. It is also the input to [the post-festive thaw](/blog/post-festive-cro-analysis/), where the backlog you build from it becomes Q1's test queue.

Pulse CRO runs the heatmaps and, once the freeze lifts, the tests from one place at ₹1,856/month — with no traffic-metered billing, which is the specific reason it does not punish you for leaving the recording on during your biggest month.

Set it up before 8 October. After that, whatever you did not instrument is simply gone.
