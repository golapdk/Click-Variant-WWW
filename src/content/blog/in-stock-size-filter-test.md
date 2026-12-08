---
title: "Test an In-Stock Size Filter on a Fashion Store"
description: "Test an in-stock size filter against the current collection page. Check variant availability, empty results and purchases per visitor."
pubDate: 2026-12-08
author: "Pulse CRO Team"
tags: ["ecommerce", "experimentation"]
draft: false
faqs:
  - q: "Should a style disappear when one colour sells out?"
    a: "Keep it if an available variant meets every active filter. Make the matching option easy to identify on the product page."
  - q: "How should I count a visitor who picks three sizes?"
    a: "Keep one assignment per visitor. Log the three selections as diagnostic events and count the visitor once in the purchase comparison."
---

A shopper selects medium, taps the first dress and discovers that only extra small can be purchased. The collection filter worked at the product level. The shopping trip still failed. This guide shows how to test in-stock size filter with an outcome the store can verify after checkout.

| Design choice | Proposed starting point |
|---|---|
| Who qualifies | Visitors invoking the size filter on an eligible collection |
| Primary outcome | Buyers per visitor who qualified at first size selection |
| What else to check | Empty results, unavailable landing variants and collection load time |

## Locate the decision on the shopping journey

A dress can exist in medium and have stock in red without having a red medium available. Collection filters that evaluate the two conditions independently may return an impossible combination. Merchandising teams can spot the mismatch by following a result all the way to the selected variant and its purchase button.

Build a small catalogue fixture with four known variants. Imagine a blue shirt in small and medium and a white shirt in the same sizes. Set only blue small and white medium as available. Ask the team to predict exactly what the page will show for blue medium, medium alone, and medium plus white. This simple exercise catches ambiguity before anybody debates what the analytics dashboard should count.

Start with an actual journey through your own store. Open the entry page that a customer would reach from a product link, then repeat from a collection on a small screen. Write down the first point where the shopper has enough information to act. Screenshots of that moment and the next step will help design, analytics and fulfilment refer to the same decision. [A real storefront or merchant example](https://community.shopify.com/t/refining-filter-by-size-and-stock-availability/95032).

## Set up the comparison

**Control.** Use the existing size-filter results, sorting and product cards.

**Treatment.** Return a product only when at least one purchasable variant matches the selected size and other active attributes for this market. Land on that variant where the theme supports it, and preserve alternative colours that are genuinely available.

Check the relationship between the catalogue and the search index. A size filter can be configured correctly and still return yesterday’s stock if updates reach it in batches. Pick a product with safe test inventory and follow a controlled stock change through the collection, product page and cart. Record the delay at each stop. This establishes how much mismatch the interface can fix and where the inventory team needs to act.

Assign the version when the eligibility condition first holds and preserve it on a return visit. In the experiment brief, identify the catalogue entries, destinations and shopping paths the change covers. Specify the fallback for a missing value. Use the same fallback in preview and production so a successful demonstration on one well-maintained item does not conceal a broken experience elsewhere.

## Define a result that survives checkout

Imagine 500 visitors per arm invoke a size filter. In control, 300 visitors click a result and 90 of those reach an unavailable size. Treatment produces 250 result clicks and ten dead ends. A click-through report favours control, but confirmed purchases are 20 versus 23. That is 4% versus 4.6% of filter users. Three extra buyers are an observation with substantial uncertainty, not a forecast.

When stock disappears between collection render and checkout, the filter may have been accurate at the time of selection. Record both timestamps. A stale search index needs a different fix from a popular last unit selling between two requests.

Write the numerator and denominator on the same line in the decision record. Give the raw counts alongside the rates so the reader can reproduce the comparison. If the same shopper completes two orders, distinguish an order count from a count of buyers. Keep a row for eligible visitors with zero orders. Dropping that row would make a change that deters purchases almost impossible to recognise. See the guide to [measuring visitors across a funnel](/blog/experiment-funnel-denominator/).

## Rehearse the exception paths

1. Apply colour and size simultaneously to a style with stock in each attribute but none at their intersection.

2. Select a market with a different stock pool. Validate the result using the same fulfilment location that checkout will use.

3. Navigate back from a product page. Confirm the prior filter, page position and sort selection survive.

4. Filter to a rare size with no stock. Give the shopper a clear way to remove a constraint and inspect alternatives.

Separate the count of results from the number of meaningful choices. A listing that collapses five colours into one card may show fewer results while offering the same range of purchasable items. Conversely, five cards for one style may all lead to the same unavailable default size. Review distinct purchasable variants reached as well as the number of cards rendered, especially when the merchandising team changes its grouping rules.

For each rehearsal, record what the shopper saw, what the order system received and what the person fulfilling the order could recover later. An anonymous test reference and a timestamp are usually sufficient to connect those observations. When the records disagree, identify the earliest point where the information diverges. Repeat the scenario after the fix and retain the expected result for the next catalogue or theme release.

## Plan a decision before enrolling visitors

Use the recent baseline for visitors invoking the size filter on an eligible collection. The whole store’s traffic can greatly overstate how many people will enter this particular test. Estimate how many eligible people arrive in an ordinary week and what improvement would justify maintaining the change. Use those inputs with a [sample size calculator](/tools/sample-size-calculator/). An upcoming campaign, stock change or fulfilment deadline can shorten the usable window. If the audience is too small, run a usability observation and keep any rate comparison descriptive.

Watch what happens on an empty result page. Removing the size filter automatically can give the impression that the shopper’s size has returned to stock. Instead show which constraint is active and what the shopper can try next. If restock alerts are part of the existing flow, count those registrations separately so the team can see where a failed purchase became a possible later sale.

Agree in advance on who can pause the test if a promise is wrong, and who can authorise rollout after the observation window closes. Give that person the baseline, the minimum useful difference and the acceptable limit for empty results, unavailable landing variants and collection load time. Record any catalogue change or outage with its timestamp. If an incident makes the original comparison unreliable, preserve the incident record and plan a fresh comparison after fixing the cause.

## Read the results with the people who will own the change

Bring three things to the review. The first is the count of distinct eligible visitors assigned to each version and the corresponding count for buyers per visitor who qualified at first size selection. The second is a small set of orders traced through fulfilment, including one ordinary order and one exception. The third is an estimate of the ongoing work required to keep the information accurate when the catalogue changes.

Ask what the observed difference would mean at a normal week’s traffic and show the uncertainty around it. A result compatible with both a useful gain and a damaging loss gives the team a reason to collect more information. A serious customer-facing mistake may justify a fix even with a small sample. Keep that service decision separate in the record so a later reader understands exactly what the experiment established.

When the test is ready to review, write a short handoff in ordinary language. Name the audience, state which version they saw, and describe what happened to purchases and to the downstream orders that mattered. Include the observation dates and the date when outstanding orders will be checked. That gives the next merchandising or support owner enough context to decide whether the result still applies to a new collection, a new delivery policy or the next seasonal campaign.
