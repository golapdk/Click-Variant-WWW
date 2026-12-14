---
title: "Popup Template Builder: 9 Ready-Made Templates (+ How to Pick the Right Trigger)"
description: "Pulse CRO ships 9 popup templates built for real conversion goals — email capture, coupons, social proof, exit-intent, surveys. Here's how to pick the right template and trigger for your specific use case."
pubDate: 2026-05-11
author: "PulseCRO Team"
tags: ["popup", "cro", "conversion", "templates", "exit-intent", "lead capture"]
image: /blog/images/popup-template-builder-guide-2026.webp
faqs:
  - q: "What popup templates does Pulse CRO have?"
    a: "Pulse CRO ships 9 popup templates: Email Capture (subscriber form), Lead Form (name/email/phone/company), Coupon (click-to-copy code), Announcement (headline + CTA), Age Gate (yes/no confirm), Social Proof (stat + label + CTA), Video (YouTube/Vimeo embed), Survey/Poll (single or multi-select), and Custom HTML (fully custom with data-abt-cta and data-abt-dismiss attributes for tracking). All templates are free to use. Trigger type determines plan — time delay is free; scroll, exit-intent, and click triggers require Pro (₹1,856/month)."
  - q: "What triggers are available for popup templates?"
    a: "Four triggers are available: Time delay (fires after N seconds on page — Free plan), Scroll % (fires when user scrolls past X% of the page — Pro), Exit-intent (fires when mouse moves toward browser chrome on desktop — Pro), Click (fires when a specific CSS selector is clicked — Pro). You can combine templates and triggers freely — a Coupon template with an exit-intent trigger, or a Survey template with a scroll trigger. Time delay is the most used starting point because it requires no Pro plan and works immediately."
  - q: "Which popup template converts best for Indian D2C brands?"
    a: "For Indian D2C brands, the Coupon template (with exit-intent trigger) and Social Proof template (with scroll trigger) are usually the strongest starting points. The Coupon template works because Indian buyers are price-sensitive — a 10% discount popup at cart exit can recover a share of abandoning carts. The Social Proof popup works because Indian buyers need trust signals — showing your real numbers — e.g. '[N] orders shipped this week' or '★★★★★ [N] reviews' — at the 60% scroll point anchors confidence before checkout."
  - q: "How do I track popup performance?"
    a: "Pulse CRO tracks every popup with three metrics: Impressions (how many times the popup was shown), CTR (percentage who clicked the primary CTA button), and Dismissals (percentage who closed it). Each popup experiment has its own performance report accessible from the dashboard. For the exit-intent popup specifically, you can also see Conversion Rate — the percentage of popup impressions that resulted in the defined conversion goal (purchase, sign-up, email submit). All analytics are available on the Free plan."
seoTitle: "Popup Templates: 9 Designs and the Right Trigger"
---

Popup builders come in two flavours. There are the complex ones — drag-and-drop editors with 50 configuration options, pricing at $200/month, documentation that requires a weekend to read. And then there are the ones that just work: pick a template, set a trigger, add your copy, deploy.

Pulse CRO's popup template builder is the second kind. Nine templates covering the most common popup use cases. Four trigger types covering every intent signal. Free plan for the basics. Pro for the full trigger stack.

This guide covers how to pick the right template for your goal, how to pick the right trigger for your audience, and what to expect in conversion terms.

---

## The 9 Templates: When to Use Each

### 1. Email Capture

**What it does:** Subscriber form with a single email field, optional name field, submit button, and a success message or redirect.

**Best for:** Building an email list from blog traffic, content marketing, or landing pages. The simplest popup to deploy.

**Recommended trigger:** Time delay (15–30 seconds) or scroll (50–60%). Don't use exit-intent for email capture — users who are leaving haven't read enough to want your newsletter.

**Copy formula that works:**
- Headline: Specific benefit, not generic ("5 A/B tests Indian D2C brands run in their first month")
- Subheadline: How often ("Weekly. No spam.")
- CTA: "Send me the tips" (beats "Subscribe")

