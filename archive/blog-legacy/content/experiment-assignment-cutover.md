---
title: "Preserve Experiment Assignment During a Cutover"
description: "Plan how to move experiments from one testing tool to another without switching returning visitors between variants or spoiling your results."
pubDate: 2026-12-07
author: "Pulse CRO Team"
tags: ["experimentation", "measurement"]
draft: false
faqs:
  - q: "Can I combine results from before and after migration?"
    a: "Only when eligibility, assignment, exposure and outcome definitions support the same analysis. Preserve separate periods if continuity is uncertain."
  - q: "What if the new platform cannot import assignments?"
    a: "Close enrollment in the old experiment, preserve its outcome window and start a separately identified experiment under the new system."
---

A repeat buyer sees a different price layout halfway through your migration. Both tools used a 50/50 split. Why did the visitor move? Matching allocation percentages says nothing about which individual lands in each group.

| Check | Decision |
|---|---|
| Finish in place | Confirm the old outcome collector stays available through the agreed window. |
| Restart separately | Assign a new experiment ID and document returning visitor eligibility. |
| Preserve assignments | Verify the individual mapping on a shadow run before changing rendering. |

At the handoff meeting, choose one row and record the reason it fits the traffic you actually serve. For example, a storefront with many returning signed-in buyers may value stable account assignments more than a short campaign landing page does. Record who owns enrollment during the transition and where the on-call team can see the current renderer. Those details make a rollback executable by someone who missed the planning meeting.

## Inventory what determines assignment

Write down the randomization unit, identity source, experiment key and eligibility rule in the old system. Trace a returning visitor across anonymous browsing, sign-in and checkout. Determine which identifier survives each transition. Two systems can use the same visitor identifier with different hashing rules or salts and produce different assignments. Check the actual visitor-to-arm mapping on a permitted test cohort.

## Choose how to handle returning visitors

The simplest operational option is to finish the running experiment and start a fresh one with a new identifier. If continuity is essential, determine whether the destination can honor a previously recorded assignment. Store only the identifiers permitted under your data policy. Define an explicit rule for unmatched visitors. In a shadow run compare decisions without rendering a second treatment or counting the same exposure twice.

## Give rollback a clear owner

Record the final enrollment time under the old system and the first under the new one. Keep a small replay set covering returning, newly eligible and signed-in visitors. Stop rollout if either system can simultaneously apply a different treatment to the same page. On rollback restore one assignment owner, verify a return visit and document the affected interval. Analyze the two periods separately when assignment continuity cannot be demonstrated.

## Walk three returning visitors through the handoff

Start with someone assigned A yesterday who returns directly to the same page. The expected behavior is straightforward if the old assignment can still be read. Next consider someone first assigned B anonymously who signs in on the return visit. Decide which identity owns the assignment before running the migration. Finally consider someone who clears permitted local storage. The system may legitimately lose continuity in that case. Record the limitation and quantify how many visitors have an unknown prior assignment.

For the rehearsal, log what the new system would choose while only the old system is allowed to render. Compare assignments by identifier and route. An overall 50/50 split can conceal widespread disagreement about individuals. For example, if alternate rows swap in both directions, the totals may balance perfectly while almost every returning shopper changes experience. The review table needs both the old and proposed arm on each matched row.

## Handle orders that arrive after old enrollment closes

A visitor can be assigned before the cutover and pay afterward. Establish which experiment owns that outcome before moving any traffic. Otherwise one tracking script can count the order for the old assignment while a second script claims it for a new assignment. Retain the historical enrollment timestamp and the agreed outcome window so the analyst can attribute late orders consistently. Do the same for subscription starts and other outcomes that cross sessions.

Schedule the handoff around an observable checkpoint. Name the person who can disable rendering, the person who can inspect exposure logs and the person who decides whether traffic resumes. Give each person a concrete observation to make. A rollback should restore one owner for assignments, preserve the original logs and leave a timestamped note for analysis. Recheck the three visitor journeys after rollback, including the sign-in path, before treating the experiment as operational again.

## Choose between finishing, restarting and preserving a test

Imagine a store has a free-shipping message test running when its experimentation contract ends. The existing test is close to the planned enrollment target, but buyers typically take several days to convert. Ask whether the old system can stop enrolling visitors while still accepting the remaining outcomes. If it can, finishing the test under its current measurement rules may be the lowest-complexity handoff. Export the allowed assignment and outcome records while access is available and confirm that the analysis can be reproduced from those records.

If the old system must stop immediately, the team can close the first experiment and start a new one after the migration. Give the new test its own identifier and keep the observation periods distinct. A regular customer may encounter both versions across periods. That possibility matters more when the treatment is memorable or changes a persistent setting, such as a subscription preference. Decide whether returning participants are eligible for the new experiment and record that rule. A fresh identifier alone cannot remove a treatment effect that survives the session.

Preserving assignments is attractive when exposure continuity matters and the destination supports the required identity model. Test it with a limited set of permitted identifiers before relying on it for every visitor. Document exactly what happens if an old identifier maps to two account records or if several browser identifiers map to one account. The correct choice depends on the original randomization unit. If the team cannot explain which assignment wins in a conflict, the rollout is not ready for that population.

## Make rollback observable from the storefront

Start the test rehearsal on a page that gives the two variants clearly distinguishable markers in a controlled environment. Follow a returning visitor into the product page, through the cart and back after sign-in. Check what the browser actually rendered as well as what the assignment service recorded. A service can log A while an old cached page still displays B. Capture the build version and route along with the observation so the implementation owner can reproduce a mismatch.

Next rehearse switching the new renderer off. Confirm that the old owner resumes on an ordinary page load and on an already open tab that navigates within the storefront. Some storefronts perform navigation without a full reload, so a successful hard refresh tests only one of the paths shoppers use. Check that observers or callbacks from the disabled implementation stop recording additional exposures. A page that looks correct can still send two sets of analytics events.

Finally inspect the first report generated after rollback. Choose one shopper who entered before the cutover, one who entered during it and one who entered after rollback. Reconstruct assignment, displayed treatment and qualifying outcome for each. Mark any overlap interval that cannot be untangled and exclude or separately analyze it according to the documented decision. Record how many observations this affects. The release owner needs to know whether the gap covers a handful of test sessions or a material share of the experiment. This is also the right moment to archive the mapping and remove temporary access on the agreed retention schedule.

For the planning worksheet, use the [A/B test duration calculator](/tools/ab-test-duration-calculator/) and keep the inputs beside the result. See also [the related field guide](/blog/hotjar-contentsquare-migration-guide/).

Continue with [Run an A/A Test Before Switching Experiment Platforms](/blog/aa-test-platform-migration/) or [choose your first test](/blog/what-to-ab-test-first/). Plan the next experiment with [Pulse CRO](https://pulsecro.com).
