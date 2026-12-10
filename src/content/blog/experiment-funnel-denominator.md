---
title: "Pick the Right Denominator for Experiment Funnels"
description: "Separate overall conversion lift from step-level funnel diagnostics, with a worked checkout example showing which denominator to use and why."
pubDate: 2026-12-07
author: "Pulse CRO Team"
tags: ["experimentation", "measurement"]
draft: false
faqs:
  - q: "Can a step conversion rate fall while more visitors buy?"
    a: "Yes. The variant can bring additional lower-intent shoppers into that step while increasing total buyers per assigned visitor."
  - q: "How should I count someone who starts checkout twice?"
    a: "For a visitor-level metric, count one assigned visitor and at most one checkout starter. Use a separate attempt-level table for retries."
---

A new cart sends more people into checkout. Checkout completion then falls from 50% to 45%. Has the change hurt sales? The answer depends on who entered each denominator.

| Check | Decision |
|---|---|
| Business outcome | Buyers divided by all eligible assigned visitors. |
| Step diagnosis | Buyers via checkout divided by unique checkout starters. |
| Operational reliability | Successful attempts divided by total payment attempts. |

Bring these three measures to the same review, with a short sentence beside each explaining who could enter the denominator. Before opening the experiment report, ask the reviewer which measure would govern the release and which would trigger further investigation. That conversation identifies conflicting goals while the team can still resolve them without knowing which design appears to win. It also gives a new analyst enough context to reproduce the decision from the archived data.

## Start with the assigned population

Suppose each arm has 1,000 eligible assigned visitors. In control 200 start checkout and 100 buy. In treatment 300 start and 135 buy. Purchases per assigned visitor increased from 10% to 13.5%. Among checkout starters, completion fell from 50% to 45%. Both observations are correct. The extra entrants may have been less ready to buy. The conditional comparison alone cannot establish that checkout got worse.

## Keep diagnostic rates beside the main outcome

Build a table with distinct assigned visitors, checkout starters and buyers in each arm. Count people consistently across devices and sessions according to the test design. Label each calculated column with its numerator and denominator. Show counts beside percentages, especially when inspecting a smaller segment. Use the overall assigned population for the main decision when that is your prespecified unit and the change can affect entry into the funnel.

## Investigate a drop at one step

Check which payment methods, devices or shipping regions account for the extra entrants. Look for errors and latency among those paths. If you want to test a payment form itself, start a separate randomized experiment at checkout entry and keep its eligibility independent of the chosen payment method. This gives both arms a comparable population at that decision point. Record the selection rule before the next analyst interprets the chart.

## Reconstruct the decision from counts

Write each transition as a question. Of everyone who could see the change, how many started checkout? Of those people, how many bought within the observation window? How many eligible people bought through any permitted route, including a saved basket? The final question matters if the storefront lets shoppers skip the normal cart. A chart that requires a cart view before recognizing a buyer can drop legitimate purchases from a fast-checkout variant.

In the worked example, control starts are 200 divided by 1,000, or 20%. Treatment starts are 300 divided by 1,000, or 30%. Multiply each start rate by its conditional completion rate and you recover the overall buyer rates of 10% and 13.5%, provided each buyer truly passed through the defined start step. If the product permits another route, this identity can fail. Examine unmatched buyers, users with duplicate assignment and event ordering before attributing the discrepancy to customer behavior.

## Write a dashboard caption that survives handover

Include the eligibility event, randomization unit, traffic dates, outcome window and treatment of repeat purchases directly beside the metric. For example, a caption might read “Distinct assigned visitors with a paid order within seven days, divided by all visitors assigned on eligible cart pages.” If one owner reads the figure as orders per session and another reads buyers per visitor, they can approve opposite decisions from the same numbers.

Keep diagnostic segment labels specific. A device category determined before assignment can help inspect heterogeneous effects. A payment method selected after the change may itself be affected by the change. Present those breakdowns as investigation leads. If a segment seems particularly promising, write the eligibility condition into a new test design and randomize within that population. This keeps the next decision anchored to a group that can actually be targeted.

## Work through a mobile express checkout example

A retailer moves an express payment button from the cart to the product page. The analytics funnel originally required a cart view, a checkout start and a paid order in that sequence. Shoppers who use the new button may skip the cart entirely. On launch day, the existing dashboard reports a sharp drop in cart completion. Before reversing the release, draw the two permitted purchase paths and mark where the experiment assignment occurs. The old funnel may now exclude the very behavior the change makes possible.

Use a small hypothetical sample. One hundred people are assigned to each arm. Twelve control visitors pay, all through the cart. Fifteen treatment visitors pay, nine through the cart and six through express checkout. A strict cart funnel reports twelve control purchases and nine treatment purchases. The store actually received fifteen treatment buyers. The apparent decline is a consequence of using a path-dependent numerator. Rebuild the primary metric from the paid order outcome joined to eligible assigned visitors. Keep the strict cart funnel as a diagnostic view for shoppers who took that route.

Check for customers who use both paths. A shopper can open express checkout, cancel it, return to the cart and pay by another method. Counting unique buyers separately in each route and adding the totals may count this person twice. Decide whether the path label describes first attempt, successful route or every attempted route. For overall conversion, count the person once. For payment troubleshooting, retaining both attempts is appropriate. Place the two tables beside each other and name the unit in each table heading.

Bring the order team into the interpretation. Fifteen buyers may generate sixteen orders if someone buys twice. If the release objective was completed orders per eligible visitor, the extra order matters. If the objective was the proportion of visitors who became buyers, it does not change the numerator again. Both outcomes can be useful, but changing the primary metric after seeing the extra order gives an unreliable decision process. Record secondary observations separately and use them to design the next experiment.

## Decide what evidence would change the release

Suppose the variant adds three buyers in the illustrative sample. The observed difference alone does not establish a reliable lift. Review the sample size plan and uncertainty for the actual experiment. Check whether failures or cancellations rose on a particular path. A higher purchase rate accompanied by a meaningful increase in failed payment attempts may warrant a targeted fix before broader rollout. Keep thresholds tied to the practical cost of the problem and agree on them before reading the final result.

When presenting to a founder, show the absolute counts first. Give each arm its eligible visitor count, buyer count and resulting rate, followed by the main diagnostic step that changed. Explain in plain language which shoppers entered or left the intermediate population. Then state the operational decision and the next check. An analyst reading the notes later should be able to tell whether the team shipped because more eligible people bought, because payments completed faster or because a guardrail remained within tolerance. A single green percentage cannot preserve those distinctions.

For the planning worksheet, use the [conversion rate calculator](/tools/conversion-rate-calculator/) and keep the inputs beside the result. See also [the related field guide](/blog/checkout-ab-testing-d2c-india/).

Continue with [Preserve Experiment Assignment During a Cutover](/blog/experiment-assignment-cutover/) or [choose your first test](/blog/what-to-ab-test-first/). Plan the next experiment with [Pulse CRO](https://pulsecro.com).
