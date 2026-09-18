---
title: "Your Baseline Is Lying During a Festive Sale"
description: "Festive marketplace conversion moved 4.4% to 6.1% on the same sites. If your A/B test baseline came from September, it is measuring a different audience."
pubDate: 2026-09-18
author: "Pulse CRO Team"
tags: ["a/b testing", "heatmaps", "ecommerce", "india", "statistical significance"]
faqs:
  - q: "Can I trust an A/B test run during a festive sale?"
    a: "You can trust it as a statement about festive shoppers. You cannot carry it into a normal month. The visitor mix during a sale skews toward discount-led and first-time traffic, so a variant that wins in October may lose in January on the same page."
  - q: "Why did my conversion rate jump without any changes?"
    a: "Because the audience changed, not the site. Marketplace conversion rates moved from roughly 4.4% to 6.1% across the 2025 festive period — the same pages converting better because the people arriving had already decided to buy. Attributing that lift to your own work is the most common festive analytics error."
  - q: "Should I reset my A/B test baseline before a sale?"
    a: "Do not overwrite it — keep both. Record a pre-festive baseline and a festive baseline separately, and label every test result with which one it was measured against. A single rolling baseline that spans the sale is the one thing guaranteed to mislead you in November."
  - q: "Are heatmaps still useful during a sale?"
    a: "Extremely, as long as you read them as festive heatmaps. Sale visitors scan for price, discount and delivery date rather than reading your value proposition, so the attention map is genuinely different. Capture it, label it, and compare it against a normal-week heatmap instead of replacing that one."
  - q: "What is the novelty effect in A/B testing?"
    a: "A temporary lift caused by a change being new and attention-grabbing rather than better. It fades as visitors get used to it. Festive traffic amplifies it because so much of the audience is seeing your site for the first time, which makes short sale-window tests especially prone to false winners."
---

Here is a number that should unsettle anyone planning festive experiments. Across the 2025 festive period, marketplace conversion rates moved from roughly **4.4% to 6.1%**.

That is a 39% relative improvement. It did not come from a redesign, a test, or a CRO team. The same pages converted better because different people were visiting them.

Now think about what that does to every measurement you are about to take.

## Two different populations, one set of pages

Indian festive traffic is not your normal traffic at higher volume. It is a different mix of intent arriving at the same URLs.

Consumer behaviour in this window splits into two distinct modes. There is a **"need it now"** population, largely served by quick commerce, buying small-ticket items on immediacy — quick commerce converts **3–5x better than marketplaces for items under ₹500** and is set to take about a fifth of all festive online spend. And there is a **"planned premium"** population that has been researching for weeks and is waiting for the sale to transact on something considered.

Neither of those behaves like your September visitor, who arrived with mild curiosity and no deadline.

When your conversion rate rises in October, most of the lift is composition. More of your visitors had already decided to buy before they arrived. Your pages did not get better; your audience got more qualified.

This is the single most common festive analytics error, and it runs in both directions. In October teams take credit for a lift they did not cause. In January the same teams panic about a collapse they did not cause either.

## What this breaks, specifically

**Your baseline conversion rate.** If you calculated the sample size for an October test using September data, your assumed baseline is too low. You will hit significance faster than predicted and be tempted to stop early — on a sample drawn from a population you will never see again.

**Your minimum detectable effect.** A higher baseline changes how large an effect you can detect with the same traffic. The 2% lift you designed the test to find may no longer be the right target.

**Your heatmaps.** Sale visitors scan. They look for price, discount percentage, delivery date and stock status, in roughly that order. They do not read your positioning copy. A heatmap captured during Big Billion Days shows you where *festive attention* lands, which is genuinely valuable and genuinely different from where normal attention lands. Treated as a general truth, it will send you redesigning a page for an audience that visits three weeks a year.

**Your novelty effect.** A new element gets attention because it is new, and the lift decays as visitors adapt. Festive traffic amplifies this because a large share of the audience is seeing your site for the first time, so the "new" effect never wears off inside the test window. Short sale-window tests are unusually good at producing false winners.

