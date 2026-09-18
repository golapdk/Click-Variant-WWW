---
title: "Festive Sale A/B Test Deadline: Today Is Your Last Start Date"
description: "Big Billion Days opens October 9. With a 14-day test and a 7-day rollout, September 18 is the last day a festive A/B test can still change anything."
pubDate: 2026-09-18
author: "Pulse CRO Team"
tags: ["a/b testing", "ecommerce", "festive season", "india", "cro"]
faqs:
  - q: "When is the last day to start an A/B test before Big Billion Days 2026?"
    a: "Around September 18. Flipkart Big Billion Days opens to early access on October 8 and to everyone on October 9. A trustworthy test needs roughly 14 days of runtime, and shipping the winner properly takes about a week. That is 21 days, which lands you on October 9 exactly. Start later and the result arrives after the traffic does."
  - q: "Can I run A/B tests during the festive sale itself?"
    a: "You can run them, but you should not trust them to generalise. Sale traffic is a different visitor mix — heavier on discount-led intent, heavier on new visitors — so a winner found during Big Billion Days may lose in November. Use the sale window to measure and record, not to decide."
  - q: "What should I do if I have missed the testing window?"
    a: "Freeze. Ship your best judgement now, instrument it properly, and stop changing the page. An untested change that has been live for three weeks and is stable is worth more during peak traffic than a half-finished experiment that nobody can read."
  - q: "Is there a second testing window before Diwali?"
    a: "Yes, a narrow one. Diwali 2026 falls on November 8, with the five-day festival running November 6 to 10. If your Big Billion Days changes are stable by around October 18, you have room for one more short test that concludes before the Diwali peak — but you are testing against Navratri and Dussehra traffic, which is its own distortion."
  - q: "How long should a festive A/B test run?"
    a: "Two weeks at typical Indian D2C traffic and a 1.5–2% baseline conversion rate. Two weeks covers both weekday and weekend behaviour and gets most stores to a readable sample. Run the numbers for your own traffic before you commit rather than assuming 14 days is enough."
---

There is a date on which festive A/B testing stops being a strategy and becomes a liability. For 2026, that date is today.

Here is the arithmetic. Flipkart's Big Billion Days opens early access on **October 8** and goes public on **October 9**. Amazon's Great Indian Festival has not announced, but it has opened on the same day as Flipkart for four consecutive years. A test you can actually trust needs about **14 days** of runtime. Rolling the winner out properly — QA, staging, edge cases, a mobile pass — takes about **7 days**.

14 + 7 = 21 days. Today is September 18. October 9 is 21 days away.

That is not a motivational framing. It is a deadline. Every day from tomorrow, a test you start finishes after the traffic you wanted it for.

## Why the rollout week is not optional

Most festive testing advice stops at "leave enough time to run the test." That is the half of the problem that people already know about. The half that kills festive launches is the week after the test ends.

A winning variant is not a shipped variant. Between "B won" and "B is live for everyone" sits the work nobody schedules: rebuilding the variant properly instead of leaving it as an editor overlay, checking it against your actual product catalogue rather than the three pages you tested on, testing it on a mid-range Android phone on a patchy connection, and confirming it does not break when a product goes out of stock mid-sale.

Skip that week and you go into your highest-traffic day of the year with a change that has been live for 48 hours. That is when a broken variant costs real money, because it is the one week where you cannot take the site down to fix it.

Count backwards from the sale, not forwards from today.

## What to start today — and nothing else

If you are starting a test today, it has to be one that can produce a readable answer in two weeks. That rules out anything low in the funnel, because checkout-stage tests need conversion volume you probably do not have at a 1.5–2% baseline.

Three candidates that do work in a 14-day window:

**1. The product-page buy box.** Price presentation, delivery-promise placement, the position of the add-to-cart button. High traffic, high visibility, changes are cheap to implement, and every visitor sees it.

**2. The category-page filter and sort defaults.** Almost nobody tests these, and during a sale they decide what the customer even sees. Sorting by "popularity" versus "discount" changes the perceived value of your entire catalogue.

**3. One exit-intent offer on the cart page.** Not the whole popup strategy — one offer, one trigger, one measurable outcome. Cart-stage exit-intent gets enough impressions to read quickly because it fires on a smaller, more intent-heavy audience.

Before you commit to any of them, put your real numbers into a [test duration calculator](/tools/ab-test-duration-calculator/) and confirm two weeks actually gets you to a decision at your traffic. If it says 31 days, you have your answer: this is not a test, it is a guess with extra steps. Pick a change higher in the funnel where you have more traffic, or ship your best judgement and move on.

## What to freeze, starting now

Freezing is a real decision that needs a real date, and almost no Indian D2C team sets one. Here is a defensible schedule:

