---
title: "How to Deduplicate Purchase Events in an A/B Test"
description: "Use an order-level reconciliation to detect confirmation-page reloads, callback retries and missing purchases."
pubDate: 2026-12-07
author: "Pulse CRO Team"
tags: ["experimentation", "measurement"]
draft: false
faqs:
  - q: "Should two purchases by one visitor count twice?"
    a: "They count as two orders for order volume. A visitor-level purchase conversion rate counts that buyer once."
  - q: "Can I discard every event with the same amount and timestamp?"
    a: "Different customers can place similar orders at the same time. Use a stable transaction identifier scoped to the correct store."
---

A shopper pays once, reloads the receipt twice and appears to have bought three times. If one variant encourages shoppers to return to the receipt page, duplicate events can even change which design looks better.

| Check | Decision |
|---|---|
| One order, several callbacks | Accept one qualifying order and retain raw delivery attempts. |
| Two orders from one customer | Count two orders and one buyer. |
| Successful receipt, failed payment | Apply the written settlement rule. |

Keep three known transactions with the report as a regression check. Select a repeated callback, a genuine second order and a failed payment. Ask the analyst to predict the total before running the query. If the implementation changes, reuse those same transactions to check that a repair for one path has preserved the other two.

## Choose the event that represents payment

Agree with operations on what counts as a purchase. For prepaid orders that might be captured payment. For cash on delivery it might be order confirmation, with delivered orders tracked separately. Assign a stable order identifier. Keep delivery attempts, page views and payment retries as separate observations. Random identifiers generated for each callback cannot connect two messages about the same purchase.

## Reconcile a small order ledger

Take a settled day. Join eligible backend orders to raw purchase events on store and order identifier. Keep unmatched rows from both sides. For example, 100 completed orders and 100 events look perfect until the join reveals ten missing orders and ten extra copies of another ten. Count duplicate identifiers, missing identifiers and event values that differ from the booked amount. Break exceptions down by payment path and experiment arm.

## Replay the failure before trusting the fix

In a test order, refresh the receipt, revisit it from order history and allow the payment callback to retry. Confirm one canonical purchase survives and that the raw delivery log retains evidence of each retry. Then place a second order with the same account. A rule keyed on customer alone can silently discard that legitimate purchase. Recalculate conversions for both arms after repairing affected data and document the dates you can trust.

## Trace four orders before aggregating

Consider four purchases. Order A arrives from the browser twice after a refresh. Order B arrives once from the server, a minute after the shopper closes the tab. Order C produces a browser receipt and a later payment confirmation. Order D has a browser event but the payment fails. The business rule says captured payments count. Under that definition A needs payment verification, B is eligible, C contributes one purchase after capture and D contributes none. A rule that accepts the earliest message for each order could accept the failed payment or freeze an incomplete amount.

Create a small table with one row per order and a separate table with one row per delivery attempt. Preserve the original timestamps and event origins in the second table. In the first, record the state and amount that qualify under the chosen metric. This makes the accepted total traceable and allows another analyst to reproduce the discrepancy without access to customer names. Audit missing orders as carefully as duplicates. Removing duplicate receipts while ignoring lost callbacks can make your aggregate appear accurate by accident.

## Explain refunds and installments to the reader

An order can be real and still be refunded later. Agree whether your primary measure is gross purchases, paid orders after a defined settlement interval, or net revenue after returns. A store with cash on delivery may choose placed orders as its early signal and delivered revenue as a later measure. Label both with the observation window. It is possible for the early measure to improve while the later one gets worse.

When two captures pay for one order, keep the order count separate from the payment count. When the customer buys twice, preserve both order identifiers even if the amount and product match. When a partial refund arrives, associate the adjustment with its original order and retain the refund date. These decisions affect arm comparisons whenever the treatment changes basket composition or payment choice. Include at least one refund and one repeat buyer in the validation set before signing off.

## Audit a payment flow with two sources of receipts

Imagine a retailer starts recording purchases from both its confirmation page and a payment callback. The browser event is useful because it carries the experiment assignment. The payment system is useful because it knows whether money was captured. Turning off either source without considering its purpose can remove information the analyst needs. A better starting point is to decide which source establishes that a purchase happened and which source supplies context about the visit.

Take five successful payments and five failed or abandoned attempts from the same hour. Locate each attempt in the payment system and trace back to the storefront order. One failed attempt may be followed by a successful retry for the same order. The early failure should remain visible to the payments team even though the order ultimately becomes a purchase. An analyst counting successful payments and an analyst counting checkout attempts are allowed to get different totals. Label the units before assessing the discrepancy.

Now examine how the storefront associates an order with an experiment. An order created before the payment redirect may retain the original assignment. A new session opened on return may receive a different identifier. If the analyst joins on the returning session alone, some buyers will disappear and others may attach to the wrong segment. Use the permitted identifier captured at the point specified in the design. Log unmatched purchases separately. Guessing the arm from the page a shopper visited later can introduce a directional error that is difficult to detect in aggregate totals.

Consider a promotion that allows partial fulfillment. A shopper orders two items together. One ships today and the other next week. If fulfillment events are also named purchase, one order can appear twice even though each shipment event is legitimate. Review event names, triggering conditions and units with the fulfillment team. Preserve operational events for their intended use while ensuring the experiment metric uses the correct order state. Adding a second warehouse or carrier should not change the definition of a buyer.

## Publish a reconciliation your finance team can reproduce

Choose a closed interval and include its time zone in the report. List the number of distinct qualifying backend orders, the number matched to a purchase event, the number missing from analytics and the number found only in analytics. Then show the number of orders represented more than once in raw deliveries. Those counts answer different questions. An order can be both matched and duplicated, so the duplicate count should be labeled as a subset where appropriate. Include a short explanation of how you handled refunds and orders placed near the boundary.

Repeat the reconciliation independently by experiment arm. A discrepancy concentrated in one design can invalidate a comparison even if it affects a small fraction of sitewide orders. If you cannot reconstruct arm assignment for the missing orders, quantify the unresolved count and explain how large the resulting uncertainty could be. For example, an apparent advantage of four purchases is hard to defend while seven qualifying orders remain unattributed. Postpone the decision or gather a clean sample after repair. Keep this worked example beside the aggregate report so the next person understands why a small discrepancy mattered.

For the planning worksheet, use the [conversion rate calculator](/tools/conversion-rate-calculator/) and keep the inputs beside the result. See also [the related field guide](/blog/checkout-ab-testing-d2c-india/).

Continue with [Choose a Conversion Window for Your A/B Test](/blog/experiment-conversion-window/) or [choose your first test](/blog/what-to-ab-test-first/). Plan the next experiment with [Pulse CRO](https://pulsecro.com).
