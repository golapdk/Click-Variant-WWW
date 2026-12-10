---
title: "Install PulseCRO on Shopify"
description: "Add the PulseCRO snippet to your Shopify theme in a few clicks, then check it is found so you can run tests, popups and heatmaps on your store."
section: "Install"
order: 3
updatedDate: 2026-12-07
where: "Containers › your container › Settings › Install the tracking snippet"
---

On Shopify you add the snippet to your theme's main layout file, so it loads on every page of your store.

## Copy your snippet

1. In PulseCRO, open your container and click **Settings**.
2. Under **Install the tracking snippet**, click **Copy**.

![Container settings with the snippet and the Copy button](/help/images/install-on-any-website-1.webp)

## Add it to your theme

1. In your Shopify admin, go to **Online Store → Themes**.
2. Next to your current theme, click the **…** menu and choose **Edit code**.
3. In the file list, open **layout/theme.liquid**.
4. Find the `<head>` tag near the top of the file and paste the snippet inside the `<head>` section, right after the opening `<head>` tag.
5. Click **Save**.

## Verify the install

1. Back in PulseCRO, click **Verify installation** in your container's **Settings**.
2. When it works you will see **Snippet detected**.

## Good to know

- The snippet lives in your current theme. If you switch to a new theme or publish a different one, add the snippet to that theme too, then verify again.
- Make sure the website address saved in your container is your live store address (your own domain if you use one).
- If your store is password-protected, PulseCRO cannot check it. Verify once the store is open to the public.

Not detected? See [Verify says "not found"](/help/verify-says-not-found/).