| Date | What freezes |
|------|--------------|
| **Sep 18 (today)** | Last day to start any test intended to influence Big Billion Days |
| **Oct 2** | All tests conclude. No new experiments start. |
| **Oct 2–8** | Rollout week: implement winners properly, QA on real devices, mobile pass |
| **Oct 8** | **Hard freeze.** Checkout, payment flow, cart logic, and forms are untouchable. |
| **Oct 9 – Nov 10** | Measurement only. Record everything, change nothing structural. |
| **Nov 11** | Thaw. Post-festive analysis begins, with clean comparison data. |

The hard freeze on October 8 matters more than anything else on this list. Checkout changes during peak traffic are how stores lose a day of revenue. If you are going to ignore one row of this table, do not make it that one.

## What to ship untested

Not everything needs an experiment, and pretending otherwise is how teams arrive at October 8 with nothing shipped. Some changes are low-risk enough that testing them costs more than getting them wrong.

Ship these now, without a test:

- **Delivery-date promises on the product page.** If you can commit to a date, say it. This is not a hypothesis, it is information the customer is already looking for.
- **Stock-level honesty.** "Only 3 left" when it is true. Do not test whether honesty converts.
- **A visible, working search bar.** During a sale, search intent spikes and a bad search experience is pure loss.
- **Payment-method logos above the fold on mobile.** Trust signals for UPI, cards and COD.
- **A cutoff-date countdown for delivery before the festival.** Time-bound, factually true, and it stops working the moment the date passes, so there is nothing to learn from testing it.
- **Structured address fields with pin-code validation.** Worth doing before the freeze for its own reason: [COD returns run near 58% in the festive quarter](/blog/cod-returns-cro-india-2026/), and bad address data is one of the biggest causes.

Ship them, instrument them, and leave them alone.

## What to only measure

Once the freeze is on, the sale becomes your largest observational dataset of the year. You will not get another month of this traffic until next October, and most teams waste it entirely because they are busy firefighting.

Set up now, while you still have time:

- **Click heatmaps on your top five landing pages.** During a sale, visitors interact with pages differently — they scan for price and discount, not for your value proposition. Seeing where festive attention actually lands is the single best input to next year's tests, and you cannot collect it retroactively.
- **Funnel drop-off by traffic source.** Quick-commerce spillover, marketplace referrals and paid social convert at very different rates. Knowing which one collapsed at checkout is next quarter's roadmap.
- **Form abandonment on your lead capture.** If you collect phone numbers or addresses, the sale is when form friction shows up at scale.

This is the part of the plan that pays for itself. You are not optimising during the sale. You are buying next year's hypothesis backlog at the only time of year the data is cheap.

One warning about reading anything you collect in that window: [your baseline is lying during a festive sale](/blog/festive-traffic-test-baseline-2026/). Conversion rates rise because the visitor mix changes, not because your pages improved, so record the conditions alongside every number. And if you want the full month-by-month view rather than just the next three weeks, the [India festive season CRO calendar](/blog/festive-season-cro-calendar-india-2026/) covers the whole run to Diwali.

With Pulse CRO, all of this runs from one place — the A/B tests you start today, the exit-intent offer on cart, and the click heatmaps you leave running through the sale — at ₹1,856/month on Pro, with no MTU-based bill that punishes you for a traffic spike. That last part matters more than usual in October: a festive spike on usage-priced tooling is how a ₹2,000 month becomes a ₹20,000 month.

## The second window, and its catch

Diwali 2026 is **November 8**, with the five-day festival running **November 6–10**. That is 51 days out, which looks like room for another test cycle. There is, but it is narrower than it looks, because the calendar in between is crowded:

- **Oct 11–19:** Navratri
- **Oct 20:** Dussehra
- **Nov 6–10:** Diwali

If your Big Billion Days changes are stable by around **October 18**, you can run one more short test that concludes before the Diwali peak. But understand what you are testing against: Navratri and Dussehra traffic is festive traffic, not baseline traffic. A winner found between October 20 and November 4 is a winner *for festive shoppers*, which is exactly who you want for Diwali — and exactly the wrong sample to carry into January.

Label it accordingly in your test log. A result is only reusable if you wrote down the conditions it came from.

## The uncomfortable summary

The reason this deadline sneaks up on teams every year is that testing feels like the responsible choice, so "let's test it" sounds better in a meeting than "let's decide and ship." Three weeks out, that flips. Today, an untested change you ship with conviction and instrument properly beats a test that reports on October 20 about traffic that arrived on October 9.

Start one test today if it can finish by October 2. Ship the obvious things now. Freeze on October 8. Measure everything through November 10. Then spend November reading what the biggest month of your year actually told you.

Want to know whether your one remaining test can finish in time? Run your traffic and baseline conversion rate through the [sample size calculator](/tools/sample-size-calculator/) before you build anything — it takes two minutes and it is the difference between a decision and a coin flip.
