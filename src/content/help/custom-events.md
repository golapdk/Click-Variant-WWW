---
title: "Custom events: count anything your site's code knows"
description: "Use pulsecro.track('name') to count sign-ups, purchases or any step PulseCRO can't see on the page, then use those events as goals in your tests."
section: "Goals and tracking"
order: 2
updatedDate: 2026-12-08
where: "Containers › your container › Custom Objectives › New Objective › Action: Custom event"
---

Some things happen where PulseCRO can't see them, for example an account is created on your server, a payment goes through, or a step in a single-page app finishes. For these, your site tells PulseCRO with one line of JavaScript. This is a **custom event**.

## 1. Create the goal

1. Open your container and click **Custom Objectives**, then **New Objective**.
2. Under **Tracked Action**, set **Action** to **Custom event**.
3. Type an **Event name**, for example `account_created`.
4. Click **Create objective**.

The form shows the exact line to add to your site, with your event name in it.

![Custom event goal with the Event name field and the code line to copy](/help/images/custom-events-1.webp)

Event names can use letters, numbers and `_ . : -`, up to 100 characters. Names are case-sensitive: `Signup` and `signup` are different events.

## 2. Add one line to your site

Put this where the thing happens, for example right after a sign-up succeeds:

```js
window.pulsecro && window.pulsecro.track && window.pulsecro.track('account_created');
```

The first two parts make sure nothing breaks if the PulseCRO script is blocked or hasn't loaded.

### If it can happen before PulseCRO has loaded

Use this instead. If PulseCRO is ready it sends the event now; if not, it waits in a queue and is sent when PulseCRO loads. (Don't use the queue on its own: events added to it after PulseCRO has loaded are not sent.)

```js
if (window.pulsecro && window.pulsecro.track) {
  window.pulsecro.track('account_created');
} else {
  window.pulsecro = window.pulsecro || {};
  (window.pulsecro.q = window.pulsecro.q || []).push(['track', 'account_created']);
}
```

## 3. Add the goal to your experience

Open the experience, click **Add objective** in **Objectives**, and choose your new goal. (**Add objective** shows only while the experience is stopped. Stop it first if it is live.) See [Goals](/help/goals/).

## Which test gets the credit

An event counts for a test when the visitor is in that test: the test on the current page, or a test the visitor joined earlier on another page (for example the pricing page they saw before signing up). Visitors who are not in any test are not counted.

If your sign-up happens on another subdomain (for example `app.yoursite.com`), turn on [Track across subdomains](/help/track-across-subdomains/) so it is the same visitor on both.

## Check it works

Open your site, do the action, then in your browser's console run `pulsecro.track('account_created')`. It returns `true` when a live goal uses this name, and `false` when none does (check the spelling). `true` does not mean it was counted: it is counted only if this visitor is in that test. To be sure, open the page with the test first, then do the action. Results appear in **Reports** after a few minutes.
