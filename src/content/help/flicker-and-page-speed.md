---
title: "Flicker and page speed: how the snippet avoids both"
description: "Why visitors might briefly see the original page in an A/B test, how PulseCRO hides it, and how to keep your site fast."
section: "Troubleshooting"
order: 10
updatedDate: 2026-12-03
---

"Flicker" is when a visitor sees the original page for a moment before the A/B test version appears. It makes a test look broken and can bias results, so PulseCRO tries hard to avoid it without slowing your site down.

## What the snippet does

- **Only when it is needed.** Hiding the page is only needed for A/B tests and redirect tests, because they change the page itself. Popups, banners, slide-ins, forms and heatmaps appear on top of the page and never hide it.
- **The snippet remembers.** After each visit, the snippet notes whether your site has a live A/B or redirect test. On the next page view, if it has one, the page is hidden for a very short time while the test version is applied, then shown.
- **Never longer than one second.** If anything is slow, the page is shown anyway after one second. Your site can never stay blank.
- **The rest loads in the background.** The main script loads asynchronously, so your page keeps rendering while it downloads.

## How to keep flicker away

1. **Put the snippet directly in the `<head>`**, as high as you can. This is the fastest option.
2. **Google Tag Manager works, but loads later.** For popups, banners and heatmaps that's fine. For A/B tests on important pages, the direct snippet is better. See [install with Google Tag Manager](/help/install-with-google-tag-manager/).
3. **Don't delay the script.** Speed plugins with "delay JavaScript until interaction" or "load on scroll" settings make A/B tests appear late. Exclude the PulseCRO snippet from those settings.
4. **Test with "See it again".** Open your page with the preview link from the experience to check what visitors see.

## Does it slow my site down?

The snippet loads asynchronously and the page is only hidden while a page-changing test is live, for at most one second. In our own measurement on a slow phone connection, adding the snippet to the PulseCRO homepage changed the time to show the main content by about 30 ms.
