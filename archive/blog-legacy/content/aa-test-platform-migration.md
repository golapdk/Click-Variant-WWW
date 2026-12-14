---
title: "Run an A/A Test Before Switching Experiment Platforms"
description: "Validate assignment, exposure and purchase tracking with identical variants before migrating a live experiment."
pubDate: 2026-12-07
author: "Pulse CRO Team"
tags: ["experimentation", "measurement"]
draft: false
faqs:
  - q: "Must the two identical variants produce exactly equal rates?"
    a: "Sampling creates differences even with identical pages. Investigate systematic assignment or measurement differences before drawing a conclusion."
  - q: "What does a sample ratio mismatch tell me?"
    a: "An unexpected allocation ratio is a signal to investigate eligibility, assignment or exposure recording before interpreting treatment outcomes."
---

Your new dashboard shows a 6% lift. Both variants serve the same page. What would you check before letting a team use that number to ship a change? An A/A test gives you a rehearsal in which the page itself cannot explain a systematic difference.

| Check | Decision |
|---|---|
| Assignment | Does one visitor retain one arm? |
| Exposure | Does the rendered page emit its first qualifying exposure? |
| Purchase | Can the order ledger confirm the outcome? |

Use this table during the migration review. Ask the owner of each checkpoint to bring one successful example and one failure that the team can deliberately reproduce. If a checkpoint cannot be inspected independently, the review has found an observability gap before customers encounter a real treatment.

## Keep the page identical

Use one ordinary product page. Keep price, stock rules, content and targeting identical. Give the experiment a fresh identifier and assign eligible visitors once. For each test visit, capture its assignment, first qualifying exposure, device class and eventual order status. Repeat on mobile and desktop, with a returning visitor and with a checkout that resumes after a redirect. A single visitor who changes arms on reload gives you a reproducible assignment fault. Fix that before interpreting aggregate results.

## Compare the two systems on the same visits

Suppose both tools report 1,000 assigned visitors, but the new tool logs only 930 exposures. Join the counts by visitor and first timestamp. If the missing 70 all used a mobile template, inspect where that template loads the exposure callback. A difference in aggregate totals alone cannot tell you which tool dropped an event. Restrict comparisons to visitors eligible for both systems and record any consent or sampling differences.

## Decide whether to cut over

Set acceptance criteria before collecting data. Require stable assignments in your replay cases, explain material exposure gaps and reconcile purchases against completed orders. A single significant result can occur by chance under identical treatments. Repeated directional differences across clean runs merit investigation. Archive the assignment rule and metric definition with the handover so the next analyst can reproduce the checks.

## Read the observed split at three checkpoints

At assignment, count unique eligible units by arm. At exposure, count the assigned units for which the experience was actually rendered. At purchase, count those with a qualifying order. Keep a fourth column for units that could not be matched. These checkpoints locate failures that disappear when the team looks at conversion rate alone. If assignment is balanced and exposure is skewed, inspect what happens between page entry and rendering. If exposure is balanced but the customer record is lost during payment, inspect the order join.

Imagine your test log has 5,010 assignments to A and 4,990 to B. The exposure log has 5,000 for A and 4,200 for B. An analyst who sees only the exposure table might blame the allocator. The assignment table points elsewhere. Filter the missing exposures by browser, page template and build version. If the losses begin on one release, reproduce the path there, then undo that release in a test environment and repeat the same walk. Record what changed at each checkpoint.

## Do a dry run with the people who will sign off

Give the implementation owner and the analyst the same five test journeys, but ask each to reconstruct the sequence independently. The owner should identify which page wrote the assignment and when it became visible. The analyst should find the first exposure, any repeated events and the completed order using the same permitted identifier. If their accounts differ, write down the first point at which they disagree. A shared screen displaying two percentages rarely uncovers that difference.

One useful journey signs in after viewing the product page. Another enters through a campaign link and later returns directly. A third reaches an external payment page and resumes checkout. Make the expected behavior explicit before clicking through. Record which differences are intentional, such as a consent choice that prevents analytics storage. Keep test traffic identifiable and excluded from the production readout. When everything aligns, have the analyst recreate one result from a blank report using the recorded definitions.

## Investigate a false win on a mobile storefront

Consider a hypothetical luggage store moving an experiment between platforms. Its team duplicates the existing product page, labels the two identical versions A and B, and starts the rehearsal on Monday. By Thursday the dashboard shows a higher purchase rate for B. The team has two decisions to make. Can it trust the data pipeline? Does the observed difference warrant further investigation? Write those questions on separate lines. The absence of a visible treatment gives the team a reason to examine its instrumentation. It does not tell the team which component has failed.

First reconstruct eligibility. The old platform excluded visitors who landed on out-of-stock products. The new one checked availability after the page rendered. On fast connections those rules often selected the same people. On slower connections a different set entered the analysis. Compare a sample of visits at the time the decision was made. Looking up whether those items are in stock today cannot reconstruct past eligibility. If historical inventory snapshots are unavailable, create known in-stock and out-of-stock test products and replay the journeys before drawing conclusions.

Next reconstruct conversion. Suppose both arms record a purchase when a shopper returns to the store after payment. Some shoppers close the payment app after receiving confirmation and never return to the receipt page. Their orders can be missing from both arms. Balanced losses can make the A/A comparison look reassuring even though both arms undercount the outcome. Compare the measurement against a separate order ledger. A correct split and a correct purchase count are different properties. Keep a separate acceptance check for each.

Then examine the teams reading the report. The checkout team may care about purchases per assigned shopper, while the payments team wants successes per payment attempt. Ask each team to calculate its metric on the same small set of journeys. A single shopper who retries twice and succeeds on the third attempt contributes one buyer and three attempts. Writing out this example usually settles the question faster than discussing the dashboard label. Preserve both definitions in the migration notes.

Finally, give the rehearsal a clear ending. If you change the eligibility rule, start a clean validation interval after the change. Report the earlier interval separately and retain the observations that led to the fix. If the new interval covers desktop but still lacks meaningful mobile traffic, say exactly which path remains untested. The release owner can then choose a limited rollout that matches the evidence collected. A short dated account of the remaining gaps is more useful than a green check beside the entire migration.

## Record the acceptance decision

For each failed check, keep the expected event, observed event, first reproducible step, owner and retest result. For a discrepancy that remains unexplained, estimate its possible effect on the business decision. Ten missing paid orders can matter greatly on a low-volume store even when they barely change the percentage of all visits. Keep the example orders available to the analyst under the normal access controls. Once the new system becomes authoritative, retain the matching rules and signed-off metric definitions alongside the first real experiment. They will answer the first question someone asks when a new dashboard disagrees with last quarter’s numbers.

For the planning worksheet, use the [A/B test significance calculator](/tools/ab-test-calculator/) and keep the inputs beside the result. See also [the related field guide](/blog/statistical-significance-ab-testing/).

Continue with [How to Deduplicate Purchase Events in an A/B Test](/blog/deduplicate-purchase-events/) or [choose your first test](/blog/what-to-ab-test-first/). Plan the next experiment with [Pulse CRO](https://pulsecro.com).
