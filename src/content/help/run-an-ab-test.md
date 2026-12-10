---
title: "Run an A/B test with the visual editor"
description: "Run an A/B test with the PulseCRO visual editor: create a variant of a page without code, choose what counts as success and start the test."
section: "Experiences"
order: 4
updatedDate: 2026-12-07
start: 4
next: goals
where: "Containers › your container › New Experience › Test a change to a page"
---

An A/B test shows different versions of the same page to different visitors, so you can see which one gets more conversions. You make the changes in the visual editor, with no code.

## 1. Create the test

1. Open your container and click **New Experience**.
2. Enter a name and choose **Test a change to a page**.
3. Enter the **Editor page URL**: the page you will open in the visual editor. It must be on your container's domain.
4. Click **Create experience**.

![The New experience drawer with "Test a change to a page" selected](/help/images/run-an-ab-test-1.webp)

## 2. Make a variant

1. Click **Add variant**, give it a name and confirm. Your page opens in the visual editor.
2. Click any text, button or image to select it. Use the panel to change text, images, links and styles, or to hide, delete or duplicate the element.
3. Switch between desktop, tablet and mobile widths to check the result.
4. Use **Undo** or the change history if you make a mistake.
5. Click **Save**, then **Close Editor**.

Your original page stays as it is. To change the variant later, click **Edit** next to it.

## 3. Choose what counts as success

1. In **Objectives**, under **Primary objective**, click **Add objective**.
2. Click **Choose from list** for ready-made measures such as Pageviews or Outbound Link Click, or **Create custom** to count clicks on a specific button: choose the **Click** action and enter the button's CSS selector.
3. The primary objective decides the winner. Add others under **Additional objectives** if you want to track them too. Items marked **High event usage** use up your monthly event allowance faster.

## 4. Check the settings and start

1. **Page targeting** starts as the editor page URL. Edit it if the test should run on more pages.
2. Under **Settings**, adjust the **Traffic split** if you do not want an equal split, and use the **Sample size estimate** to see roughly how many visitors and days you need.
3. Preview your variant first: see [Preview a variant before going live](/help/preview-a-variant/).
4. Click **Start**, then **Start experience**.

PulseCRO tells you what is missing if **Start** is not available, for example "Set a primary objective before starting" or "A variant is open in the editor — close it before starting."

Results appear in **Reports** within about 5 minutes of the first visitors. See [Reading your results](/help/reading-your-results/).
