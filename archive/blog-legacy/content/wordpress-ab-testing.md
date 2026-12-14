---
title: "WordPress A/B Testing in 2 Minutes"
seoTitle: "WordPress A/B Testing in 2 Minutes (No Code)"
description: "Install PulseCRO on WordPress with our plugin or WPCode, then run your first A/B test with the visual editor. Real steps, no theme editing."
pubDate: 2026-12-03
author: "PulseCRO Team"
tags: ["wordpress", "a/b testing", "cro", "how-to"]
faqs:
  - q: "How do I A/B test a WordPress site?"
    a: "Install the PulseCRO plugin (or paste the PulseCRO snippet into WPCode's Header box), verify the install, then create an A/B test in PulseCRO. You edit the variant in a visual editor, pick what counts as success, and start the test. No theme files are changed."
  - q: "Do I need a developer?"
    a: "No. Uploading a plugin and pasting a site ID is all the install takes. Changes to your pages are made in PulseCRO's visual editor, not in WordPress."
  - q: "Does it work with page builders like Elementor or Gutenberg?"
    a: "PulseCRO works on the page your visitors see in the browser, so it doesn't matter which builder made it. The snippet loads on every front-end page; it doesn't load on WordPress admin screens."
  - q: "Why does Verify say the snippet was not found?"
    a: "Usually a cache. Caching plugins, your host or a CDN can keep serving the old page without the snippet. Clear the cache and verify again. Also check that the website address in your container is the live site, not staging, and that maintenance or coming-soon mode is off."
  - q: "Is WordPress A/B testing free with PulseCRO?"
    a: "The Free plan includes one live experience (such as an A/B test) plus one heatmap on one website, with 10,000 events a month. Pro is $20/month for 20 live experiences, five websites and more features."
---

You can add A/B testing to a WordPress site without touching your theme. Install a plugin, paste one ID, and you're ready to test. This guide covers the install (two ways), then walks through your first test.

## What you need

