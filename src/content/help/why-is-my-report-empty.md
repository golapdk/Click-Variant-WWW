---
title: "Why is my report empty or zero?"
description: "The common reasons a PulseCRO report shows no visitors or no conversions, from a missing snippet to targeting rules, and how to fix each one."
section: "Troubleshooting"
order: 2
updatedDate: 2026-12-07
---

If your report shows no visitors or zero conversions, check these in order.

## 1. It's too soon

Reports refresh about every 5 minutes. Wait a few minutes after your first visitors, then reload.

## 2. The experience isn't live

Open the experience. It must say **Live**. A draft or stopped experience collects nothing.

## 3. The snippet isn't on that page

Open your container's **Settings** and check it says **Snippet installed & verified**. Also make sure the snippet is on the page you are testing, not just the home page. See [Check that PulseCRO is working](/help/check-it-works/).

## 4. The page rule doesn't match

The experience only runs on pages that match its **Page targeting**. Open the targeting and compare **Current rule** with the real address of your page. A common mistake is "URL matches" with `www.` when your site has no `www.`, or the other way round. See [Choose where an experience runs](/help/targeting-and-audience/).

## 5. Visitors, but zero conversions

- No **Primary objective** set: open the experience and check **Objectives**.
- A click goal's selector doesn't match the element anymore (your site changed). Edit the goal and use **Pick element** again.
- A custom event's name doesn't match exactly. Names are case-sensitive. See [Custom events](/help/custom-events/).

## 6. Your own visits

Visitors who opted out, ad blockers that block scripts, and a site [consent](/help/consent-mode/) setting that waits for permission all mean some visits are not counted. Test in a private window and accept cookies.

Still stuck? Email support@pulsecro.com with your website address and the experience name.
