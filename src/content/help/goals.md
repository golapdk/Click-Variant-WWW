---
title: "Goals: choose what counts as success"
description: "What a goal (objective) is in PulseCRO, the goal types you can choose from, and how to add one to an A/B test, popup or banner to measure success."
section: "Goals and tracking"
order: 1
updatedDate: 2026-12-07
where: "Containers › your container › Custom Objectives"
next: reading-your-results
---

A goal is the thing you want visitors to do: click a button, see a page, send a form or sign up. PulseCRO counts how many visitors in each version do it. That is how it knows which version wins. In the dashboard, goals are called **objectives**.

## Goals you get for free

Every experience already counts **Pageviews**. Under **Choose from list** you can also add built-in goals such as **Scroll**, **Outbound Link Click**, **File Download**, **Dead Click Rate** and **Time on Page**. You don't need to set these up.

## Create your own goal

1. Open your container and click **Custom Objectives**.
2. Click **New Objective**.
3. Give it a name people will understand, for example "Add to cart click".
4. Choose the **Objective Type**:
   - **Regular**: one action, for example a button click.
   - **Funnel**: steps in order, for example "Checkout started" then "Order placed". See [Funnels](/help/funnels/).
5. Under **Tracked Action**, choose the **Action**:
   - **Click**: a visitor clicks something.
   - **View**: something appears on screen.
   - **Hover**: a visitor moves the mouse over something.
   - **Custom event**: your site's own code says when it happens. See [Custom events](/help/custom-events/).
6. For Click, View and Hover, tell PulseCRO which element. Click **Pick element** to choose it on your page, or type a selector (for example `#buy-now` or `.checkout-cta`).
7. Click **Create objective**.

![The New Objective form with Objective Name, Objective Type and Tracked Action](/help/images/goals-1.webp)

## Add the goal to an experience

1. Open the experience (A/B test, popup, banner, slide-in or form).
2. In **Objectives**, click **Add objective**, then **Choose from list** (or **Create custom** to make a new one here).
3. Pick one **Primary objective**. This is the goal that decides the winner.
4. Add any **Additional objectives** you also want to watch.

![The Objectives box on an experience, with a primary objective and additional objectives](/help/images/goals-2.webp)

You can change goals only while the experience is stopped, so that one result never mixes two ways of counting.

## Good to know

- One goal can be used by many experiences on the same website.
- Choose a primary goal close to the change you made. If you test a button, its click is a better primary goal than "order placed" a few pages later; add the order as an additional goal.
