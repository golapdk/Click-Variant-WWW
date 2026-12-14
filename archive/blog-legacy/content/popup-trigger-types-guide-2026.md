---
title: "The 4 Popup Trigger Types: Time, Scroll, Exit-Intent, Click — and When Each Wins"
description: "Time delay, scroll %, exit-intent and click triggers change popup performance more than design does. A practical 2026 guide to choosing the right trigger, with benchmarks to track."
pubDate: 2026-07-06
author: "PulseCRO Team"
tags: ["popup triggers", "exit intent popup", "scroll trigger popup", "popup conversion", "cro"]
faqs:
  - q: "Which popup trigger converts best?"
    a: "There is no universal winner — trigger fit depends on page intent. As working defaults: click triggers convert highest because the visitor asked for the content (they're opt-in by definition); exit-intent recovers abandoning visitors without interrupting engaged ones; scroll-depth triggers work on long content pages because scrolling 50%+ signals real interest; time-delay is the bluntest instrument but the right choice for short pages where scroll depth means nothing. The honest answer is to A/B test trigger type against trigger type with the same popup content — most teams only ever test the design."
  - q: "Do popups hurt SEO in 2026?"
    a: "Google's interstitial guidance penalises popups that block content immediately on mobile entry from search. The trigger type is exactly what determines that: a popup firing at 0 seconds on page load risks the penalty; exit-intent, click, scroll-past-50%, and reasonable time delays (after the visitor has engaged with content) do not block the initial view and are broadly safe. Popups also can't cause layout shift if they render as an overlay after first paint — see our flicker and Core Web Vitals guide for the mechanics."
  - q: "How many times should a popup show to the same visitor?"
    a: "Once per session is the safe default, with a cooldown of 3–7 days before the same visitor sees it again. Frequency capping matters more than most design decisions: the second impression of the same popup to the same visitor converts a fraction of the first and generates most of the annoyance. Use a tool with built-in frequency controls and track dismissal rate — if dismissals exceed roughly 85–90% of impressions, your trigger or offer is wrong."
pulsecro:
  title: "Launch an exit-intent popup"
  steps:
    - "Open your container and click <strong>New Experience</strong>."
    - "Choose <strong>Exit-intent popup</strong>, name it and pick the page it should appear on."
    - "Pick a template. In <strong>Content</strong> write the headline, offer and buttons; set colours in <strong>Design</strong>."
    - "In <strong>Trigger</strong>, set <strong>Show frequency</strong> so returning visitors aren't shown it every time."
    - "Check the <strong>Live Preview</strong> on Desktop and Mobile, click <strong>Save</strong>, then <strong>Start experience</strong>."
  image: "/images/app/popup-editor.webp"
  imageAlt: "PulseCRO exit-intent popup editor with content fields on the left and a live preview on the right"
---

Most teams A/B test their popup's headline, image, and button — and never test the single setting that decides whether the popup was welcome or infuriating: **when it fires**. The trigger is the popup's targeting. Same offer, same design, different trigger, and conversion can move several times over.

Here's the 2026 field guide to the four trigger types, what each is actually for, and how to test them properly.

## 1. Time delay — the default (and the most misused)

**What it does:** fires N seconds after the page loads.

**When it wins:** short pages (pricing, landing pages) where scroll depth is meaningless, and offers relevant to everyone (a sitewide sale, a launch announcement). It's also the most predictable trigger for testing because every visitor is eligible.

**How it fails:** firing too early. A popup at 0–3 seconds interrupts a visitor who hasn't read a word — and on mobile entry from Google, an immediate content-blocking popup is the pattern Google's interstitial guidance actually penalises. Start at 15–30 seconds or roughly the median time-on-page, whichever is later.

In Pulse CRO, the time-delay trigger is **free on every plan** — you can launch a real popup on a real page today and see impressions, CTR, and dismissals in the report.

## 2. Scroll % — the engagement trigger

**What it does:** fires when the visitor scrolls past a set percentage of the page.

**When it wins:** blog posts, long product pages, comparison guides. A visitor 50–60% into a 2,000-word post has told you they care; that's the moment a content upgrade, newsletter form, or related-tool CTA feels like a suggestion rather than an ambush. This is the trigger we recommend for content-heavy Indian and SEA D2C stores, where product pages do the selling.

**How it fails:** low thresholds. 20–25% scroll on a long page is still "just arrived." Test 50% vs 70% before testing anything else.

## 3. Exit-intent — the recovery trigger

**What it does:** fires when the mouse moves toward the browser chrome — the closing-the-tab motion. Desktop-specific by nature (there's no exit cursor on a phone — the mobile equivalent needs [different patterns](https://pulsecro.com/blog/mobile-exit-intent-popup-india-2026)).

**When it wins:** abandonment moments — carts, checkouts, pricing pages, long signup forms. It costs nothing: the visitor was leaving anyway, so an offer, a coupon, or a one-question survey at that moment is pure upside. This is why exit-intent popups get outsized results in [checkout testing for D2C brands](https://pulsecro.com/blog/checkout-ab-testing-d2c-india).

**How it fails:** treating recovered attention as loyal attention. Exit-intent conversions are colder leads than click-trigger conversions — track them separately in your funnel rather than celebrating a blended number.

Note on plans: Pulse CRO's dedicated **exit-intent popup experiment type is free on all plans** (with impressions, CTR, and dismissal reports); exit-intent as a *trigger for the 9 popup templates* is on Pro.

## 4. Click — the opt-in trigger

**What it does:** fires when the visitor clicks a specific element ("See the discount", "Get the checklist").

**When it wins:** highest conversion rate of any trigger, because it isn't an interruption at all — it's a lightweight modal replacing a page navigation. Lead magnets, embedded video, coupon reveals, multi-step offers. If a popup exists to *deliver* something rather than to *interrupt* with something, click is the trigger.

**How it fails:** reach. Only clickers see it. Pair a click-trigger popup (high conversion, low volume) with a scroll or exit trigger (lower conversion, high volume) rather than choosing one.

## Testing triggers like an adult

1. **One variable:** same template, same copy, trigger A vs trigger B. In Pulse CRO the popup template system tracks impressions, CTA clicks, and dismissals per experiment, so trigger tests read like any A/B test.
2. **Judge on dismissal rate as well as CTR.** A trigger that doubles CTR while tripling dismissals is borrowing goodwill from your brand.
3. **Mind sample size.** Popup conversions are events on a subset of traffic — run the numbers through the free [sample size calculator](https://pulsecro.com/tools/sample-size-calculator/) and [duration calculator](https://pulsecro.com/tools/ab-test-duration-calculator/) before declaring a winner, and sanity-check lifts with the [significance calculator](https://pulsecro.com/tools/ab-test-calculator/).
4. **Frequency-cap everything.** Once per session, 3–7 day cooldown, and stop showing a converted visitor the same offer.

## The quick chooser

| Page | First trigger to test | Challenger |
|------|----------------------|------------|
| Blog / guide | Scroll 50% | Time 30s |
| Pricing | Exit-intent | Time 20s |
| Cart / checkout | Exit-intent | — (keep checkout clean) |
| Landing page (paid traffic) | Time 15–30s | Scroll 40% |
| Lead magnet page | Click | Scroll 60% |

Popups don't have a reputation problem because popups don't work — they have a reputation problem because most of them fire at the wrong moment. Fix the moment first.
