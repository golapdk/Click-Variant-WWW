---
title: "Reading your results"
description: "What conversion rate, uplift and P(Best) mean in a PulseCRO report, when to call a winner, and why PulseCRO sometimes says to keep the test running."
section: "Results"
order: 1
updatedDate: 2026-12-07
start: 5
where: "Open an experience › Reports"
---

Open an experience and click **Reports**. Results refresh roughly every 5 minutes, so the first numbers appear about 5 minutes after your first visitors. Form submissions appear instantly.

## The numbers

- **Sessions**: visits that saw each version.
- **Conversions**: sessions that completed your primary objective.
- **Rate** (conversion rate): conversions divided by sessions.
- **Uplift**: how much better than the Original, relative to the Original's rate. +20% means 20% more conversions (for example 10% becomes 12%). Green is beating the Original; red is worse.
- **P(Best)**: the probability that this version really has the highest conversion rate. Think of it as: if you ran this test 100 times, how often would this version win?
- **95% CI**: the range where the true conversion rate almost certainly falls. A wide range means you need more visitors.

## When you can call a winner

The **Result so far** panel unlocks **Declare Winner** only when all of these are true:

1. The leading version's P(Best) reaches your **Winner confidence threshold**: 95% by default. You can choose 90%, 95% or 99% under the experience's **Settings**.
2. Every version has at least 100 visitors and 25 conversions.
3. The test has run for at least 7 days, so it covers a full week of traffic.

![The variants table in Reports with conversions, sessions, rate, uplift and P(Best)](/help/images/reading-your-results-1.webp)

When you declare a winner, the experiment stops and every visitor sees the winning version. If the Original wins, nothing changes on your site. You can turn this off later with **Stop serving winner**.

## Why it says "keep running"

Early results swing a lot. A version can look 30% better after 50 visitors and turn out to be no better at all. Below the threshold, the difference could be random noise, and deploying too early risks losing conversions. PulseCRO shows where you are: **Insufficient Data**, **Inconclusive**, **Trending Positive**, **Looking Good**, **Almost Significant**, then **Statistically Significant**. If P(Best) is high but the minimums above are not met, it says **Not enough data yet** and lists what is missing.

To see how long that will take, click **Visitors needed** at the top of the experience, or use the **Sample size estimate** in Settings.

## Other tools

- **Advanced statistics** shows classic significance tests for analysts.
- On Pro Plus, **Auto Traffic Shifting** sends more visitors to the best version every hour. It declares a winner on its own only when a version reaches 95% probability to be best (or your threshold), the test has run for 7 days and every version has at least 100 conversions.