- A WordPress site where you can install plugins (an administrator account).
- A free PulseCRO account: [sign up here](https://app.pulsecro.com/auth/sign-up).
- A container in PulseCRO for your site. A container is one website. The setup wizard creates it when you sign up and add your site address.

## Install option 1: the PulseCRO plugin (recommended)

This is the fastest route. These steps are the same as in [Install PulseCRO on WordPress](/help/install-on-wordpress/).

1. **Download the plugin.** Get the zip file from [pulsecro.com/downloads/pulsecro-wordpress.zip](https://pulsecro.com/downloads/pulsecro-wordpress.zip). Don't unzip it.
2. **Upload it.** In WordPress, go to **Plugins → Add New → Upload Plugin**, choose the zip file, click **Install Now**, then **Activate**.
3. **Copy your site ID.** In PulseCRO, open your container and click **Settings**. Copy the **Container ID** under Container details. It looks like `AB-123-C4-D5`. (The setup wizard calls it "Your site ID".)
4. **Paste it.** In WordPress, go to **Settings → PulseCRO**, paste the ID into **Site ID** and click **Save Changes**. You'll see "Installed. Now press Verify in PulseCRO."
5. **Verify.** Back in PulseCRO, click **Verify installation**.

That's it. The plugin adds the snippet near the top of the `<head>` on every page of your site. It doesn't load on the WordPress admin screens, so your dashboard isn't affected.

## Install option 2: WPCode

If you already use the free WPCode plugin for header scripts, you can add PulseCRO there instead.

1. Install and activate **WPCode** from **Plugins → Add New**, if you don't have it.
2. In PulseCRO, open your container's **Settings** and click **Copy** on the snippet.
3. In WordPress, go to **Code Snippets → Header & Footer**.
4. Paste the snippet into the **Header** box and click **Save**.
5. In PulseCRO, click **Verify installation**.

**Use one option, not both.** The snippet should load once per page.

## If Verify says "not found"

The most common cause is a cache. Work through this list:

- **Clear your caches.** Caching plugins, your host's cache and any CDN can keep serving an old copy of the page without the snippet. Purge them all, then verify again.
- **Check the address.** The website address saved in your container must be the live site, not a staging copy.
- **Turn off maintenance mode.** "Coming soon" and maintenance modes hide the real page from PulseCRO's check.
- **Check the plugin settings.** Make sure the Site ID was saved, with no spaces before or after it.

More fixes: [Verify says "not found"](/help/verify-says-not-found/).

## Your first A/B test on WordPress

With the snippet installed, everything else happens in PulseCRO. You don't edit your WordPress pages to make a variant.

### Step 1: Pick the page and the one change

Choose a page that gets steady traffic and leads to something you care about: a sign-up, an enquiry, a sale. For most WordPress sites that is the home page, a service page, a pricing page or a landing page for ads.

Then pick **one** change. Good first tests:

| Page | Change to test | What to measure |
|---|---|---|
| Home page | Headline that states the outcome ("Get your accounts filed on time") against one that names the service ("Accounting services") | Clicks on the main button |
| Service page | Button text "Get a free quote" against "Contact us" | Clicks on the button |
| Pricing page | Most popular plan marked and placed first on mobile | Clicks on plan buttons |
| Contact page | Shorter form with fewer fields | Form submissions |
| Blog post | A clear call to action box in the first screen against at the end only | Clicks on the box |

Change one thing at a time. If you change the headline, the image and the button together, you won't know which one made the difference. More ideas: [12 A/B test ideas worth running first](/help/ab-test-ideas/).

### Step 2: Create the test

1. In your container, click **New Experience**.
2. Give it a name, such as "Home headline test".
3. Under **What do you want to do?**, choose **Test a change to a page**.
4. Enter the **Editor page URL**: the WordPress page you want to test. It must be on your container's domain.
5. Click **Create experience**.

### Step 3: Make the variant in the visual editor

1. Click **Add variant**, name it and confirm. Your page opens in the visual editor.
2. Click the element you want to change: a heading, button, image or block of text.
3. Use the panel to edit text, images, links or styles. You can also hide, delete or duplicate an element.
4. Switch between desktop, tablet and mobile widths. WordPress themes often stack or hide blocks on phones, so check that your change looks right everywhere.
5. Click **Save**, then **Close Editor**.

Your real WordPress page stays as it is. The change only shows to visitors in the variant group.

### Step 4: Choose what counts as success

1. In **Objectives**, under **Primary objective**, click **Add objective**.
2. To count clicks on a specific button, click **Create custom**, choose the **Click** action and enter the button's CSS selector. You can find it by right-clicking the button in your browser and choosing **Inspect**.
3. Or click **Choose from list** for ready-made measures such as Pageviews or Outbound Link Click.

The primary objective decides the winner. You can add more under **Additional objectives** to track alongside it.

Tip: WordPress block themes often give buttons generic classes shared by every button on the page. If so, add a custom CSS class to the button in the block editor (**Advanced → Additional CSS class(es)**) and use that as the selector.

### Step 5: Check settings, preview and start

1. **Page targeting** starts as your editor page URL. Leave it unless the test should run on more pages.
2. Under **Settings**, the **Traffic split** is equal by default. The **Sample size estimate** shows roughly how many visitors and days you'll need.
3. Preview the variant on your live site: see [Preview a variant before going live](/help/preview-a-variant/).
4. Click **Start**, then **Start experience**.

If **Start** isn't available, PulseCRO tells you what's missing, for example "Set a primary objective before starting".

### Step 6: Read the result

Open the experience and click **Reports**. Results refresh about every 5 minutes.

Don't stop the test because one version is ahead after a day. Early numbers swing a lot. PulseCRO only unlocks **Declare Winner** when:

- the leading version reaches your confidence threshold (95% by default),
- every version has at least 100 visitors and 25 conversions, and
- the test has run for at least 7 days.

When you declare a winner, every visitor sees the winning version. Later, make the change permanent in WordPress itself and stop the experience. See [Reading your results](/help/reading-your-results/).

## Caching, speed and flicker on WordPress

WordPress sites often run caching and optimisation plugins. A few things to know:

- **Page caching is fine.** PulseCRO decides which version to show in the visitor's browser, so a cached page still gets tested correctly.
- **Don't let optimisation plugins delay the snippet.** Some plugins have a "delay JavaScript" or "load scripts on user interaction" feature. If the PulseCRO snippet is delayed, A/B tests may show late or flicker. Exclude it from delay settings if you see this.
- **The snippet loads async.** Your page shows first. Only while an A/B or redirect test is live does the page stay hidden for a moment until the change is applied, so visitors don't see the original flash. Popups and heatmaps never hide the page.

More on this: [A/B testing flicker and Core Web Vitals](/blog/ab-testing-flicker-core-web-vitals-2026/).

## Low traffic? Start with a heatmap

A/B tests need traffic. If the page gets fewer than a few hundred visitors a day, a test can take weeks or months. Start with something that gives you useful information sooner:

- **A heatmap** shows where people click and how far they scroll. It's free on every plan, and one live heatmap doesn't count toward your experience limit. See [Run a heatmap](/help/run-a-heatmap/) and [how to read a heatmap](/blog/how-to-read-a-heatmap/).
- **An exit-intent popup** catches visitors as they leave, with an offer or a lead magnet. It's on every plan, including Free. See [Create an exit-intent popup](/help/create-an-exit-intent-popup/).
- **An inline lead form** puts a short form inside your page. See [Add an inline lead form](/help/add-an-inline-lead-form/).

On the Free plan you can run one heatmap plus one other experience at the same time.

## What it costs

| | Free | Pro | Pro Plus |
|---|---|---|---|
| Price | $0 | $20/month | $99/month |
| Websites | 1 | 5 | Unlimited |
| Live experiences | 1 + 1 heatmap | 20 + 1 heatmap | Unlimited |
| Events per month | 10,000 | 200,000 | Unlimited |

Pro adds redirect tests (compare two different pages), audience rules, scheduling and banners, and has a 14-day free trial with no credit card. See [plans and pricing](/plans-and-pricing/).

## Quick recap

1. Upload the PulseCRO plugin, paste your site ID, verify. Or use WPCode's Header box.
2. Clear caches if Verify can't find the snippet.
3. Create an A/B test, change one thing in the visual editor, set a primary objective.
4. Run it for at least a week and let the report tell you when it's done.

[Create your free account](https://app.pulsecro.com/auth/sign-up) and run your first WordPress test today.
