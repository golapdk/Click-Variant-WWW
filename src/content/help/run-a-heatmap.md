---
title: "Run a heatmap (click and scroll map)"
description: "Create a free heatmap experience in PulseCRO and read where visitors click and how far they scroll, to find what to fix or test first."
section: "Experiences"
order: 1
updatedDate: 2026-12-07
where: "Containers › your container › New Experience › See where people click"
---

A heatmap records where visitors click and how far they scroll on a page. It has no variants and no goal, so it takes a minute to set up. Standalone heatmaps are free on every plan, and one live heatmap does not count toward your live experience limit.

## Create the heatmap

1. Open your container and click **New Experience**.
2. Enter a name, for example "Home page heatmap".
3. Under **What do you want to do?**, choose **See where people click**.
4. Check the **Page URL**. It is pre-filled with your verified domain; change it to the page you want to track.
5. Click **Create experience**.

![The New experience drawer with "See where people click" selected](/help/images/run-a-heatmap-1.webp)

## Choose the pages and start

1. On the experience page, check **Page targeting**. By default it matches the exact page URL you entered. To track a group of pages, edit the rule and use **contains** or **starts with**, for example a URL path that contains `/blog`.
2. Click **Start**, then **Start experience**.

## Read the heatmap

1. Open the experience and click **Reports**.
2. Click **Open Heatmap**.
3. Choose what to show:
   - **All Clicks**: every click.
   - **Dead Clicks**: clicks on things that are not clickable, a sign of confusion.
   - **Rage Clicks**: fast repeated clicks on the same spot, a sign of frustration.
   - **Scroll Map**: how far down the page visitors get.
4. Filter by device (All devices, Desktop, Tablet, Mobile) and by date (All time, Last 7, 30 or 90 days).
5. If the heatmap covers several pages, pick one from the **Pages** list.

Data appears once visitors start using the page. Give it a few days of normal traffic before drawing conclusions.

## Limits

Heatmap clicks have their own monthly allowance: 10,000 on Free, 200,000 on Pro and unlimited on Pro Plus. When you reach it, your site keeps working and PulseCRO stops recording new clicks until the next month or until you upgrade.

Seeing a heatmap for each variant of an A/B test (the heatmap overlay on A/B results) needs Pro or higher.
