---
title: "Run a redirect (split URL) test"
description: "Run a redirect (split URL) test: split visitors between two different pages, choose what counts as success and compare which page converts better."
section: "Experiences"
order: 5
updatedDate: 2026-12-07
where: "Containers › your container › New Experience › Compare two different pages"
---

A redirect test, also called a split URL test, sends some visitors to a different page instead of changing the current one. Use it when you have built a completely new version of a page, such as a redesigned landing page. Redirect tests are available on Pro and above.

## Create the test

1. Open your container and click **New Experience**.
2. Enter a name and choose **Compare two different pages**.
3. Enter the base URL: the page visitors will be redirected away from. This is your current page, shown to the **Original** group.
4. Click **Create experience**.

![Redirect test variants with Set URL for each version](/help/images/run-a-redirect-test-1.webp)

## Add the new page

1. Click **Add variant** and give it a name.
2. Click **Set URL** next to the variant.
3. Enter the full address of the new page, starting with `https://`, and click **Save**. Visitors assigned to this variant will be redirected to this URL.
4. Repeat for more variants if you want to compare several pages.

The **Original** stays on the current page. The variants list shows **All URLs set** when every variant has a page.

## Set a goal and start

1. In **Objectives**, add a **Primary objective**, such as a click on your sign-up button. A redirect test can start without one, but the report needs a primary objective to pick a winner.
2. Make sure the PulseCRO snippet is installed on the new page as well, so visitors' actions there are counted.
3. Check **Page targeting** and the **Traffic split** under **Settings**.
4. Click **Start**, then **Start experience**.

## Good to know

- While a redirect test is live, the original page stays hidden for a moment until PulseCRO decides whether to redirect, so visitors do not see it flash.
- If another experience is live on the same URL, PulseCRO warns you. The redirect takes precedence and page changes from the other experience may be ignored.
- In **Reports**, the **Redirect Traffic** section shows how many visitors were sent to each page each day.

See [Reading your results](/help/reading-your-results/) to decide which page wins.
