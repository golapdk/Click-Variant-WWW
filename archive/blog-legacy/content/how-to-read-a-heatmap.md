---
title: "Free Heatmaps: How to Read Them (and What to Fix Next)"
seoTitle: "How to Read a Heatmap: Free Guide with Examples"
description: "How to read click maps, dead clicks, rage clicks and scroll maps, how much data you need, the common misreadings, and five fixes people make after reading a heatmap."
pubDate: 2026-12-03
author: "PulseCRO Team"
tags: ["heatmap", "click map", "scroll map", "rage clicks", "cro", "how-to"]
faqs:
  - q: "How do you read a heatmap?"
    a: "Start with one page, one device type and at least a full week of data. Look at the click map for where people click (and what they ignore), then dead clicks and rage clicks for confusion and frustration, then the scroll map for how far people get. Compare what you see with what you want visitors to do on that page."
  - q: "What is a dead click?"
    a: "A click on something that isn't clickable, such as an image, a heading or text that looks like a link. It usually means visitors expect something to happen and nothing does."
  - q: "What is a rage click?"
    a: "Fast, repeated clicks on the same spot. It usually signals frustration: a button that doesn't respond, a slow-loading element or something that looks broken."
  - q: "How much data does a heatmap need?"
    a: "There's no single number. Collect at least a full week so weekdays and weekends are both covered, look at each device type separately, and wait until the overall pattern stops changing as new data comes in. Small pages with little traffic need longer."
  - q: "Are there free heatmap tools?"
    a: "Yes. PulseCRO's Free plan includes one live heatmap with 10,000 heatmap clicks per month, alongside one other experience such as an A/B test or exit-intent popup. Microsoft Clarity is another free option, as of late 2026, with heatmaps and session recordings."
pulsecro:
  title: "Get a heatmap of your page"
  steps:
    - "Open your container and click <strong>New Experience</strong>, choose <strong>Heatmap</strong> and pick the page."
    - "Click <strong>Start experience</strong>. Clicks are collected from real visitors from that moment on."
    - "Open the heatmap and switch between <strong>All Clicks</strong>, <strong>Dead Clicks</strong>, <strong>Rage Clicks</strong> and <strong>Scroll Map</strong>, or filter by device."
---

A heatmap shows where visitors click and how far they scroll, as colour on top of your page. It's one of the quickest ways to see what people actually do on a page, without asking them.

It's also easy to misread. This guide covers each type of map, how much data you need before you trust one, the mistakes people make, and five fixes that commonly come out of a heatmap review.

## The four views you'll use

Most heatmap tools offer the same core views. In PulseCRO they are **All Clicks**, **Dead Clicks**, **Rage Clicks** and **Scroll Map**.

### Click map (all clicks)

The click map shows every click on the page. Warm colours (red, orange) mean many clicks; cool colours (blue, green) mean few.

What to look for:

- **Is your main button getting clicks?** If the button you care about is cool and something else is hot, visitors are being pulled elsewhere.
- **Which links compete with it?** Navigation menus, "Learn more" links and footer links often take more clicks than the main action.
- **What gets ignored?** Sections you spent time on that get almost no clicks may not be needed, or may not be seen (check the scroll map).
- **Clicks on things that aren't links.** These lead you to dead clicks.

### Dead clicks

A dead click is a click on something that isn't clickable. Common examples:

- Product images visitors expect to open larger.
- Underlined or coloured text that looks like a link.
- Icons and feature cards that look like buttons.
- Prices, plan names or badges people want more detail on.

Dead clicks tell you what visitors expected. Each cluster is a small question: "Why did they think this would do something, and what did they want to happen?"

### Rage clicks

Rage clicks are fast, repeated clicks on the same spot. They're a sign of frustration. Typical causes:

- A button that doesn't respond, or responds slowly.
- A form submit button that fails silently on an error.
- An image carousel arrow that doesn't move.
- An element covered by something invisible, such as a cookie banner or chat widget.

Rage clicks are usually the most urgent thing on a heatmap, because they often point to something broken.

### Scroll map

The scroll map shows how far down the page visitors get. The top is usually warm (almost everyone sees it) and the colour cools as fewer people scroll further.

What to look for:

- **Where the big drop happens.** A sharp change in colour often sits at a section that looks like the end of the page, such as a wide banner or a big gap.
- **Where your key content sits.** If your main button, pricing or best testimonial is below the point most people reach, they don't see it.
- **The difference between mobile and desktop.** Pages are much longer on phones, so the same section can be seen by most desktop visitors and few mobile ones.

## How much data you need

A heatmap isn't a statistical test, so there's no exact sample size. But a heatmap built on too little data shows random noise as if it were a pattern. Practical rules:

1. **Collect at least one full week.** Weekday and weekend visitors behave differently. A full week covers both.
2. **Read each device separately.** Mobile, tablet and desktop layouts put elements in different places. Mixing them blurs the map. In PulseCRO, filter by **Desktop**, **Tablet** or **Mobile**.
3. **Wait for the pattern to settle.** Look at the map, then look again a few days later. If the hot spots have stopped moving, you have enough. If they still shift, keep collecting.
4. **Be careful with small clusters.** A handful of rage clicks in one corner might be one frustrated person. Look for patterns that repeat across many visitors.
5. **Don't change the page while collecting.** If you edit the page halfway, clicks from the old layout land on the new one in the wrong places. Start a fresh heatmap, or use the date filter to look only at data after the change.

