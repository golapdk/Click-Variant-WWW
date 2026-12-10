---
title: "How many visitors you need, and declaring a winner"
description: "Use Visitors needed and the sample size calculator to plan an A/B test, know when you have enough data, then deploy the winner safely."
section: "Results"
order: 2
updatedDate: 2026-12-07
where: "Open an experience › Visitors needed / Reports › Deploy Winner"
---

A test needs enough visitors before its result can be trusted. PulseCRO tells you how many, and only lets you declare a winner when the result is solid.

## How many visitors you need

- On a running test, click **Visitors needed** at the top. It uses your real numbers so far.
- Before a test, open the **Sample Size & Duration Calculator**. Enter your **Current conversion %**, the **Smallest lift to detect** and your traffic. It shows how many visitors you need and how long that takes.

Small changes need many visitors. If the number is huge, test a bigger change, or a page with more traffic.

## Declaring a winner

In **Reports**, the **Result so far** panel unlocks **Deploy Winner** only when the leading version is clearly ahead and the test has enough data and days. Until then the button shows what is missing, for example **Locked — needs a little more data**.

![The Result so far panel with P(Best), the variants table and Deploy Winner](/help/images/sample-size-and-winner-1.webp)

When you deploy a winner, the test stops and every visitor sees the winning version. To go back, click **Stop serving winner**.

For what each number means, and the exact rules, see [Reading your results](/help/reading-your-results/).

## Good to know

- Don't stop a test early because one version looks good on day two. Early results swing a lot.
- If PulseCRO warns **Visitors are not split the way you set it up**, fix that first. Something is dropping or double-counting visitors in one version.
