---
title: "Install PulseCRO on any HTML site"
description: "Add the PulseCRO snippet to any HTML website you or your developer can edit directly, where to paste it in the page, and how to check it works."
section: "Install"
order: 1
updatedDate: 2026-12-07
start: 2
next: check-it-works
where: "Containers › your container › Settings › Install the tracking snippet"
---

If your site is built with plain HTML, a template system or your own code, you add the snippet to the `<head>` of every page. You only do this once per website.

## Copy your snippet

1. In PulseCRO, open your container and click **Settings**.
2. Under **Install the tracking snippet**, click **Copy**.

![Container settings with the snippet and the Copy button](/help/images/install-on-any-website-1.webp)

The snippet is a single `<script>` tag that is unique to your container. Do not edit it.

## Add it to your site

1. Open your site's HTML, or the shared template or layout file that every page uses.
2. Paste the snippet inside the `<head>` section, near the top. Right after the opening `<head>` tag is best.
3. Make sure it is on every page, not just the home page.
4. Save and publish your site.

If someone else looks after your website, click **Email this to my developer** under the install steps. It opens your own mail app with the snippet and instructions ready to send. PulseCRO does not send anything itself.

## Verify the install

1. Back in your container's **Settings**, click **Verify installation**.
2. When it works you will see **Snippet detected**, and the container shows **Verified**.

PulseCRO checks the page at the website address saved in your container, so the snippet must be in the HTML of that page and the page must be public.

## Good to know

- The snippet loads in the background, so your page appears first. Only while an A/B or redirect test is live does the page stay hidden for a moment until the test is applied, so visitors do not see the old version flash. Popups and heatmaps never hide the page.
- Pages added later pick up the snippet automatically as long as they use the same template.

Not detected? See [Verify says "not found"](/help/verify-says-not-found/).
