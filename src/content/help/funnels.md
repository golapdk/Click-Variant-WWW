---
title: "Funnels: track steps in order"
description: "Build a funnel goal, such as sign-up started then account created, and see at which step visitors drop off and how each variant changes that."
section: "Goals and tracking"
order: 4
updatedDate: 2026-12-08
where: "Containers › your container › Custom Objectives › New Objective › Funnel"
---

A funnel is a goal with steps, for example "viewed sign-up page", then "account created". It shows how many visitors reach each step, so you can see where people give up.

## Create a funnel

1. Open your container and click **Custom Objectives**, then **New Objective**.
2. Name it, for example "Sign-up funnel".
3. Set **Objective Type** to **Funnel**.
4. Add each step under **Funnel Steps**, in order. A step can be a **Click**, a **View**, a **Hover** or a **Custom event**.
5. Click **Create objective**.

![A funnel goal with two custom event steps](/help/images/funnels-1.webp)

Steps on pages PulseCRO can't see (a server-side sign-up, a payment) should be [custom events](/help/custom-events/). Steps on another subdomain need [Track across subdomains](/help/track-across-subdomains/).

## Add it to a test

Open the experience, click **Add objective** in **Objectives** and choose the funnel. (**Add objective** shows only while the experience is stopped. Stop it first if it is live.) Make it the **Primary objective** if the funnel's last step is what you want to improve.

## Read the results

Open the experience, click **Reports**, then **Objectives**. You see how many visitors in each version reached each step. Funnel analysis in reports is on the Pro and Pro Plus plans.

## Measure without changing anything

To watch a funnel without testing a change, create an A/B test whose variant has no changes, and add the funnel as its primary goal. Both versions are the same page, so the report is simply your funnel's numbers.
