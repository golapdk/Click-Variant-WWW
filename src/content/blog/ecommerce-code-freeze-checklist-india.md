---
title: "Your October 8 Checkout Freeze Checklist"
description: "A code freeze checklist for Indian ecommerce before Big Billion Days: what to lock on October 8, what stays changeable, and who gets to break the freeze."
pubDate: 2026-09-21
author: "Pulse CRO Team"
tags: ["ecommerce", "checkout", "festive season", "india"]
faqs:
  - q: "When should an Indian ecommerce site freeze code before the festive season?"
    a: "Around 8 October for 2026. Flipkart's Big Billion Days opens early access on 8 October and goes public on 9 October, and Amazon has historically opened the same day. Freeze checkout, payments, cart logic and forms the day before traffic arrives, not the morning of."
  - q: "What exactly should be included in a festive code freeze?"
    a: "Checkout flow, payment integrations, cart logic, address and lead forms, pricing and discount rules, and anything touching the order pipeline. Content, banner copy, offer text and merchandising can usually stay unfrozen, because they are reversible in seconds and do not risk order loss."
  - q: "Can I still run A/B tests during a code freeze?"
    a: "Only tests that were already running before the freeze, and only on non-structural surfaces like banner copy or offer framing. Do not start new tests on checkout. A freeze that permits new experiments on the order pipeline is not a freeze."
  - q: "Who should be allowed to break a code freeze?"
    a: "One named person, usually the founder or head of engineering, with a written reason. The most common cause of festive revenue loss is not a planned deploy but an urgent small fix pushed without review at 11pm during peak traffic."
  - q: "When should the freeze end?"
    a: "After the Diwali window closes. Diwali 2026 runs 6-10 November, so 11 November is a clean thaw date. Ending the freeze between Big Billion Days and Diwali means re-freezing two weeks later, which in practice means nobody re-freezes."
---

A code freeze is the cheapest insurance in Indian e-commerce and the one most teams skip, because freezing feels like doing nothing while the biggest month of the year happens to you.

Here is the case for it in one sentence: during peak traffic you cannot take the site down to fix a mistake, so the cost of a bad deploy on 9 October is not the bug — it is a day of revenue you cannot recover and will not fully measure.

**For 2026, the freeze date is 8 October.** Big Billion Days opens early access that day and goes public on the 9th. Amazon's Great Indian Festival has opened on the same day as Flipkart for four consecutive years. Diwali's five-day window runs 6–10 November.

## The freeze schedule

| Date | What happens |
|------|--------------|
| **Oct 2** | All running experiments conclude. No new tests start. |
| **Oct 2–7** | Rollout week — implement winners properly, QA on real devices, mobile pass |
| **Oct 8** | **Hard freeze.** Checkout, payments, cart, forms, pricing rules locked. |
| **Oct 9 – Nov 10** | Measurement only |
| **Nov 11** | Thaw |

The most-skipped row is **Oct 2–7**. A winning variant is not a shipped variant, and the week between "B won" and "B is live for everyone" is where teams either do the work properly or walk into peak traffic on a change that has been live for 48 hours. If you skipped the [test-freeze deadline](/blog/festive-sale-ab-test-deadline-2026/) in September, this week is your last chance to ship anything with care.

## What gets frozen

**Freeze completely:**

- Checkout flow — every step, including the ones you think are trivial
- Payment integrations and the payment-method list, including UPI handlers and COD rules
- Cart logic — quantity, stock checks, price recalculation, coupon stacking
- Address forms, lead forms, and any field validation
- Pricing and discount engines, including promo code logic
- The order pipeline and anything writing to it
- Third-party scripts touching checkout, which is the category people forget

**Leave unfrozen:**

- Banner and announcement copy
- Offer text and promotional messaging
- Blog and content pages
- Merchandising — category ordering, featured products, occasion collections
- Homepage layout above the fold

The dividing line is not importance, it is **reversibility**. Banner copy can be undone in ten seconds with no data consequence. A checkout change that silently drops COD orders for pin codes starting with 7 cannot be undone at all — the orders are simply gone, and you find out from a support ticket on the 12th.

## The third-party script problem

This is the freeze item that catches teams who otherwise did everything right.

You can freeze your own code completely and still have your checkout change on 9 October, because a tag manager container, an analytics script, a chat widget or a payment provider's hosted SDK updated itself. Your deploy log will be clean and your checkout will still be different.

Three things to do before 8 October:

1. **Lock your tag manager.** Set a change freeze on the container, not just the site. Whoever has publish rights should know the freeze exists.
2. **Pin script versions where you can.** Anything loading `@latest` is a change you have not approved and cannot roll back.
3. **Write down every third-party script that runs on checkout.** Most teams cannot produce this list, which means they cannot debug a checkout problem quickly during the one week it matters.

Running [click heatmaps](/blog/heatmap-vs-session-recording/) on your checkout through the freeze is the cheap safety net here — if a script breaks a step, the attention pattern changes visibly before your conversion rate has enough data to show it.

## Who can break the freeze

Every freeze gets broken. The question is whether it gets broken deliberately.

**Name one person** — founder, head of engineering, whoever genuinely owns the outcome — who can authorise an exception, and require a written reason before the deploy rather than after. Two sentences in a channel is enough. The point is not bureaucracy; it is that writing it down forces the question of whether the fix is more dangerous than the bug.

**Define what qualifies as an emergency.** A genuine one is: checkout is broken, payments are failing, the site is down, or a pricing error is live. Not an emergency: a misaligned button, a typo, a "quick" improvement someone noticed, or a feature that was nearly ready.

The most common cause of festive revenue loss is not a planned release. It is a small urgent fix, pushed without review, late at night, by someone trying to help.

## What to do instead of deploying

The freeze frees up the team's best month of data collection, and most teams waste it firefighting. Set up before 8 October:

- **Click heatmaps on your top five landing pages and your checkout**, running continuously through the whole window so you have before, during and after
- **Funnel drop-off broken out by traffic source** — quick commerce spillover, marketplace referral, paid social and direct convert very differently
- **Form abandonment on your address step**, which is where [COD returns are manufactured](/blog/cod-returns-cro-india-2026/) three weeks before they show up as a logistics cost

Pulse CRO runs the heatmaps and, once the freeze lifts, the tests from the same place at ₹1,856/month — no MTU billing, which is the other October surprise nobody plans for.

## Thaw on November 11

End the freeze after Diwali closes, not between the two peaks. If you thaw on 21 October you have to re-freeze on 5 November, and in practice nobody re-freezes — which means Diwali runs on an unfrozen site.

**11 November** gives you a clean thaw and, more usefully, a clean dataset: a full month of traffic on an unchanged site. That is a controlled measurement you cannot get at any other time of year, and it makes the [post-festive analysis](/blog/post-festive-cro-analysis/) genuinely informative rather than a guess about what changed when.

Freezing is not doing nothing. It is choosing to spend your highest-traffic month learning instead of gambling.
