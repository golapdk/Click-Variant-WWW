---
title: "Check that PulseCRO is working"
description: "Make sure the PulseCRO snippet is found on your site before you start your first test, and what to do if the check says it is missing."
section: "Get started"
order: 3
start: 3
updatedDate: 2026-12-07
where: "Containers › your container › Settings"
next: run-an-ab-test
---

After you add the snippet to your site, check that PulseCRO can see it. This takes one click.

## Run the check

1. Open your container and click **Settings**.
2. Under **Verify the installation**, click **Verify installation**.

PulseCRO's server opens the website address saved in your container and looks for your snippet in the page.

## What you should see

When it works, the box says **Snippet installed & verified** and **Tracking is active on** your website address.

![Container settings with "Snippet installed & verified" and the Re-verify button](/help/images/check-it-works-1.webp)

If you change your site later, click **Re-verify** to check again.

## If it says "Snippet not found"

The usual reasons are: the change is not published yet, a cache is still serving the old page, or the website address in your container is not the page you edited. Work through [Verify says the snippet is not found](/help/verify-says-not-found/).

## Good to know

- The check only looks at the one page saved as your **Website Domain**. Make sure the snippet is on every other page too, usually by adding it to the shared template.
- Verified does not mean a test is running. Nothing changes on your site until you start an experience.
