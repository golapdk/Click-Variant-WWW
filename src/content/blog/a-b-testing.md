---
title: "What Is A/B Testing? A Practical Guide With Examples"
seoTitle: "What Is A/B Testing? A Practical Guide"
description: "A/B testing compares two versions of a page using randomly assigned visitors. Learn how it works, how to plan a valid test, and how to interpret the results."
pubDate: 2026-12-18
author: "PulseCRO Team"
tags: ["A/B testing", "Experimentation", "Conversion rate optimization"]
draft: false
faqs:
  - q: "Is A/B testing the same as split testing?"
    a: "In most website optimization contexts, yes. Both terms describe comparing versions using divided traffic. Some teams use split URL testing more specifically for versions hosted on different URLs."
  - q: "How many visitors do you need for an A/B test?"
    a: "There is no universal number. The required sample depends on the baseline conversion rate, the smallest effect worth detecting, the significance level, statistical power, and the number of variants."
  - q: "Can you run A/B tests on a low-traffic website?"
    a: "You can, but small samples make modest effects difficult to estimate reliably. Consider larger, well-researched changes and collect qualitative evidence alongside the numbers. Sometimes it is better to fix clear usability problems first and test later."
  - q: "Does a non-significant result mean the change has no effect?"
    a: "No. It means the experiment did not provide sufficient evidence of a difference under the chosen method. The effect may be smaller than the test was designed to detect."
  - q: "Does an A/B test winner guarantee a permanent conversion lift?"
    a: "No. A result is evidence from a particular audience and period. Monitor the important metrics after rollout, especially when seasonality or the traffic mix changes."
pulsecro:
  title: "Set up the example test in PulseCRO"
  steps:
    - "Open your container and choose <strong>New Experience</strong> → <strong>Test a change to a page</strong>."
    - "Enter the editor page URL, add a variant, and change the headline in the visual editor."
    - "Add one primary objective, such as a completed sign-up or a click on the call to action."
    - "Check the sample-size estimate, preview both versions on desktop and mobile, then start the experience."
---

A/B testing is a controlled experiment that compares two versions of a page, app screen, email, or advertisement. The existing version is the **control (A)**; the changed version is the **variation (B)**. Eligible people are assigned to each version, usually at random, and their outcomes are measured against a goal chosen before the test begins.

For a website, that might mean showing two headlines to different visitors at the same time and comparing completed sign-ups—not just opinions about the copy or clicks alone.

A well-run A/B test answers a narrow but valuable question:

> What happened when we showed version B instead of version A to a comparable group of people?

This guide explains the mechanics, walks through a numerical example, and shows how to avoid the most common interpretation mistakes.

## The parts of an A/B test

Every experiment needs more than two designs. These are the elements that make the comparison meaningful.

| Element | What it means | Example |
|---|---|---|
| **Control (A)** | The current experience | Existing sign-up page |
| **Variation (B)** | The experience being evaluated | Same page with a clearer headline |
| **Assignment unit** | The person, session, or account assigned to a version | Visitor |
| **Primary metric** | The outcome used to judge the test | Completed sign-ups per assigned visitor |
| **Guardrail metric** | An outcome that should not get materially worse | Refund rate or page errors |
| **Hypothesis** | The expected change and the reason behind it | Clearer copy will reduce uncertainty and increase sign-ups |

The primary metric needs a precise denominator. “Sign-ups” alone is ambiguous. “Unique visitors assigned to a version who complete sign-up within seven days” is a measurement definition.

Random assignment helps prevent pre-existing differences between groups from explaining the result. Running both versions at the same time also reduces the chance that a weekday, campaign, or seasonal event will affect only one version.

## Why use A/B testing in digital marketing?

Digital marketing gives you many ways to change a message, page, offer, or journey. A/B testing helps you evaluate those changes with visitor behavior rather than opinion alone.

For a small business, the main benefits are:

- **Get more value from existing traffic.** A better conversion rate can produce more sign-ups, enquiries, or orders without requiring more advertising spend.
- **Make a specific decision with evidence.** Compare two realistic options instead of debating which headline or page someone prefers.
- **Learn what your audience responds to.** A result can inform the next hypothesis, including when the variation loses or the test is inconclusive.
- **Reduce the risk of a full rollout.** Evaluate a change with part of your audience before making it the default experience.

You can apply the same experimental principles to landing pages, emails, and advertisements. The available controls differ by platform, however. This guide focuses on website tests where visitors are assigned to versions and their conversions are measured.

## A worked A/B testing example

Imagine a software company testing its sign-up page. This is an **illustrative example**, not a customer case study.