Low-traffic pages need longer. If a page gets only a few visits a day, a heatmap there may take weeks to show a reliable pattern. Start with your busiest pages.

## Common misreadings

### "Hot means good"

A hot area means many clicks, not good clicks. A hot navigation menu on a landing page can mean visitors are looking for information the page doesn't give them. A hot image can mean dead clicks. Always ask whether the clicks lead toward your goal.

### "No clicks means no one cares"

Visitors read headlines, prices and reviews without clicking them. A cool area on the click map can still be doing its job. Check the scroll map: if people reach that section and keep scrolling to your button, the section may be fine.

### "Mixing every device into one map"

On desktop, your button might sit in the right-hand column. On mobile it sits below three screens of content. A combined map averages two different pages into one confusing picture. Read them separately.

### "Ignoring moving parts"

Carousels, sliders, sticky headers, popups and expanding menus change what's under the cursor. Clicks on slide three of a carousel can appear on top of slide one in a screenshot. Treat heatmaps of moving elements with care, and check them in your browser.

### "The fold is a fixed line"

There is no single fold. It depends on the screen. Use the scroll map to see how far people actually get, rather than assuming everything above a certain pixel is seen.

### "The heatmap proves the fix will work"

A heatmap shows a problem. It doesn't prove a fix. Moving the button up might help, or it might not. If the page has enough traffic, A/B test the change. If not, make the change and compare a new heatmap and your conversions before and after, knowing that other things can change in the meantime.

## Five fixes people make after reading a heatmap

These are common changes that come out of a heatmap review. Whether they help on your page is something to check, not assume.

### 1. Make dead-click elements do something

If visitors click product images, let the image open larger. If they click a feature card, link it to the right section. If they click text that only looks like a link, change its style so it doesn't.

### 2. Move the main action above the big scroll drop

If the scroll map shows most visitors stop before your main button or form, move it higher, or add a second button earlier on the page. On mobile, put the main button in the first screen.

### 3. Fix what causes rage clicks

Open the page on the device and browser where the rage clicks happen and try the element yourself. Common fixes: a slow button that needs a loading state, a broken link, a form that needs a clear error message, or an overlay blocking the element.

### 4. Remove or tone down competing links

If the navigation menu or a secondary link takes clicks from your main button on a landing page, test removing it or making it less prominent. Keep links visitors need, such as a way to see pricing.

### 5. Reorder or cut sections people skip

If visitors scroll quickly past a section and rarely interact with it, try moving your strongest content (reviews, a clear price, a guarantee) up and the weaker section down, or remove it.

After any of these, test the change if your traffic allows. In PulseCRO, the heatmap and the A/B test run from the same snippet. On Pro and above, you can also see a heatmap for each variant of an A/B test, so you can check whether the new version changed where people click.

## Free heatmap options

### PulseCRO

PulseCRO's Free plan includes one live heatmap with **10,000 heatmap clicks per month**, on one website. One live heatmap doesn't count toward your plan's experience limit, so on Free it runs alongside one other experience, such as an A/B test, an exit-intent popup or an inline lead form. Pro raises heatmap clicks to 200,000 a month, and Pro Plus is unlimited. When you reach the limit, your site keeps working and PulseCRO stops recording new clicks until next month.

Setting one up:

1. Open your container and click **New Experience**.
2. Choose **See where people click** and enter the page URL.
3. Click **Create experience**, then **Start**.
4. To read it, open the experience, click **Reports**, then **Open Heatmap**.

You can filter by device and by date (all time, last 7, 30 or 90 days), and if the heatmap covers several pages, pick one from the **Pages** list. Full steps: [Run a heatmap](/help/run-a-heatmap/).

### Microsoft Clarity

Microsoft Clarity is a free tool, as of late 2026, with click heatmaps, scroll maps and session recordings, and it flags dead clicks and rage clicks too. It's a good choice if you mainly want to watch recordings. It doesn't run A/B tests or popups, so you'd use a separate tool to act on what you find.

Many teams use both: Clarity for recordings and PulseCRO for heatmaps tied to the tests and popups they run. For a wider comparison, see [best heatmap tools](/blog/2026-04-25-heatmap-tool-india-2026/) and [heatmap vs session recording](/blog/heatmap-vs-session-recording/).

## A simple heatmap review routine

1. Pick your most important page with steady traffic.
2. Run a heatmap for at least a week.
3. Read mobile first if most of your traffic is mobile, then desktop.
4. Check rage clicks first (bugs), then dead clicks (expectations), then the click map (competition), then the scroll map (what's seen).
5. Write down two or three problems, not ten.
6. Fix the clearest bug straight away. Test the rest one at a time.
7. Run a new heatmap after the change.

If you're not sure what to test after reading your heatmap, see [what to A/B test first](/blog/what-to-ab-test-first/).

[Create a free PulseCRO account](https://app.pulsecro.com/auth/sign-up) and start your first heatmap in a couple of minutes.
