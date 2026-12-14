---
title: "How to Test Preorder Messaging in a Mixed Cart"
description: "Test preorder messaging when one basket contains ready stock and a later shipment. Measure paid orders, cancellations and delivery questions."
pubDate: 2026-12-08
author: "PulseCRO Team"
tags: ["ecommerce", "experimentation"]
draft: false
faqs:
  - q: "Should I exclude shoppers who remove the preorder?"
    a: "Keep them in the assigned population. Track purchases of ready stock separately to understand substitution."
  - q: "When should the team review cancellations?"
    a: "Use a predefined follow-up period that captures the dispatch promise, and compare cohorts with equal time to cancel."
---

A customer buys a wallet for tomorrow and a bag for next month. At checkout, both share one delivery estimate. What promise did the customer just accept? This guide shows how to test preorder messaging with an outcome the store can verify after checkout.

| Design choice | Proposed starting point |
|---|---|
| Who qualifies | Visitors who first form a cart containing a preorder and a ready item |
| Primary outcome | Paid mixed-cart buyers per assigned visitor |
| What else to check | Cancellations before dispatch and delivery-status enquiries |

## Locate the decision on the shopping journey

A mixed cart combines two promises that each made sense on the product page. The ready item may have been the reason for the visit. Adding a preorder can change when it will arrive. A customer who learns that from a confirmation email has already paid, so a perfectly healthy checkout funnel can hide an expensive misunderstanding.

Draw the basket on a piece of paper before writing copy. Put each item on a separate line and ask the warehouse lead to circle the first possible dispatch date for each. Then ask which dates the customer can actually choose. An order that could technically ship in two parcels may still be sold under a single-dispatch policy. The wording in the experiment needs to match the service the customer will receive.

Merchants run into this often; see this [Shopify Community thread on preorders in the same cart as other items](https://community.shopify.com/t/can-we-do-a-preorder-product-without-being-able-to-buy-anything-else/340484).

## Set up the comparison

**Control.** Keep the current mixed-cart summary and its existing policy link.

**Treatment.** When both item types first appear together, show the actual dispatch rule above the checkout button. If the store holds the order, name the later item and the expected dispatch range. If it ships separately, show each shipment and any additional charge.

The hardest case is usually a later change. A buyer may add a ready item today, return tomorrow and find the preorder release has slipped a week. Store the promise presented at checkout with the order so support can reconstruct the decision. A live lookup of the current estimate cannot tell the support agent what the buyer saw when paying. If the original promise cannot be recovered, label that order as unknown in the review.

Assign each visitor once, when they first qualify, and keep them in that version on return visits.

## Define a result that survives checkout

In an illustrative run, each arm gets 2,000 eligible visitors. The original cart yields 180 buyers and 18 full cancellations. The revised cart yields 174 buyers and six cancellations. Initial purchase falls from 9% to 8.7%, while retained orders rise from 162 to 168, assuming one order per buyer and comparable follow-up. The change might have helped customers make a decision they could keep.

A customer who removes the preorder after seeing the message is informative. Keep that visitor in their assigned group and record any subsequent ready-stock order separately. Removing them from the analysis would hide a direct effect of the message.

Count every eligible visitor, including those who never order, and give raw counts next to the rates. See the guide to [choosing the conversion window](/blog/experiment-conversion-window/).

## Rehearse the exception paths

1. Remove the final preorder while the cart drawer stays open. The dispatch promise should switch back immediately.

2. Add two preorders with different release dates. Use the limiting item for a held shipment and separate dates for split shipments.

3. Change destination after the cart is formed. Confirm the available services and their prices update together.

4. Start from an express payment button. Follow the exact path to see whether that buyer can encounter the explanation.

Read the cancellation reason alongside the first contact with support. Someone may cancel because the release moved, the mixed-cart rule was surprising, or the gift occasion passed. Each points to a different remedy. Ask support to categorise a small set without seeing the experiment arm, then inspect the mix by group. Include uncategorised cancellations in the totals even when there is too little information to assign a reason.

## Plan a decision before enrolling visitors

Size the test on visitors who first form a cart containing a preorder and a ready item, not on total store traffic, and use the [sample size calculator](/tools/sample-size-calculator/). If too few people qualify, watch a handful of shoppers instead and keep any numbers descriptive.

Try the change on one predictable release first. A collection with several suppliers and uncertain inbound dates introduces enough variation to make interpretation difficult. Document the date that the release moves from preorder to ready stock and end new enrolment when the basket no longer qualifies. Existing participants still need their agreed observation time. Changing the label on the catalogue should never erase the earlier customer promise.

Before you start, agree who can pause the test and set the limits that would stop a rollout. Watch cancellations before dispatch and delivery-status enquiries.

## Read the results with the people who will own the change

Review paid mixed-cart buyers per assigned visitor in each version, a few orders traced through fulfilment (one ordinary, one exception), and how much upkeep the change needs when the catalogue changes. Show the range of likely results, not just the difference: a result that fits both a gain and a loss means you need more data.