- **Observation:** Visitors reach the page but many do not start the form.
- **Hypothesis:** Replacing a feature-led headline with an outcome-led headline will increase completed sign-ups because visitors will understand the benefit sooner.
- **Primary metric:** Completed sign-ups per assigned visitor.
- **Guardrail:** The percentage of new accounts that become activated users should not decline.

After the planned collection period, the report contains these counts:

| Version | Assigned visitors | Completed sign-ups | Conversion rate |
|---|---:|---:|---:|
| Control (A) | 4,000 | 200 | 5.0% |
| Variation (B) | 4,000 | 220 | 5.5% |

The conversion rate is:

**Conversion rate = conversions ÷ assigned visitors × 100**

Version B produced 20 more sign-ups in this sample. There are two correct ways to describe the observed change:

- **Absolute change:** 5.5% − 5.0% = **0.5 percentage points**
- **Relative lift:** (5.5% − 5.0%) ÷ 5.0% × 100 = **10%**

“0.5 percentage points” and “10% relative lift” are not interchangeable. A change from 1% to 2% is one percentage point but a 100% relative lift.

The table also does not, by itself, establish a dependable winner. For comparison, a simple two-sided two-proportion z-test gives a p-value of approximately **0.316** for these counts. Under that particular method, the result would not meet a 0.05 significance threshold.

That does **not** prove the headlines have equal performance. It means this dataset does not provide strong enough evidence of a difference under that test. The team should check its stopping rule, uncertainty interval, sample-size plan, and activation guardrail before making a decision.

For another example, see [how PulseCRO presents an inconclusive A/B test report](/demo-report/). The demo uses example data and explains why a higher observed conversion rate is not always enough to declare a winner.

## What can you A/B test?

You can test a single element or a cohesive experience. The right scope depends on the question.

| Area | Example question | Primary outcome to consider |
|---|---|---|
| **Headline** | Does an outcome-led value proposition improve understanding? | Sign-ups or qualified leads |
| **Call to action** | Does “Start free” work better than “Get started”? | Completed registrations, not only button clicks |
| **Form** | Does moving optional fields to later in the journey reduce abandonment? | Completed forms and lead quality |
| **Pricing page** | Does showing annual and monthly prices differently affect plan choice? | Revenue per visitor and cancellations |
| **Product page** | Does clearer delivery information reduce purchase hesitation? | Paid orders and returns |
| **Onboarding** | Does a checklist help more users reach their first useful action? | Activated accounts |
| **Popup or lead form** | Does a more specific offer earn useful subscriptions? | Confirmed leads and downstream conversion |

Changing one element makes it easier to attribute what you learned to that element. Testing a complete page concept can also be valid when the question concerns the concept as a whole. What you should avoid is changing several unrelated things and then claiming that one favorite change caused the result.

A/B testing estimates the effect of what you showed. It does not explain every reason behind behavior. Pair the result with session analysis, interviews, support feedback, or usability research when you need to understand the “why.”

## How to run an A/B test step by step

### 1. Start with an observed problem

Use evidence to choose the test. Analytics might show a large drop-off on a form. A heatmap might show that few visitors reach an important section. Customer conversations might reveal that the pricing is difficult to understand.

Write the observation before proposing a solution. “Mobile visitors abandon the delivery-date step” is more useful than “We need a new checkout.”

### 2. Write a testable hypothesis

A practical format is:

> Because we observed **[evidence]**, we believe changing **[control] to [variation]** will change **[primary metric]** for **[audience]**, because **[reason]**.

For example:

> Because mobile shoppers frequently abandon the cart after asking about delivery, we believe showing the delivery estimate beside the Add to Cart button will increase paid orders per eligible visitor, because the answer will be available before checkout.

A hypothesis is not a promise. Its job is to make the assumption and measurement explicit before the result is known.

### 3. Choose the primary and guardrail metrics

Pick one primary metric that represents the decision you need to make. Button clicks may be useful as a diagnostic, but more clicks do not necessarily mean more customers or revenue.

Add guardrails for outcomes the experiment should not damage. A pricing test might monitor refunds. A lead-form test might monitor qualified opportunities. A performance-sensitive page might monitor errors or loading problems.

Record how every metric is calculated, including the eligibility rule, denominator, conversion window, and treatment of repeat visitors.

### 4. Estimate the sample size before launch

The required sample is not a universal number such as 1,000 visitors. It depends on:

- the baseline conversion rate;
- the **minimum detectable effect (MDE)**, or smallest improvement worth detecting reliably;
- the significance level;
- statistical power;
- the number of variants and the analysis method.

