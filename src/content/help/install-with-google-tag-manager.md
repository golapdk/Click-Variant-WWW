---
title: "Install PulseCRO with Google Tag Manager"
description: "Add the PulseCRO snippet as a Custom HTML tag in Google Tag Manager, set it to fire on all pages, publish the container and check it works."
section: "Install"
order: 4
updatedDate: 2026-12-07
where: "Containers › your container › Settings › Install the tracking snippet"
---

If your site already uses Google Tag Manager (GTM), you can add PulseCRO there without touching your site's code.

## Add the tag

1. In PulseCRO, open your container, click **Settings** and click **Copy** on the snippet.
2. In Google Tag Manager, open the container for your website.
3. Go to **Tags → New** and choose **Custom HTML** as the tag type.
4. Paste the snippet into the HTML box.
5. Under **Triggering**, choose **Initialization - All Pages**. If you do not see it, use **All Pages**.
6. Save the tag.
7. Click **Submit** and publish the container.

![Container settings with the snippet and the Copy button](/help/images/install-on-any-website-1.webp)

Publishing is the step people most often miss. Preview mode is not enough: PulseCRO checks your published GTM container.

## Verify the install

1. In PulseCRO, click **Verify installation** in your container's **Settings**.
2. PulseCRO finds the GTM container on your page and looks for the snippet inside it. When it works you will see **Snippet detected**.

## Good to know

- Popups, slide-ins, banners, forms and heatmaps work well through GTM.
- A/B tests that change the page may flicker when loaded through GTM: visitors can briefly see the original page before the change appears, because GTM loads later than a snippet placed directly in the page. For A/B tests on important pages, consider adding the snippet directly to your site's `<head>` instead. See [Install PulseCRO on any HTML site](/help/install-on-any-website/).
- If you use a consent tool through GTM, see [Wait for cookie consent](/help/consent-mode/).

Not detected? See [Verify says "not found"](/help/verify-says-not-found/).
