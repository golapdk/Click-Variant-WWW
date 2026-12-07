---
title: "See experiment results in Google Analytics 4"
description: "PulseCRO adds experiment events and a user property to GA4, so you can build audiences and slice any GA4 report by variant."
section: "Results"
order: 20
updatedDate: 2026-12-07
where: "Containers › your container › Settings › Analytics Integrations"
---

PulseCRO reports results itself, but many teams also want variants inside Google Analytics 4: to see revenue, retention or any other GA4 report split by version, or to build an audience of everyone who saw a variant.

## What the snippet sends (automatic)

If your page already loads Google Tag Manager or GA4 (`gtag`), the snippet adds these when a visitor is first put into a version of an experience (A/B and redirect tests, popups, banners, slide-ins and forms; not heatmaps, which have no versions). Nothing to set up.

| What | Name | Includes |
|---|---|---|
| Event when a visitor is put in a version | `experiment_viewed` | `experiment_id`, `experiment_name`, `variant_id`, `variant_name`, `is_control`, `page_url` |
| Event when a goal is reached | `experiment_conversion` | the same, plus `goal_name`, and `value` + `currency` for revenue goals |
| User property (gtag sites) | `cv_exp_<experiment id>` | the version name, for the whole session |

With Google Tag Manager the events arrive in the `dataLayer`. Create a GA4 Event tag in GTM that fires on the custom event `experiment_viewed` (and `experiment_conversion`) and passes the parameters above.

## Build an audience of a variant

1. In GA4, register `variant_name` (event-scoped) or `cv_exp_<id>` (user-scoped) as a custom dimension: Admin → Custom definitions.
2. Admin → Audiences → New audience → condition: event `experiment_viewed` where `variant_name` = *Variant B* (or the user property `cv_exp_<id>` = *Variant B*).
3. Use the audience in reports, or in Google Ads for remarketing, if your consent setup allows it.

Custom dimensions only fill from the day you create them, so set them up before the test starts.

## Server-side forwarding (optional)

For sites without GTM or gtag on the page, or ad blockers that stop them, open the website's **Settings → Analytics Integrations** and enter your GA4 **Measurement ID** and **API secret** (or a Segment write key). PulseCRO then also sends variant assignments and conversions from its server.

![Analytics Integrations in container settings, with the GA4 Measurement ID and API Secret](/help/images/google-analytics-4-1.webp)

## Consent

Events added to your page's GTM or gtag follow your own Google consent settings. With PulseCRO's [consent mode](/help/consent-mode/) on, the snippet waits for consent before it does anything.
