---
title: "Shopify A/B Testing Without Apps That Slow Your Store"
seoTitle: "Shopify A/B Testing Without Slowing Your Store"
description: "Run A/B tests, popups and heatmaps on Shopify from one script tag in theme.liquid instead of stacking apps. What to test on product, collection and cart pages, and how to keep the store fast."
pubDate: 2026-04-13
updatedDate: 2026-12-03
author: "PulseCRO Team"
tags: ["a/b testing", "shopify", "cro", "site speed"]
image: /blog/images/2026-04-13-shopify-ab-testing-2026.webp
imageAlt: "Shopify A/B Testing Without Apps That Slow Your Store"
faqs:
  - q: "Can I A/B test on Shopify without installing an app?"
    a: "Yes. You can paste one script tag into your theme's layout/theme.liquid file (or add it through Google Tag Manager). PulseCRO then runs A/B tests, exit-intent popups, slide-ins, forms and heatmaps from that one snippet, with no Shopify app to install."
  - q: "Will an A/B testing script slow down my Shopify store?"
    a: "The PulseCRO snippet loads in the background (async), so your page shows first. Only while an A/B or redirect test is live on a page does that page stay hidden for a moment until the change is applied, so visitors don't see the old version flash. Popups and heatmaps never hide the page."
  - q: "Can I A/B test the Shopify checkout?"
    a: "Not with a snippet in theme.liquid. Your theme file does not control Shopify's checkout pages, so the snippet doesn't run there. Test the steps before checkout instead: product pages, collection pages, the cart page and the checkout button."
  - q: "Do I need to reinstall the snippet if I change my Shopify theme?"
    a: "Yes. The snippet lives in your current theme. If you publish a different theme, add the snippet to its theme.liquid too, then click Verify installation in PulseCRO again."
  - q: "Is it free?"
    a: "PulseCRO's Free plan includes one live experience (for example an A/B test or an exit-intent popup) plus one heatmap on one website, with 10,000 events and 10,000 heatmap clicks a month. Pro is $20/month and adds more experiences, redirect tests, audience rules and banners."
---

Most Shopify stores collect apps the same way: one for popups, one for reviews, one for heatmaps, one for A/B tests. Each one can add its own scripts to every page. Over time the store gets slower, and nobody is quite sure which app is doing what.

You don't need a separate app for each conversion tool. This guide shows how to run A/B tests, popups and heatmaps on Shopify from **one script tag**, what to test on each type of page, and how to keep the store fast while you do it.

## Why stacking apps slows your store

Every app that changes what shoppers see has to load code in the browser. That usually means:

- Extra JavaScript files on every page, even pages where the app does nothing.
- Several tools each watching clicks and scrolls separately.
- Leftover code from apps you uninstalled, if they added it to your theme directly.

None of these apps is necessarily bad on its own. The problem is the total. A popup app, a heatmap app and a testing app doing three similar jobs is three sets of scripts where one would do.

### Check what you already have

Before adding anything, take ten minutes to audit:

1. Go to **Settings → Apps and sales channels** in your Shopify admin and list every app.
2. For each one, ask: is it still used? Does it show something to shoppers, or only work in the admin?
3. Open **Online Store → Themes → Edit code → layout/theme.liquid** and look for script tags or snippet includes from apps you no longer use.
4. Run your product page through a speed test such as Google PageSpeed Insights before and after you clean up, so you can see what changed.

Remove what you don't use. Be careful when deleting code from theme.liquid: duplicate your theme first (**… → Duplicate**) so you can roll back.

## One script tag instead of several apps

PulseCRO is one snippet that handles A/B tests, exit-intent popups, slide-ins, banners, inline lead forms and heatmaps. You add it once, then create and change everything in the dashboard at app.pulsecro.com. No more theme edits after the first install.

### Install in theme.liquid

These are the same steps as in our help article, [Install PulseCRO on Shopify](/help/install-on-shopify/):

