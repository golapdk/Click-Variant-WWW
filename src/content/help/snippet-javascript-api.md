---
title: "JavaScript API for your site"
description: "Every command your site's code can call on the PulseCRO snippet: custom events, consent, opt-out and revenue."
section: "Reference"
order: 1
updatedDate: 2026-12-07
---

Once the snippet is on a page, it adds `window.pulsecro`. Your site's code can use these commands. Always check that PulseCRO exists first, so your site works even when the script is blocked.

## Count a custom event

```js
window.pulsecro && window.pulsecro.track && window.pulsecro.track('account_created');
```

- Counts the event for the goals that use this name. See [Custom events](/help/custom-events/).
- Returns `true` if it matched a goal of a test the visitor is in, `false` if not.
- Names: letters, numbers and `_ . : -`, up to 100 characters, case-sensitive.

### Before the script has loaded

```js
window.pulsecro = window.pulsecro || {};
(window.pulsecro.q = window.pulsecro.q || []).push(['track', 'account_created']);
```

Queued events are sent as soon as the script loads.

## Consent

For your own cookie banner or consent tool:

```js
pulsecro.consent(true);   // visitor accepted analytics
pulsecro.consent(false);  // visitor refused
```

Use this with **Wait for visitor consent** in your container settings. See [Consent mode](/help/consent-mode/).

## Opt a visitor out or back in

```js
pulsecro.optOut(); // stop all tracking in this browser, on this site
pulsecro.optIn();  // start again
```

Opt-out is saved per site (per subdomain). It also removes the shared `pulsecro_vid` cookie used by [Track across subdomains](/help/track-across-subdomains/).

## Revenue

To report revenue per version, set these on your order confirmation page **before** the PulseCRO snippet:

```js
window.__cv_order_value = 49.90;   // order total
window.__cv_currency = 'EUR';      // optional
window.__cv_order_id = 'A-1042';   // optional, so a page reload isn't counted twice
```

A revenue table then appears in the experience's **Reports**.

## Cookies and storage

PulseCRO stores a random visitor ID and the versions a visitor was shown in the browser's local storage. With **Track across subdomains** on, it also sets one first-party cookie, `pulsecro_vid`. See [Where your data is stored](/help/where-your-data-is-stored/).
