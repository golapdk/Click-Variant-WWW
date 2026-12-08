---
title: "How to Test Preorder Messaging in a Mixed Cart"
description: "Test preorder messaging when one basket contains ready stock and a later shipment. Measure paid orders, cancellations and delivery questions."
pubDate: 2026-12-08
author: "Pulse CRO Team"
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

Start with an actual journey through your own store. Open the entry page that a customer would reach from a product link, then repeat from a collection on a small screen. Write down the first point where the shopper has enough information to act. Screenshots of that moment and the next step will help design, analytics and fulfilment refer to the same decision. [A real storefront or merchant example](https://community.shopify.com/t/can-we-do-a-preorder-product-without-being-able-to-buy-anything-else/340484).

## Set up the comparison

**Control.** Keep the current mixed-cart summary and its existing policy link.

**Treatment.** When both item types first appear together, show the actual dispatch rule above the checkout button. If the store holds the order, name the later item and the expected dispatch range. If it ships separately, show each shipment and any additional charge.

The hardest case is usually a later change. A buyer may add a ready item today, return tomorrow and find the preorder release has slipped a week. Store the promise presented at checkout with the order so support can reconstruct the decision. A live lookup of the current estimate cannot tell the support agent what the buyer saw when paying. If the original promise cannot be recovered, label that order as unknown in the review.

Assign the version when the eligibility condition first holds and preserve it on a return visit. In the experiment brief, identify the catalogue entries, destinations and shopping paths the change covers. Specify the fallback for a missing value. Use the same fallback in preview and production so a successful demonstration on one well-maintained item does not conceal a broken experience elsewhere.

## Define a result that survives checkout

In an illustrative run, each arm gets 2,000 eligible visitors. The original cart yields 180 buyers and 18 full cancellations. The revised cart yields 174 buyers and six cancellations. Initial purchase falls from 9% to 8.7%, while retained orders rise from 162 to 168, assuming one order per buyer and comparable follow-up. The change might have helped customers make a decision they could keep.

A customer who removes the preorder after seeing the message is informative. Keep that visitor in their assigned group and record any subsequent ready-stock order separately. Removing them from the analysis would hide a direct effect of the message.

Write the numerator and denominator on the same line in the decision record. Give the raw counts alongside the rates so the reader can reproduce the comparison. If the same shopper completes two orders, distinguish an order count from a count of buyers. Keep a row for eligible visitors with zero orders. Dropping that row would make a change that deters purchases almost impossible to recognise. See the guide to [choosing the conversion window](/blog/experiment-conversion-window/).

## Rehearse the exception paths

1. Remove the final preorder while the cart drawer stays open. The dispatch promise should switch back immediately.

2. Add two preorders with different release dates. Use the limiting item for a held shipment and separate dates for split shipments.

3. Change destination after the cart is formed. Confirm the available services and their prices update together.

4. Start from an express payment button. Follow the exact path to see whether that buyer can encounter the explanation.

Read the cancellation reason alongside the first contact with support. Someone may cancel because the release moved, the mixed-cart rule was surprising, or the gift occasion passed. Each points to a different remedy. Ask support to categorise a small set without seeing the experiment arm, then inspect the mix by group. Include uncategorised cancellations in the totals even when there is too little information to assign a reason.

For each rehearsal, record what the shopper saw, what the order system received and what the person fulfilling the order could recover later. An anonymous test reference and a timestamp are usually sufficient to connect those observations. When the records disagree, identify the earliest point where the information diverges. Repeat the scenario after the fix and retain the expected result for the next catalogue or theme release.

## Plan a decision before enrolling visitors

Use the recent baseline for visitors who first form a cart containing a preorder and a ready item. The whole store’s traffic can greatly overstate how many people will enter this particular test. Estimate how many eligible people arrive in an ordinary week and what improvement would justify maintaining the change. Use those inputs with a [sample size calculator](/tools/sample-size-calculator/). An upcoming campaign, stock change or fulfilment deadline can shorten the usable window. If the audience is too small, run a usability observation and keep any rate comparison descriptive.

Try the change on one predictable release first. A collection with several suppliers and uncertain inbound dates introduces enough variation to make interpretation difficult. Document the date that the release moves from preorder to ready stock and end new enrolment when the basket no longer qualifies. Existing participants still need their agreed observation time. Changing the label on the catalogue should never erase the earlier customer promise.

Agree in advance on who can pause the test if a promise is wrong, and who can authorise rollout after the observation window closes. Give that person the baseline, the minimum useful difference and the acceptable limit for cancellations before dispatch and delivery-status enquiries. Record any catalogue change or outage with its timestamp. If an incident makes the original comparison unreliable, preserve the incident record and plan a fresh comparison after fixing the cause.

## Read the results with the people who will own the change

Bring three things to the review. The first is the count of distinct eligible visitors assigned to each version and the corresponding count for paid mixed-cart buyers per assigned visitor. The second is a small set of orders traced through fulfilment, including one ordinary order and one exception. The third is an estimate of the ongoing work required to keep the information accurate when the catalogue changes.

Ask what the observed difference would mean at a normal week’s traffic and show the uncertainty around it. A result compatible with both a useful gain and a damaging loss gives the team a reason to collect more information. A serious customer-facing mistake may justify a fix even with a small sample. Keep that service decision separate in the record so a later reader understands exactly what the experiment established.

When the test is ready to review, write a short handoff in ordinary language. Name the audience, state which version they saw, and describe what happened to purchases and to the downstream orders that mattered. Include the observation dates and the date when outstanding orders will be checked. That gives the next merchandising or support owner enough context to decide whether the result still applies to a new collection, a new delivery policy or the next seasonal campaign.