1. In PulseCRO, open your container and click **Settings**.
2. Under **Install the tracking snippet**, click **Copy**.
3. In your Shopify admin, go to **Online Store → Themes**.
4. Next to your current theme, click the **…** menu and choose **Edit code**.
5. Open **layout/theme.liquid**.
6. Paste the snippet inside the `<head>` section, right after the opening `<head>` tag.
7. Click **Save**.
8. Back in PulseCRO, click **Verify installation**. You should see **Snippet detected**.

Three things to know:

- **The snippet lives in your current theme.** If you publish a different theme later, add the snippet to that theme too and verify again.
- **Use your live store address** in your container settings (your own domain if you have one).
- **Password-protected stores can't be verified.** Verify once the store is open to the public.

### Or install through Google Tag Manager

If your store already uses Google Tag Manager, you can add the snippet as a **Custom HTML** tag with the **Initialization - All Pages** trigger, then submit and publish the GTM container. Full steps: [Install PulseCRO with Google Tag Manager](/help/install-with-google-tag-manager/).

GTM is fine for popups, slide-ins, forms and heatmaps. For A/B tests that change the page, it has one downside: GTM loads later than a snippet placed directly in your theme, so visitors can briefly see the original page before the change appears. If you plan to run A/B tests on product or collection pages, put the snippet in theme.liquid instead.

## How the snippet keeps your store fast

There are two parts to speed when testing: how the script loads, and whether the page flickers.

### The snippet loads async

The PulseCRO snippet loads in the background. Your page shows first; the snippet doesn't block it from rendering. On pages where nothing is running, PulseCRO sends no tracking at all.

### Anti-flicker only where a test is live

"Flicker" is when a shopper sees your original headline for a split second before the test version replaces it. Testing tools prevent it by hiding the page briefly until the change is applied. Some setups hide every page, all the time, just in case.

PulseCRO only hides the page while an A/B or redirect test is live on it. Popups, slide-ins, forms and heatmaps never hide the page. So a store running only an exit-intent popup and a heatmap pays no anti-flicker cost at all.

For more on how flicker and page speed interact, see [A/B testing flicker and Core Web Vitals](/blog/ab-testing-flicker-core-web-vitals-2026/).

### Speed habits that matter more than any tool

- **Stop tests when they finish.** Declare a winner, then build the winning change into your theme when you can, so the snippet isn't doing that work forever.
- **Keep images in variants small.** If a variant swaps in a new product photo, compress it first.
- **Don't run two tools that do the same job.** If PulseCRO handles your popups, remove the old popup app.

## What to test on Shopify pages

Pick the page closest to revenue that has enough traffic. For most stores that is the product page.

### Product pages

The product page is where shoppers decide. Ideas worth testing:

| Element | Test idea | Objective |
|---|---|---|
| Add to cart button | "Add to cart" against copy that says what happens next, such as "Add to bag, ships tomorrow" (only if true) | Clicks on the add-to-cart button |
| Price area | Show delivery time or free-shipping threshold next to the price | Add-to-cart clicks |
| Reviews | Move the star rating and review count up, near the title | Add-to-cart clicks |
| Trust line | "Free returns" or "Cash on delivery available" under the button, if true | Add-to-cart clicks |
| Description | Short bullet benefits above a long paragraph | Add-to-cart clicks |
| Image order | Product in use first, against product on white first | Add-to-cart clicks |

To count add-to-cart clicks, add a custom **Click** objective and enter the button's CSS selector. In many Shopify themes the add-to-cart button has `name="add"`, so `button[name="add"]` often works, but check your own theme with your browser's inspect tool.

### Collection pages

Collection pages help shoppers find the right product. Ideas:

- **Product card details.** Show the star rating or a short benefit line on each card.
- **Sort order.** Best sellers first against newest first, if your theme lets you set the default.
- **Banner at the top.** A short message about delivery or returns against no message.
- **Quick add.** If your theme has a quick-add button, test its text.

