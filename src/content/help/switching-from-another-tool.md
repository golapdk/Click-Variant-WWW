---
title: "Switching from VWO, Hotjar or Google Optimize"
description: "How to move your tests, popups and heatmaps from VWO, Hotjar or Google Optimize to PulseCRO without losing what you learned from past tests."
section: "Get started"
order: 10
updatedDate: 2026-12-03
---

There is no automatic import from other tools, and honestly you don't need one: most teams have only a few live tests and popups. Moving them by hand takes an afternoon and is a good moment to drop the ones that don't work.

## Before you switch

1. **Export your results** from the old tool (most offer CSV or PDF reports). Results don't transfer between tools, because each one counts visitors differently.
2. **List what is live:** each test, popup and heatmap, its page, its goal, and its current numbers.
3. **Let important tests finish.** Stopping a test halfway wastes the traffic it has already used.

## Move it over

1. **Install PulseCRO** next to the old tool for a few days. See [install on any website](/help/install-on-any-website/).
2. **Recreate each experience**:
   - VWO or Google Optimize A/B tests → [run an A/B test](/help/run-an-ab-test/), redirect tests → [run a redirect test](/help/run-a-redirect-test/).
   - Popups (VWO, OptinMonster, Hotjar surveys) → [create an exit-intent popup](/help/create-an-exit-intent-popup/) or a slide-in.
   - Hotjar heatmaps → [run a heatmap](/help/run-a-heatmap/). Heatmaps start fresh; old heatmap data can't be moved.
3. **Use the same goals** (the same button or thank-you page) so you can compare before and after.
4. **Stop the old experiment first, then start the new one**, so one visitor never sees two versions from two tools.
5. **Remove the old snippet** once nothing is live there. Two testing tools on one page slow it down and can fight over the same element.

## We can help

Email support@pulsecro.com with your site and a list of what you run today. We'll help you set up the first ones.