**Your segment averages.** Blending quick-commerce spillover, marketplace referral and paid social into one number produces an average that describes none of them. These populations convert differently enough that the aggregate is close to meaningless during peak.

## Keep two baselines, not one

The instinct when the numbers shift is to update the baseline. Do not overwrite the old one.

Maintain both, explicitly:

| Baseline | Window | Use it for |
|----------|--------|-----------|
| **Normal** | A stable 4–6 week stretch outside any festival or sale | Sizing tests that run in normal months; judging permanent site changes |
| **Festive** | The sale window itself, recorded separately each year | Sizing tests intended for next year's sale; forecasting peak capacity and revenue |

Then label every test result with which baseline it was measured against, and record the conditions alongside it: dates, traffic sources, discount depth, whether a sale was running.

A result without its conditions is not reusable. This is the difference between an experiment log and a folder of forgotten screenshots, and it is worth more in year two than any individual test was in year one.

The rolling baseline that quietly averages September and October together is the one setup guaranteed to mislead you in November.

## Rules that hold during a sale

**Do not start a test after the sale opens.** A test that begins on October 10 is measuring the sale, not your change. If it was not running before the traffic arrived, wait — and note that the [last viable start date before Big Billion Days](/blog/festive-sale-ab-test-deadline-2026/) has already passed for most stores.

**Do not stop a running test early because it crossed significance.** Significance reached on a distorted sample is still a distorted result, and festive traffic will get you there fast — which is worth understanding properly if [statistical significance](/blog/statistical-significance-ab-testing/) is the thing your team argues about. Let it run its planned duration. If you want to see exactly how fast an inflated baseline pulls your required sample down, run both numbers through the [A/B test duration calculator](/tools/ab-test-duration-calculator/) and compare.

**Segment before you conclude.** At minimum, split the result by new versus returning and by traffic source. If a variant wins overall but loses among returning customers, you have found a change that appeals to first-time discount shoppers and annoys your actual base. That is worth knowing before you make it permanent.

**Do not make a festive winner permanent in November.** Re-run it in a normal month. A surprising share of sale-window winners do not survive the rematch — and the ones that do are the genuinely good changes, now properly evidenced.

**Capture heatmaps continuously, and label the windows.** Run click heatmaps through the whole period so you have a normal-week map, a sale-week map, and the transition between them. The comparison is the insight. A single heatmap from the middle of Big Billion Days tells you very little on its own.

## The measurement plan that pays off in November

The sale is your largest observational dataset of the year. You get about a month of it and then it is gone until next October. Most teams spend it firefighting and collect nothing.

Set up three things before **October 8**, because after that you will not have the attention:

1. **Click heatmaps on your top five landing pages, running continuously.** You want the before, the during and the after. If you are deciding what to run alongside them, [heatmaps and session recordings answer different questions](/blog/heatmap-vs-session-recording/).
2. **Funnel drop-off broken out by traffic source.** Quick commerce spillover, marketplace referral, paid social and direct, tracked separately from the start.
3. **A written experiment log** with the two baselines recorded and a conditions field on every entry.

Pulse CRO runs the heatmaps and the tests from one place at ₹1,856/month on Pro, with no MTU-based billing — which matters in the one month when a usage-priced tool quietly becomes your most expensive subscription. But the tooling is the easy part. The discipline that pays is labelling what you collected, so that in January you can tell the difference between a result and a season.

## The short version

Your conversion rate is going to go up in October, and it will not be because of anything you did. It will go up again next year at the same time, for the same reason.

Write down the baseline you had before it moved. Keep the two apart. Start nothing after October 9, stop nothing early, segment everything before you conclude, and re-test your festive winners in a quiet month.

Do that and the sale becomes three weeks of unusually rich data. Skip it and it becomes a set of numbers that flattered you in October and confused you in January.