Detecting a small improvement usually requires substantially more data than detecting a large one. Use the [A/B test sample-size calculator](/tools/sample-size-calculator/) before launching, then estimate the runtime with the [test duration calculator](/tools/ab-test-duration-calculator/).

If the required sample is unrealistic, do not solve the problem by lowering your standards after launch. Reconsider the page, change, metric, or decision. Qualitative research may be more useful at this stage.

### 5. Build and QA both versions

Check the actual visitor journey, not just a desktop screenshot.

- Preview control and variation on phone, tablet, and desktop.
- Confirm that a visitor stays in the assigned version on return visits.
- Test the primary conversion and every important form or checkout path.
- Verify that each version is counted once and that bots or internal test visits are handled appropriately.
- Check layout, accessibility, loading behavior, and consent requirements.
- Document any other campaigns or releases that could interfere with the test.

An A/A test, where both groups receive the same experience, can help validate assignment and measurement before an important migration or setup change. Differences can still occur by chance; an A/A test is a diagnostic, not proof that every part of the system is perfect.

PulseCRO's [visual A/B testing editor](/features/ab-testing/) lets you change page content without writing code for each variation. For the product-specific workflow, follow the guide to [running an A/B test in PulseCRO](/help/run-an-ab-test/).

### 6. Run the test without moving the goalposts

Launch the versions concurrently with the planned allocation. Monitor for broken experiences and tracking faults, but do not stop merely because an early report looks positive or negative.

Changing the headline, audience, primary metric, or allocation midway through a test can make the combined result difficult to interpret. If a material change is necessary, document it and usually start a clean test.

### 7. Read the result in the right order

Before looking at the winning percentage:

1. **Check data quality.** Confirm the observed allocation, exposure counts, conversion tracking, and any sample-ratio warnings.
2. **Show raw counts.** Rates without visitors and conversions hide small samples.
3. **Estimate the effect and uncertainty.** Look at the difference and its interval, not only whether a threshold was crossed.
4. **Check practical significance.** A statistically detectable change can still be too small to justify implementation or maintenance.
5. **Review guardrails.** A conversion gain accompanied by worse retention or more refunds may not be a business win.
6. **Treat unplanned segments cautiously.** Searching many devices, countries, and traffic sources for a winner creates additional chances of a misleading finding.

The [A/B test significance calculator](/tools/ab-test-calculator/) can help with the statistical calculation. It cannot tell you whether the tracking, hypothesis, or business decision was sound.

### 8. Record the decision and what happens next

Save the hypothesis, screenshots, metric definitions, dates, sample, effect estimate, guardrails, and final decision. Include losing and inconclusive tests.

A useful record ends with an action: ship the variation, keep the control, run a follow-up test, investigate tracking, or stop pursuing the idea. After rollout, monitor the outcome to see whether the observed benefit persists outside the test period.

## How long should an A/B test run?

There is no correct universal duration such as two weeks. A test needs enough observations and should cover the relevant behavior cycle for the business. A site with different weekday and weekend behavior normally needs representation from both.

Plan the sample and stopping rule before launch. Running longer can provide more precision, but repeatedly checking and stopping as soon as a result crosses a threshold can invalidate a method that assumes a fixed sample. This is often called **peeking**.

Use the planned method’s rules. Do not extend a test indefinitely just because the desired result has not appeared, and do not treat “seven days” as a substitute for adequate data.

## Statistical significance without the common shortcuts

Statistical analysis helps quantify uncertainty, but a few shortcuts lead to bad decisions.

### A p-value is not the probability that B is better

