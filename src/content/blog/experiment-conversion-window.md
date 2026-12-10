---
title: "Choose a Conversion Window for Your A/B Test"
description: "Measure delayed purchases fairly by giving visitors in each experiment arm the same observation window, so slow buyers don't skew your A/B test."
pubDate: 2026-12-07
author: "Pulse CRO Team"
tags: ["experimentation", "measurement"]
draft: false
faqs:
  - q: "When can I issue the final result?"
    a: "After enrollment ends, the final observation window closes, and the agreed allowance for late events passes."
  - q: "Should a return visit restart the clock?"
    a: "For a window anchored on first eligible exposure, retain that original timestamp. Restarting on each visit changes the population and the question."
---

A Monday visitor has seven days to buy before your Sunday review. A Saturday visitor has one. Comparing their raw purchase rates can make the same checkout look successful or weak depending on when a campaign delivered traffic.

| Check | Decision |
|---|---|
| Enrollment closes | Stop accepting new assignments. |
| Last conversion window closes | All enrolled units have equal opportunity to convert. |
| Data delivery allowance ends | Verify completeness and freeze the analysis. |

Put these three dates in the experiment brief before the first customer enters. Share the last date with whoever schedules the decision meeting. If a release manager needs an earlier answer, change the design while the team can still choose a meaningful shorter outcome. After launch, report the maturity of the available data and keep the original decision rule visible.

## Estimate how long conversion takes

Start with a completed historical cohort and measure the delay between first eligible exposure and purchase. Include visitors who never buy in the eventual conversion denominator. For buyers, inspect how many orders arrive after one day, three days and seven days. A longer window captures more delayed decisions and takes longer to mature. Choose a window that fits the decision and the operating cadence before launching.

## Write the cutoff precisely

For a seven-day window, define whether you mean 168 hours from exposure or the end of the seventh calendar day in a named time zone. Decide how late-arriving order events will be handled. Use the time the order occurred for eligibility, and allow a defined ingestion delay before freezing the dataset. A visitor who returns in another session should keep the original assignment wherever the agreed identity policy permits.

## Read mature cohorts first

Imagine 500 visitors enter each arm on Monday and another 500 on Friday. On the following Monday only the first cohort has completed 168 hours. Report the mature cohort and show the remaining count as pending. After enrollment closes, wait for the last cohort to mature before the final comparison. If early conversion speed matters, predefine a shorter secondary window and report both metrics with their labels.

## Build a maturity table that an editor can check

Give each enrollment cohort its first exposure date, the number of eligible visitors in each arm, the observation cutoff and the processing cutoff. A cohort becomes final only when both cutoffs pass. Suppose a visitor enters at 18:00 on December 1 and the primary window is 72 hours. A purchase on December 4 at 17:59 qualifies. A purchase at 18:01 falls outside the window. A qualifying purchase delivered to analytics the next morning can still count if your late-event rule allows it. Use a single documented boundary convention for events exactly at cutoff.

For a store operating across India and Singapore, normalize timestamps first and convert them to local time only for presentation. A conversion near midnight can fall on a different calendar date in each storefront. A row labeled December 4 tells you too little to resolve that ambiguity. Keep the original timestamp and offset in the audit record so an analyst can verify the calculation later without inferring the customer’s location.

## Distinguish a faster decision from an extra purchase

Suppose the variant explains delivery timing more clearly. By the end of day one, 30 of 1,000 assigned shoppers have paid in treatment and 20 in control. By day seven, both arms have 50 buyers. The early measure captures a difference in purchase timing. The mature measure shows equal observed conversion counts in this illustration. Faster decisions can still matter, for example if they reduce reminder costs, but the team needs to state that objective explicitly.

If the short and long windows point in different directions, check whether both groups include comparable enrollment days. Inspect the time-to-purchase distribution on mature cohorts and look for payment or fulfillment delays. Avoid choosing whichever window produces the more attractive answer once the campaign is over. Record the original primary result and label any newly discovered pattern as a question for the next test.

## Choose a window for a subscription signup test

Imagine a software company testing whether an interactive example encourages visitors to start a paid subscription. People can try the example, share it with a colleague, return later and eventually pay. A same-session purchase is possible, but a longer buying path is also plausible. Use historical data to estimate the timing before deciding which outcome to optimize. Write down when visitors first become eligible, how repeat visits are identified and which payment status counts as a subscription. The answer may be different for a self-serve business and a sales-assisted trial.

Build a cohort that has already had the full candidate observation period. For that cohort, count all eligible visitors at enrollment. For each day afterward, count how many have made a first qualifying purchase. Keep the denominator fixed. If the analysts drop visitors who never return, the curve will rise even when no additional visitors buy. Label the last historical day for which late-arriving events are sufficiently complete. Recent days may appear weak simply because payments are still being processed.

Now compare two candidate windows. A short window delivers decisions faster but might mostly measure how quickly someone finishes a task. A longer window captures more of the purchase cycle but can delay the next release and introduce other commercial changes. In the test brief, give the business reason for the primary window. If the example is specifically meant to shorten evaluation time, early paid conversion might be a meaningful primary outcome. If the objective is additional customers, choose a window that captures enough of the actual buying cycle to answer that question.

Specify what happens when identity changes. A trial may start with a personal email and convert later under a company account. If your approved data model cannot associate the two reliably, keep that limitation in the readout. Do not stretch the window hoping to fix a broken join. Check whether one version encourages sign-in earlier than the other, because that can alter how many later purchases you can identify. A difference in observability can otherwise look like a difference in demand.

## Give stakeholders a reporting calendar

Write the enrollment close, last eligible conversion and earliest reliable readout on the calendar before launch. If enrollment closes at noon on a Friday, the last eligible conversion under a seven-day window arrives the following Friday at noon. If the agreed import delay is one full day, the final dataset is ready on Saturday at noon, assuming imports ran successfully. A Monday meeting can use that dataset without changing the definition. If a payment import is late, update the readout date and state which interval is incomplete.

During enrollment, show how many visitors have completed the observation window. That count helps a product owner distinguish uncertainty from an operational delay. If a campaign must stop early for a separate business reason, continue observing already enrolled visitors for their agreed window when permitted. Record the early enrollment stop, the decision maker and the affected traffic. Analyze a newly launched campaign separately if its customers have different eligibility or incentives. This preserves a result that a colleague can reproduce months later using the published dates alone.

For the planning worksheet, use the [A/B test duration calculator](/tools/ab-test-duration-calculator/) and keep the inputs beside the result. See also [the related field guide](/blog/ab-testing-sample-size-calculator/).

Continue with [Pick the Right Denominator for Experiment Funnels](/blog/experiment-funnel-denominator/) or [choose your first test](/blog/what-to-ab-test-first/). Plan the next experiment with [Pulse CRO](https://pulsecro.com).