**Expected CTR:** Varies widely for blog content. If it's low compared with your other popups, test the headline.

---

### 2. Lead Form

**What it does:** Multi-field form — name, email, phone, company name. Built for lead capture where you need qualification data before follow-up.

**Best for:** B2B SaaS demo requests, consulting inquiry forms, white paper downloads, webinar sign-ups.

**Recommended trigger:** Exit-intent or scroll (70–80%). High-intent users who have read your content are more likely to fill a multi-field form.

**Keep it short:** Every additional field tends to reduce completion rate. For most B2B use cases, name + work email + company is sufficient. Phone and company size should be optional fields.

**Expected CTR:** Usually lower than email capture for well-targeted B2B content. Higher for specific intent pages (demo request page, pricing page).

---

### 3. Coupon

**What it does:** Displays a coupon code with click-to-copy functionality and a CTA button. Tracks both copies and CTA clicks as separate conversion events.

**Best for:** Ecommerce cart abandonment recovery, first-purchase incentive, sale announcement.

**Recommended trigger:** Exit-intent (highest intent — catching users before they leave) or time delay (10–15 seconds on product/cart pages).

**The one-line formula:** "[SAVE15] — 15% off your first order. Applies at checkout." Then your CTA: "Shop now."

**Why click-to-copy matters:** Users who copy a coupon code are more likely to complete a purchase than users who just see the code. The copy action commits them.

**Expected CTR:** Often among the highest of any template for ecommerce exit-intent. Cart page exit-intent performs higher than homepage exit-intent.

---

### 4. Announcement

**What it does:** Headline + body text + CTA button with optional new-tab link. The most versatile template.

**Best for:** Product launches, feature announcements, sale events, shipping policy updates, new market entry.

**Recommended trigger:** Time delay (5–10 seconds) for announcements that apply to all visitors. Click trigger for contextual announcements tied to specific page actions.

**Use case example:** "We now ship to Singapore and Malaysia — free delivery on orders above SGD 50. Shop the full collection →"

---

### 5. Age Gate

**What it does:** Yes/No confirmation with an underage redirect URL.

**Best for:** Alcohol, tobacco, gambling, or any age-restricted product category where you need an affirmative age confirmation before showing the site.

**Recommended trigger:** Immediate (0 seconds) — fire on every page load for new visitors. Use cookie tracking to not re-fire for returning visitors who confirmed.

**Compliance note:** An age gate popup is an interface element, not a legal verification method. For regulated industries (alcohol, online gambling), consult legal counsel about whether a popup age gate meets your specific compliance requirements.

---

### 6. Social Proof

**What it does:** Stat number + label + subtext + CTA. Displays a single trust signal in popup format.

**Best for:** Product pages, landing pages, checkout — anywhere a trust boost increases conversion. Works especially well mid-scroll when the user has engaged with content but hasn't converted.

**High-performing formats for India:**
- "★★★★★ [your rating] — [N]+ verified reviews"
- "[N] orders shipped this week"
- "Used by [N]+ customers across India" (only with real numbers you can back up)

**Recommended trigger:** Scroll (40–60%) — shows when the user is engaged but before they've reached the CTA.

**Expected CTR:** Often lower CTR but higher conversion quality — users who click after seeing social proof are higher intent.

---

### 7. Video

**What it does:** YouTube or Vimeo embed with lazy-load click-to-play. No autoplay (reduces annoyance; improves page performance).

**Best for:** Product demos, customer testimonial videos, explainer content. Works well on pricing pages and landing pages where a 90-second demo video would increase confidence.

**Recommended trigger:** Time delay (20–30 seconds) or scroll (50–60%). Users who've spent time on the page are more likely to watch a video.

**Pro tip:** The thumbnail matters more than the video. Test your thumbnail with a single frame of your best-performing customer testimonial quote overlaid.

---

### 8. Survey/Poll

**What it does:** Single-select or multi-select option set with a submit button and success message. Tracks which options were selected.

