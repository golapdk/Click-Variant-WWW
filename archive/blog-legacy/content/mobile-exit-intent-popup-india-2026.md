---
title: "Mobile Exit-Intent Popups in India: What Works When There's No Mouse"
description: "Exit-intent detection is a desktop trick — but most Indian ecommerce traffic is mobile. Here are the honest mobile equivalents: scroll-reversal, timed offers, and back-button moments, and how to test them."
pubDate: 2026-07-06
author: "PulseCRO Team"
tags: ["mobile exit intent popup", "exit intent india", "mobile popup", "d2c india", "mobile cro"]
faqs:
  - q: "Does exit-intent work on mobile?"
    a: "Not the way it works on desktop. Classic exit-intent fires when the mouse moves toward the browser chrome — the close-tab motion. Phones have no cursor, so there is nothing to detect. Mobile 'exit-intent' in practice means proxy signals: a fast scroll back toward the top (reach-for-the-URL-bar behavior), extended inactivity, or timing the offer to appear before the natural abandonment point in your funnel. Any tool claiming true exit detection on mobile is detecting one of these proxies — ask which one, because they behave very differently."
  - q: "Why does mobile exit-intent matter so much for Indian D2C brands?"
    a: "Because the traffic mix and the abandonment economics are both extreme: most Indian D2C stores see mostly mobile traffic, and the majority of Indian ecommerce carts are abandoned — with COD orders adding a second abandonment layer after the order is placed. A desktop-only exit popup therefore covers a minority of sessions. The recovery moment on mobile — an offer, a WhatsApp opt-in, or a COD-to-prepaid nudge shown before the visitor bounces — is where a large share of recoverable revenue actually lives."
  - q: "What should a mobile exit popup offer?"
    a: "The same rule as desktop — a concrete exchange — but sized for the moment. High performers for Indian D2C: a flat-amount first-order code (₹150–300 reads as more concrete than 10% on typical cart values), free-shipping thresholds, a save-your-cart via email, or a prepaid discount at the COD decision point. Keep it thumb-friendly: one field maximum, a large dismiss target, and never cover the whole screen — full-screen interstitials on mobile entry are what Google's guidance actually penalises."
---

Exit-intent popups have a dirty secret: the detection mechanism is a **mouse** trick. The script watches cursor velocity toward the browser chrome — the close-the-tab motion — and fires the popup in that moment. Elegant, effective, and completely meaningless on a phone.

That's a problem in India, where D2C brands routinely see **the large majority of traffic on mobile**. Set up a classic exit popup and your recovery play covers the desktop minority while the mobile majority bounces unbothered.

Here's what actually works on mobile, and how to test it honestly.

## The three real mobile "exit" signals

### 1. Scroll reversal (the reach for the URL bar)

A fast upward scroll after meaningful downward engagement is the closest thing mobile has to exit-intent — it often precedes reaching for the URL bar or the back gesture. In practice you approximate this with **scroll-based triggers**: the visitor scrolled deep (they engaged), and the popup fires at the natural pause. In Pulse CRO, the scroll-% trigger (Pro) is the workhorse here — fire at 60–70% on product pages, which catches engaged-but-leaving visitors without ambushing new arrivals. Full trigger taxonomy: [the 4 popup trigger types](https://pulsecro.com/blog/popup-trigger-types-guide-2026).

### 2. The timed offer before the drop-off point

Your analytics already know when mobile sessions die — median time-on-page for bounced sessions is a real number you can read. A **time-delay trigger set just before that cliff** (free on every Pulse CRO plan) is unglamorous and works: it reaches every visitor, not just scrollers, and it's predictable enough to A/B test cleanly.

### 3. The decision-point intercept (COD's second life)

Indian ecommerce has an abandonment moment desktop-centric playbooks ignore: the **COD decision**. A visitor choosing cash-on-delivery is one nudge away from either a prepaid conversion (better margins, lower RTO) or a silent later cancellation. A popup at the payment-selection moment — "₹150 off if you pay online now" — is exit-intent in spirit: it fires at the point of maximum leaving-value. We covered the wider funnel in [COD-to-prepaid conversion](https://pulsecro.com/blog/cod-to-prepaid-conversion-india-2026) and [D2C checkout testing](https://pulsecro.com/blog/checkout-ab-testing-d2c-india).

## Mobile popup hygiene (the part Google cares about)

- **Never full-screen on entry.** Google's interstitial guidance penalises content-blocking popups on mobile entry from search. Everything in this post fires *after engagement* — that's the compliant pattern, not a loophole.
- **Thumb-sized dismiss.** A 12px × at the top corner is a dark pattern on a 6-inch screen. Make closing easy; your brand metrics pay for rage-taps.
- **One field, if any.** Email OR phone (for WhatsApp lists — often the higher-value ask in India), never both on mobile.
- **Weight matters.** On a Tier-2 city 4G connection, a heavy popup script is flicker and layout shift — the [Core Web Vitals rules](https://pulsecro.com/blog/ab-testing-flicker-core-web-vitals-2026) apply doubly on mobile networks.

## Testing it: mobile-first means segment-first

The classic mistake is running one popup experiment across all devices and reading a blended result. Desktop exit-intent converting 6% can mask a mobile timed-offer converting 2% — or vice versa. Instead:

1. **Run device-targeted experiments** — Pulse CRO's audience targeting (Pro) lets a popup test run for mobile visitors only.
2. **Same offer, different trigger** — scroll-65% vs time-delay-at-the-cliff is the highest-information first test on mobile.
3. **Judge on dismissals and downstream quality,** not just conversion — a WhatsApp opt-in that never replies is a vanity metric.
4. **Size the test before you run it** — mobile popup conversions are a subset of a subset; check the math with the [sample size calculator](https://pulsecro.com/tools/sample-size-calculator/) and be honest about [how long it needs to run](https://pulsecro.com/tools/ab-test-duration-calculator/).

## The 2026 reality check

"Exit-intent for mobile" is a proxy war — nobody detects intent, everybody detects behavior that correlates with leaving. That's fine. The winning pattern for Indian D2C in 2026 isn't a magic trigger; it's respecting the visitor's engagement level, firing once at a moment that makes sense, offering something concrete, and measuring impressions, conversions, and dismissals like the experiment it is.

The brands doing this quietly recover meaningful revenue from the mobile traffic their old desktop popup never saw. The ones that don't are still A/B testing button colors on the desktop popup while the mobile majority walks out the unwatched door.
