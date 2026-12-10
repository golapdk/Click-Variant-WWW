---
title: "Wait for cookie consent before tracking"
description: "Turn on consent mode so PulseCRO stores and sends nothing until a visitor agrees, then tell the snippet when consent is given from your cookie banner."
section: "Install"
order: 9
updatedDate: 2026-12-07
where: "Containers › your container › Settings › Wait for visitor consent (GDPR)"
---

If your site asks visitors for consent (for example under GDPR), you can make PulseCRO wait until the visitor agrees to analytics.

## Turn on consent mode

1. Open your container and click **Settings**.
2. Find **Wait for visitor consent (GDPR)**.
3. Switch on **Wait for visitor consent**.

![The "Wait for visitor consent (GDPR)" switch in container settings](/help/images/consent-mode-1.webp)

The setting applies to every page where your snippet is installed. You do not need to change the snippet.

## What visitors see

While a visitor has not agreed, PulseCRO stores and sends nothing, and the visitor sees only your original page: no variants, popups or other experiences. As soon as they accept, PulseCRO starts on the page they are on. If they refuse, PulseCRO stays off for them.

## Consent tools detected automatically

PulseCRO reads the visitor's choice from these tools without any extra setup:

- PulseCRO's own cookie banner (a banner experience with Accept and Decline buttons, Pro plan and above)
- Cookiebot (the statistics category)
- OneTrust (the performance cookies group)
- Google Consent Mode (the analytics_storage setting)

## Using another consent tool

Ask your developer to call this when the visitor accepts analytics cookies:

```
pulsecro.consent(true)
```

and this when they refuse:

```
pulsecro.consent(false)
```

## Good to know

- PulseCRO uses browser storage, not cookies, to remember visitors and their choice.
- With consent mode on, your results only include visitors who agreed, so numbers will be lower than your total traffic.
