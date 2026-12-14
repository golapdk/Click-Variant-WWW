---
title: "Test an In-Stock Size Filter on a Fashion Store"
description: "Test an in-stock size filter against the current collection page. Check variant availability, empty results and purchases per visitor."
pubDate: 2026-12-08
author: "PulseCRO Team"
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

Merchants run into this often; see this [Shopify Community thread on filtering by size and stock](https://community.shopify.com/t/refining-filter-by-size-and-stock-availability/95032).

## Set up the comparison

**Control.** Use the existing size-filter results, sorting and product cards.

**Treatment.** Return a product only when at least one purchasable variant matches the selected size and other active attributes for this market. Land on that variant where the theme supports it, and preserve alternative colours that are genuinely available.

Check the relationship between the catalogue and the search index. A size filter can be configured correctly and still return yesterday’s stock if updates reach it in batches. Pick a product with safe test inventory and follow a controlled stock change through the collection, product page and cart. Record the delay at each stop. This establishes how much mismatch the interface can fix and where the inventory team needs to act.

Assign each visitor once, when they first qualify, and keep them in that version on return visits.

## Define a result that survives checkout

Imagine 500 visitors per arm invoke a size filter. In control, 300 visitors click a result and 90 of those reach an unavailable size. Treatment produces 250 result clicks and ten dead ends. A click-through report favours control, but confirmed purchases are 20 versus 23. That is 4% versus 4.6% of filter users. Three extra buyers are an observation with substantial uncertainty, not a forecast.

When stock disappears between collection render and checkout, the filter may have been accurate at the time of selection. Record both timestamps. A stale search index needs a different fix from a popular last unit selling between two requests.

Count every eligible visitor, including those who never order, and give raw counts next to the rates. See the guide to [measuring visitors across a funnel](/blog/experiment-funnel-denominator/).

## Rehearse the exception paths

1. Apply colour and size simultaneously to a style with stock in each attribute but none at their intersection.

2. Select a market with a different stock pool. Validate the result using the same fulfilment location that checkout will use.

3. Navigate back from a product page. Confirm the prior filter, page position and sort selection survive.

4. Filter to a rare size with no stock. Give the shopper a clear way to remove a constraint and inspect alternatives.

Separate the count of results from the number of meaningful choices. A listing that collapses five colours into one card may show fewer results while offering the same range of purchasable items. Conversely, five cards for one style may all lead to the same unavailable default size. Review distinct purchasable variants reached as well as the number of cards rendered, especially when the merchandising team changes its grouping rules.

## Plan a decision before enrolling visitors

Size the test on visitors invoking the size filter on an eligible collection, not on total store traffic, and use the [sample size calculator](/tools/sample-size-calculator/). If too few people qualify, watch a handful of shoppers instead and keep any numbers descriptive.

Watch what happens on an empty result page. Removing the size filter automatically can give the impression that the shopper’s size has returned to stock. Instead show which constraint is active and what the shopper can try next. If restock alerts are part of the existing flow, count those registrations separately so the team can see where a failed purchase became a possible later sale.

Before you start, agree who can pause the test and set the limits that would stop a rollout. Watch empty results, unavailable landing variants and collection load time.

## Read the results with the people who will own the change

Review buyers per visitor who qualified at first size selection in each version, a few orders traced through fulfilment (one ordinary, one exception), and how much upkeep the change needs when the catalogue changes. Show the range of likely results, not just the difference: a result that fits both a gain and a loss means you need more data.