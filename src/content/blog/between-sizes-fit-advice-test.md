---
title: "Test Fit Advice for Shoppers Between Sizes"
description: "Place fit advice near a size selector and measure orders shoppers keep. Account for exchanges, returns and the delivery window."
pubDate: 2026-12-08
author: "Pulse CRO Team"
tags: ["ecommerce", "experimentation"]
draft: false
faqs:
  - q: "Should I use chart clicks as the primary metric?"
    a: "Use clicks to understand the decision path. A buyer retaining an appropriate size is closer to the reason for offering guidance."
  - q: "How do exchanges count?"
    a: "Link the replacement to the original purchase and apply a written rule for the final retained item. Count a buyer once."
---

Two shoppers have the same waist measurement. One wants leggings that feel supportive on a run. The other wants comfort on a long flight. A single instruction to size down cannot serve both equally well. This guide shows how to test fit advice with an outcome the store can verify after checkout.

| Design choice | Proposed starting point |
|---|---|
| Who qualifies | Visitors reaching an eligible style before choosing a size |
| Primary outcome | Buyers retaining an eligible item per assigned visitor after the return window |
| What else to check | Size-related exchanges, multiple-size ordering and refund requests |

## Locate the decision on the shopping journey

A size chart is a reference. Between sizes, the shopper also needs a decision rule. Product-specific guidance can explain what changes with the next size, such as compression, ease at the hip or sleeve length. The merchandising team must first establish which of those differences is consistent enough to promise.

Have the fit team put the two adjacent sizes on the table. Ask where the customer will actually feel the difference. “More room through the hip” gives a shopper something to picture. “Better fit” leaves the original question intact. Identify the material, stretch and cut behind the advice and keep a record of the style codes covered. A later production run with a different fabric may need a fresh review.

Start with an actual journey through your own store. Open the entry page that a customer would reach from a product link, then repeat from a collection on a small screen. Write down the first point where the shopper has enough information to act. Screenshots of that moment and the next step will help design, analytics and fulfilment refer to the same decision. [A real storefront or merchant example](https://www.anyaactive.com/pages/size-chart).

## Set up the comparison

**Control.** Leave the current size chart, instructions and returns policy available.

**Treatment.** Place one product-specific sentence about the feel of the adjacent sizes beside the selector. Keep the chart and link to the measurement instructions. Have the fit team approve the wording for each eligible style and exclude garments with a different cut.

Make the measurement reference explicit. Body measurements taken with a tape and garment measurements taken flat can both be useful, but mixing them makes a seemingly precise chart misleading. Have someone unfamiliar with the brand follow the instructions using an item they already own. Watch where they place the tape and which unit they read. Fix a genuinely incorrect instruction in both versions before testing the placement of the preference advice.

Assign the version when the eligibility condition first holds and preserve it on a return visit. In the experiment brief, identify the catalogue entries, destinations and shopping paths the change covers. Specify the fallback for a missing value. Use the same fallback in preview and production so a successful demonstration on one well-maintained item does not conceal a broken experience elsewhere.

## Define a result that survives checkout

Consider 1,500 visitors per version. One hundred control buyers place an eligible order and twenty ultimately return every eligible item. In treatment, ninety-eight buy and twelve return everything. Assuming the remaining orders are delivered and settled, the retained-buyer counts are eighty and eighty-six. The initial checkout read favours control by two buyers. The final retained-buyer read favours treatment by six. Neither observation establishes a reliable difference by itself.

Do not restrict the audience to people who open the chart after exposure. Good inline guidance might remove their reason to open it. That selection would distort the comparison. Chart opening is useful for diagnosis alongside the original visitor population.

Write the numerator and denominator on the same line in the decision record. Give the raw counts alongside the rates so the reader can reproduce the comparison. If the same shopper completes two orders, distinguish an order count from a count of buyers. Keep a row for eligible visitors with zero orders. Dropping that row would make a change that deters purchases almost impossible to recognise. See the guide to [choosing an outcome window](/blog/experiment-conversion-window/).

## Rehearse the exception paths

1. Open the guide on a narrow screen and rotate the device. The shopper should return to the size they were considering.

2. Pick a style with different fabric or cut. Verify the retailer has approved the same wording before including it.

3. Return one of two sizes ordered together. Check whether the customer kept an eligible item after the exchange settled.

4. Compare a recently delivered order with an older order. Only mature cohorts should enter the final retention comparison.

A shopper who orders two sizes can return one and still be a satisfied buyer. Counting returned units alone makes that journey look like a complete failure. Count retained buyers for the decision, then add units shipped, exchanges and the cost of processing the return. That combination makes visible both the customer outcome and the cost of achieving it. An exchange that has not arrived yet belongs in an unresolved category.

For each rehearsal, record what the shopper saw, what the order system received and what the person fulfilling the order could recover later. An anonymous test reference and a timestamp are usually sufficient to connect those observations. When the records disagree, identify the earliest point where the information diverges. Repeat the scenario after the fix and retain the expected result for the next catalogue or theme release.

## Plan a decision before enrolling visitors

Use the recent baseline for visitors reaching an eligible style before choosing a size. The whole store’s traffic can greatly overstate how many people will enter this particular test. Estimate how many eligible people arrive in an ordinary week and what improvement would justify maintaining the change. Use those inputs with a [sample size calculator](/tools/sample-size-calculator/). An upcoming campaign, stock change or fulfilment deadline can shorten the usable window. If the audience is too small, run a usability observation and keep any rate comparison descriptive.

Allow the observed return period to begin when the goods reach the shopper if that is how the store policy works. A late parcel otherwise appears to have unusually good retention simply because the customer has had less time to try the garment. Create a maturity date for the order and wait until the same opportunity has elapsed for both arms. Report outstanding deliveries and unresolved returns in a separate row.

Agree in advance on who can pause the test if a promise is wrong, and who can authorise rollout after the observation window closes. Give that person the baseline, the minimum useful difference and the acceptable limit for size-related exchanges, multiple-size ordering and refund requests. Record any catalogue change or outage with its timestamp. If an incident makes the original comparison unreliable, preserve the incident record and plan a fresh comparison after fixing the cause.

## Read the results with the people who will own the change

Bring three things to the review. The first is the count of distinct eligible visitors assigned to each version and the corresponding count for buyers retaining an eligible item per assigned visitor after the return window. The second is a small set of orders traced through fulfilment, including one ordinary order and one exception. The third is an estimate of the ongoing work required to keep the information accurate when the catalogue changes.

Ask what the observed difference would mean at a normal week’s traffic and show the uncertainty around it. A result compatible with both a useful gain and a damaging loss gives the team a reason to collect more information. A serious customer-facing mistake may justify a fix even with a small sample. Keep that service decision separate in the record so a later reader understands exactly what the experiment established.

When the test is ready to review, write a short handoff in ordinary language. Name the audience, state which version they saw, and describe what happened to purchases and to the downstream orders that mattered. Include the observation dates and the date when outstanding orders will be checked. That gives the next merchandising or support owner enough context to decide whether the result still applies to a new collection, a new delivery policy or the next seasonal campaign.