In a frequentist analysis, a p-value is calculated under a specified null hypothesis, commonly that there is no underlying difference. It is not the probability that the null hypothesis is true, and it is not the probability that version B is best. The [American Statistical Association’s p-value statement](https://www.amstat.org/asa/files/pdfs/p-valuestatement.pdf) explains these distinctions and why a result should not rest only on whether it crosses a threshold.

Bayesian reports use different quantities. A probability such as P(Best) belongs to a Bayesian model and should not be presented as if it were a frequentist p-value or confidence level.

### “Not significant” does not mean “no effect”

The experiment may have been too small to detect the effect reliably. Report the observed effect and its uncertainty. “Inconclusive with this sample” is often more accurate than “the change did nothing.”

### Statistical and practical significance are different

A large experiment might detect a tiny change that has little commercial value. Another experiment might show a meaningful observed lift with an interval wide enough to include both a gain and a loss. The first needs a business judgment; the second usually needs more evidence or a different plan.

The [NIST/SEMATECH e-Handbook](https://www.itl.nist.gov/div898/handbook/prc/section3/prc31.htm) provides a more formal introduction to null and alternative hypotheses for readers who want the statistical foundation.

## A/B testing, split testing, A/B/n, and multivariate testing

These terms overlap, which often creates unnecessary confusion.

| Method | What it compares | When it is useful |
|---|---|---|
| **A/B testing** | Control and one variation | Comparing two experiences against a defined outcome |
| **Split testing** | Usually another name for A/B testing | Often used for website tests; some teams use it specifically for different URLs |
| **A/B/n testing** | Control and two or more variations | Evaluating several distinct options while accounting for additional comparisons |
| **Multivariate testing** | Combinations of changes to multiple elements | Estimating element and interaction effects when traffic and design support it |
| **A/A testing** | Two groups receiving the same experience | Diagnosing assignment or measurement problems |

More variants do not automatically produce faster learning. Each additional version changes the sample and analysis requirements.

## When A/B testing is not the right next step

Do not force every decision into an experiment.

- **There is not enough traffic to answer the question.** Use interviews, usability tests, session evidence, or a bigger and more meaningful change.
- **The outcome cannot be measured reliably.** Fix the measurement before comparing versions.
- **The change addresses a clear defect.** A broken button or inaccessible form does not need to lose a test before it can be fixed.
- **The risk is unacceptable.** Legal, safety, security, and irreversible decisions need appropriate review rather than casual experimentation.
- **Nobody will act on the result.** If the organization cannot implement any version, define the decision and ownership first.

Experimentation works best as part of a research and decision process, not as a replacement for one.

## Does A/B testing affect SEO?

A properly managed test does not need to damage search performance. Google publishes specific [website-testing guidance for Search](https://developers.google.com/search/docs/crawling-indexing/website-testing), including these recommendations:

- Do not show Googlebot different content from users as a way to manipulate indexing; that is cloaking.
- When alternate test URLs exist, use `rel="canonical"` to identify the preferred original URL.
- Use temporary **302 redirects**, rather than permanent 301 redirects, for temporary test redirects.
- Keep the experiment only as long as necessary, then remove obsolete variations and test infrastructure.

Ordinary visitor-level conversion tests are also different from **SEO split testing**, which usually compares groups of pages to measure organic-search outcomes. Do not interpret a conversion-rate experiment as proof of a ranking effect.

## A practical pre-launch checklist

Before starting the test, you should be able to answer yes to each question:

- Is the problem supported by an observation rather than only a preference?
- Is there one clearly defined primary metric?
- Are the denominator, conversion window, and eligibility rule documented?
- Are the relevant guardrail metrics included?
- Is the required sample realistic for the available traffic?
- Is the stopping rule chosen before launch?
- Have both versions and their conversion paths been tested on mobile and desktop?
- Can the team act on a win, loss, or inconclusive result?
- Is there a place to save the result and share what the team learned?

You can use the free [A/B test plan template](/downloads/ab-test-plan-template.csv) to record these decisions.

## Frequently asked questions

### Is A/B testing the same as split testing?

In most website optimization contexts, yes. Both terms describe comparing versions using divided traffic. Some teams use “split URL testing” more specifically when the versions are hosted on different URLs.

### How many visitors do you need for an A/B test?

There is no universal number. The required sample depends on the baseline rate, smallest effect worth detecting, significance level, power, number of variants, and analysis method. Calculate it from your own inputs rather than copying a threshold from another website.

### Can you run A/B tests on a low-traffic website?

You can, but small samples make modest effects difficult to estimate reliably. Consider larger, well-researched changes and collect qualitative evidence alongside the numbers. Sometimes the correct decision is to postpone quantitative testing and fix clear research or usability problems first.

### Does a non-significant result mean the change has no effect?

No. It means the experiment did not provide sufficient evidence of a difference under the chosen method. The true effect may be smaller than the test was designed to detect. Examine the estimate and uncertainty rather than reducing the outcome to “failed.”

### Does an A/B test winner guarantee a permanent conversion lift?

No. The result comes from a particular audience, implementation, and period. Seasonality, traffic sources, competing changes, and visitor behavior can change. Monitor the important metrics after rollout and retain the original experiment record.

## The useful way to think about A/B testing

A/B testing is not a machine for making every version a winner. It is a way to make a comparison under explicit rules, quantify what remains uncertain, and make a better decision than intuition alone would allow.

Start with a real problem. Define the outcome before looking at the result. Check the data before celebrating the uplift. Keep the record—even when the answer is “we do not know yet.”
