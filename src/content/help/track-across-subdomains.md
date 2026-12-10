---
title: "Track across subdomains"
description: "Count one visitor across www.yoursite.com and app.yoursite.com with PulseCRO, so your A/B tests, goals and funnels can span both subdomains."
section: "Goals and tracking"
order: 3
updatedDate: 2026-12-07
where: "Containers › your container › Settings › Track across subdomains"
---

Many sites live on more than one subdomain: the marketing site on `www.yoursite.com` and the product on `app.yoursite.com`. Normally each one has its own visitors. Turn on **Track across subdomains** and a visitor counts as **one person** on all of them.

## When to turn it on

Turn it on when a test on one subdomain should be measured on another. For example: you test your pricing page on `www`, and the goal is a sign-up on `app`.

If all your pages are on one domain, you don't need it.

## Turn it on

1. Install the **same snippet** on every subdomain.
2. Open your container and click **Settings**.
3. Switch on **Track across subdomains**.

![The Track across subdomains switch in container settings](/help/images/track-across-subdomains-1.webp)

Only admins and owners can change it.

## What changes

- A visitor keeps the same ID and sees the same version on every subdomain.
- Goals and funnels can count steps on any subdomain, for example a [custom event](/help/custom-events/) fired on `app` after a sign-up.
- PulseCRO adds one first-party cookie, `pulsecro_vid`, on your main domain.

## Which tests show on other subdomains

A test only shows on another subdomain if its page rule allows it:

- A **URL** rule such as "URL contains yoursite.com", or a **subdomain** rule: the test can run on every subdomain.
- A **path** rule such as "path is /pricing": the test stays on the subdomain where you created it.

## Good to know

- Best turned on before you start a test. A few visitors already in a running test may switch version once.
- Opting out with `pulsecro.optOut()` is saved per subdomain, so run your consent banner on each one. It also removes the shared `pulsecro_vid` cookie.