The objective is usually clicks on product cards, or add-to-cart clicks if you have quick add.

### Cart page

The cart is the last page before checkout that your theme controls. Ideas:

- **Checkout button text.** "Check out" against "Check out securely".
- **Free-shipping message.** "Add a little more for free delivery", using your own threshold.
- **Trust and payment logos** under the checkout button.
- **Fewer distractions.** Hide a "continue shopping" link or an upsell block and see if more people check out.

The objective is clicks on the checkout button.

If your theme uses a cart drawer that slides open instead of a cart page, preview your variant carefully: the drawer only appears after a click, so check that your change shows up where you expect. See [Preview a variant before going live](/help/preview-a-variant/).

### What you can't test with a theme snippet

Your theme.liquid file does not control Shopify's checkout pages, so the snippet doesn't run there. Don't plan tests on checkout fields or the thank-you page. Focus on the steps before checkout, where your theme is in charge.

## Not enough traffic for a test? Start here

An A/B test needs a fair amount of traffic to give a reliable answer. If your product page gets fewer than a few hundred visitors a day, a test can take a long time. PulseCRO shows a **Sample size estimate** before you start, and you can also use our [sample size calculator](/tools/sample-size-calculator/).

On lower traffic, start with:

1. **A heatmap** on your top product page. It's free on every plan and shows where shoppers click and how far they scroll. See [Run a heatmap](/help/run-a-heatmap/).
2. **An exit-intent popup** with a real offer or a question. Exit-intent popups are on every plan, including Free. See [Create an exit-intent popup](/help/create-an-exit-intent-popup/).

Both run from the same snippet you already installed.

## Your first Shopify test, step by step

1. Install the snippet in theme.liquid and verify it.
2. Click **New Experience**, choose **Test a change to a page**, and enter your best-selling product page as the **Editor page URL**.
3. Click **Add variant**. Your page opens in the visual editor.
4. Change one thing, such as the add-to-cart button text. Check desktop and mobile widths.
5. Save and close the editor.
6. Under **Objectives**, add a custom **Click** objective for the add-to-cart button.
7. If the test should run on every product page, edit **Page targeting** to match URLs that contain `/products/`. Make sure the element you changed exists on all of them.
8. Preview the variant, then click **Start**.
9. Leave it running for at least a full week. PulseCRO only unlocks **Declare Winner** after at least 7 days, with at least 100 visitors and 25 conversions per version, and once the leader reaches your confidence threshold. See [Reading your results](/help/reading-your-results/).

Full walkthrough: [Run an A/B test with the visual editor](/help/run-an-ab-test/).

## What it costs

| | Free | Pro | Pro Plus |
|---|---|---|---|
| Price | $0 | $20/month | $99/month |
| Websites | 1 | 5 | Unlimited |
| Live experiences | 1 + 1 heatmap | 20 + 1 heatmap | Unlimited |
| Events per month | 10,000 | 200,000 | Unlimited |
| Heatmap clicks per month | 10,000 | 200,000 | Unlimited |

A/B tests, exit-intent popups and standalone heatmaps are on every plan. Pro adds redirect tests, banners, audience rules (for example mobile only), scheduling and all four popup triggers. Pro has a 14-day free trial with no credit card. Details on [plans and pricing](/plans-and-pricing/).

For more Shopify ideas, see [Shopify A/B testing for Indian D2C brands](/blog/shopify-ab-testing-india/) and [free exit-intent popups on Shopify](/blog/shopify-exit-intent-popup-free/).

## Summary

- Audit your apps first. Remove anything you don't use.
- Replace separate popup, heatmap and testing apps with one snippet in theme.liquid.
- Use theme.liquid rather than GTM if you'll run A/B tests, to avoid flicker.
- Test product pages first, then collection and cart pages. Leave checkout alone.
- On low traffic, start with a heatmap and an exit-intent popup.

[Create a free PulseCRO account](https://app.pulsecro.com/auth/sign-up) and install the snippet on your store.