**Best for:** Exit surveys ("Why are you leaving today?"), NPS-style micro-surveys, product feedback, content preference surveys.

**Recommended trigger:** Exit-intent (for exit surveys) or scroll (80–90%, for users who've read the full content).

**Exit survey options that generate actionable data:**
- "Price is too high"
- "Not sure it will work for my use case"
- "Still evaluating options"
- "Just browsing — not ready to buy"
- "Something else"

The "Still evaluating" response is your highest-value lead — they want your product, they're just not ready. Trigger a follow-up sequence for these responses.

---

### 9. Custom HTML

**What it does:** Fully custom HTML and CSS inside a popup container. Supports `data-abt-cta` attribute for CTA click tracking and `data-abt-dismiss` for dismiss tracking.

**Best for:** Advanced use cases — embedded forms from third-party tools (HubSpot, Mailchimp, Typeform), interactive calculators, multi-step forms, video + form combinations.

**Example:** Embed a HubSpot meeting scheduler directly inside a popup. When a visitor scrolls 70% of your pricing page, show a popup with your Calendly link pre-loaded. Tracks CTA clicks automatically.

---

## The 4 Triggers: How to Choose

| Trigger | When It Fires | Plan | Best For |
|---------|--------------|------|----------|
| Time delay | After N seconds on page | Free | Low-friction popups (email capture, announcements) |
| Scroll % | When user scrolls past X% | Pro | Mid-engagement offers (social proof, coupons) |
| Exit-intent | Mouse moves toward browser chrome | Pro | Retention offers (coupon, lead form) |
| Click | When CSS selector is clicked | Pro | Contextual triggers (help icon, pricing row hover) |

**Start with time delay.** It's free, takes 2 minutes to configure, and gives you baseline data on your popup copy and offer before you upgrade to intent-based triggers.

**Add exit-intent second.** For ecommerce especially, exit-intent coupon recovery is the highest-ROI popup trigger. Users who are leaving already decided not to convert — the exit-intent popup is your last intervention point.

**Use scroll triggers for trust-building content.** When a user has scrolled 60–70% of your page, they've invested time. They're interested. A social proof popup at this stage capitalises on that investment.

**Use click triggers for contextual help.** If your pricing page has a "What's included in Pro?" question mark icon, a click trigger shows the popup only when users signal confusion — not for everyone.

---

## Frequency Controls

Pulse CRO's popup templates include frequency controls to prevent annoyance:

- **Show once per session** — resets on new browser session
- **Show once per day** — 24-hour cooldown per visitor
- **Show once total** — sets a permanent cookie; visitor never sees it again after first impression

For email capture and lead forms: "once total" is the right setting — users who dismissed it clearly don't want it again.

For coupon and announcement popups: "once per session" lets you re-engage on each new visit without becoming intrusive.

---

## Measuring Success

Track these three numbers for every popup:

1. **Impression rate** — What % of page visitors see the popup? (If your scroll trigger is at 80%, users who bounce at 40% never see it — this is expected.)
2. **CTR** — What % of impressions result in a CTA click? Compare against your own other popups; a low CTR means your offer or copy needs testing.
3. **Dismissal rate** — What % close immediately? Above 60% suggests the popup is poorly timed or the offer isn't relevant. Below 30% is a good signal.

These metrics are available in real time in the Pulse CRO dashboard. No setup required — all popup experiments track automatically.

---

## Deploy Your First Popup in 15 Minutes

1. Open Pulse CRO → Experiments → New Popup Experiment
2. Pick a template (start with Email Capture or Coupon)
3. Set your trigger (start with Time Delay — 20 seconds)
4. Edit your headline and CTA copy
5. Set frequency: once per session
6. Activate

Your first popup is live. Check back in 48 hours to review impressions, CTR, and dismissal rate.

[Get started free at pulsecro.com](https://pulsecro.com) — Popup templates are free on all plans. Scroll, exit-intent, and click triggers require Pro at ₹1,856/month.
