---
title: "VWO MTU Billing Calculator: What Your Site Traffic Actually Costs in 2026"
description: "VWO introduced MTU caps in 2026. Use this guide to calculate your real VWO cost based on monthly tracked users — and see what alternatives cost at the same traffic level."
pubDate: 2026-04-30
author: "PulseCRO Team"
tags: ["vwo alternative", "vwo pricing", "mtu billing", "india"]
image: /blog/images/vwo-mtu-billing-guide.png
faqs:
  - q: "What is an MTU in VWO billing?"
    a: "MTU stands for Monthly Tracked User — the number of unique visitors exposed to your A/B testing setup in a given month. VWO's 2026 pricing bills based on MTU count. If your site has 50,000 unique visitors/month and all pages have the VWO snippet installed, you're tracking 50,000 MTUs. Exceeding your plan's MTU cap triggers overage charges or an automatic plan upgrade."
  - q: "How do I calculate my VWO MTU count?"
    a: "Your MTU count is approximately equal to your monthly unique visitors if the VWO script is installed site-wide. If you've scoped the script to specific pages (e.g., only your pricing and landing pages), your MTU count is the unique visitors to those pages only. Check your VWO dashboard under Account Settings → Usage to see your current MTU count."
  - q: "Is there a VWO alternative without MTU caps?"
    a: "Yes. PulseCRO charges a flat monthly fee with no MTU caps — you pay ₹1,856/month ($20/month) regardless of your traffic. Whether you have 5,000 or 500,000 monthly visitors, your cost doesn't change. This makes PulseCRO significantly cheaper than VWO at any meaningful scale."
  - q: "What happens if I exceed my VWO MTU cap?"
    a: "VWO either pauses your experiments (stopping data collection) or moves you to the next plan tier automatically and bills the higher rate. The specific behaviour depends on your contract terms. Most Indian VWO customers reported unexpected bill increases in Q1 2026 when the MTU cap enforcement began — bills ranging from ₹10,000 to ₹30,000 higher than expected for a single month."
---

# VWO MTU Billing Calculator: What Your Site Traffic Actually Costs in 2026

VWO introduced Monthly Tracked User (MTU) caps in Q1 2026 as part of its post-merger pricing restructure. Dozens of Indian SaaS and D2C teams reported bills ₹10,000–₹30,000 higher than expected in the first quarter of enforcement.

This guide gives you the tools to calculate your real VWO cost — and shows you what that traffic level costs on alternative platforms.

If your renewal already landed 2–3x higher than last year, read our step-by-step [VWO renewal shock guide](https://pulsecro.com/blog/vwo-renewal-shock-guide-2026) for what to negotiate and where teams move next, plus the wider [CRO tools comparison for India 2026](https://pulsecro.com/blog/cro-tools-comparison-india-2026).

## How VWO MTU Billing Works

VWO's MTU billing model charges based on the number of unique visitors your website sends through the VWO tracking script each month.

**Key variables:**
- **Total monthly unique visitors:** Your overall site traffic from any analytics tool
- **Script scope:** Is the VWO snippet on every page, or only specific pages?
- **VWO plan MTU cap:** The maximum MTUs included in your current plan before overage kicks in
- **Overage rate:** The per-MTU cost above your cap (varies by plan — get this in writing from VWO sales)

**Formula:**
```
Monthly VWO cost = Base plan fee + max(0, (actual MTUs - plan cap)) × overage rate per MTU
```

## The MTU Billing Scenarios

### Scenario 1: Small Indian SaaS (20,000 monthly visitors)

- Monthly unique visitors: 20,000
- VWO script scope: All pages
- Estimated MTUs: 20,000
- VWO Starter plan cap (estimated): 10,000 MTUs
- Overage: 10,000 MTUs × overage rate

At VWO's published pricing (unavailable publicly — requires sales call), Starter plans for Indian markets typically land at ₹15,000–₹20,000/month before overage. With 10,000 MTU overage, a small SaaS can be paying ₹20,000–₹30,000/month.

**PulseCRO cost for the same traffic:** ₹1,856/month. No MTU cap. No overage.

---

### Scenario 2: Growing D2C Brand (150,000 monthly visitors)

- Monthly unique visitors: 150,000
- VWO script scope: Product pages + checkout (scoped to reduce MTUs)
- Estimated in-scope pages visitors: 80,000 MTUs
- VWO plan: Mid-tier (~₹40,000–₹60,000/month estimated)
- Diwali traffic spike (October): 3× normal = 240,000 MTUs in-scope

For a D2C brand running Diwali campaigns, the single month of peak traffic can generate a VWO bill 3× the normal monthly rate — even though the brand only ran the same experiments they ran every other month.

**PulseCRO cost for the same traffic:** ₹1,856/month in October. Same as any other month.

---

### Scenario 3: Enterprise Platform (2M+ monthly visitors)

At this scale, VWO pricing is enterprise-contracted and MTU overages become meaningful in absolute rupee terms. A 20% traffic spike (common during product launches, media coverage, app store feature events) can generate MTU overages running into lakhs.

Most enterprise teams at this scale negotiate MTU caps with headroom. But the negotiation itself — and the ongoing monitoring required — is an operational overhead that flat-fee platforms eliminate entirely.

---

## Why MTU Caps Were Introduced

MTU billing is not new — Mixpanel, Amplitude, and other analytics tools have used it for years. VWO's introduction of MTU caps in 2026 is a pricing architecture decision driven by the merger with AB Tasty.

The combined entity needed to rationalise pricing to:
1. Increase revenue from existing high-traffic customers who were on flat-fee plans
2. Make enterprise contracts more valuable by tiering features to MTU scale
3. Create a natural upgrade path that follows customer growth

For the customers, it means that growing your business now increases your VWO cost — not because you're using more features, but because more people are visiting your site.

## The Hidden MTU Trap: Traffic Spikes

The MTU billing problem is worst for businesses with variable traffic:

- **D2C brands:** Diwali, New Year, Republic Day, Independence Day sales create traffic spikes
- **EdTech platforms:** Exam season (January, May, October) generates 3–5× normal traffic
- **Fintech apps:** Budget announcements, market events, media coverage
- **SaaS:** Product launch traffic, App Store features, press coverage

Under flat-fee pricing, these spikes are a gift — more experiments running, more data, better decisions. Under MTU-capped pricing, spikes are a billing event.

## How to Reduce Your VWO MTU Count

If you're committed to staying on VWO, there are ways to reduce your MTU count:

**1. Scope the script to high-value pages only**
Instead of installing the VWO snippet site-wide, install it only on pages where you actively run experiments: pricing page, signup flow, key landing pages, checkout funnel.

**Risk:** You can only run experiments on pages with the snippet. If you want to test a blog post CTA or a new product page, you need to add the snippet — which counts new MTUs.

**2. Use sampling**
VWO allows you to sample a percentage of visitors into the tracking pool. Tracking 50% of visitors gives you 50% of the MTU count.

**Risk:** Sampling reduces your statistical power and extends experiment duration. A test that would complete in 2 weeks at 100% sampling takes 4 weeks at 50%.

**3. Exclude bot traffic and internal traffic**
Bot traffic (crawlers, monitoring tools) counts toward MTUs. IP exclusions and bot filtering can reduce your MTU count meaningfully for high-traffic sites.

## Comparing VWO vs Alternatives at Different Traffic Levels

| Monthly Visitors | VWO (estimated) | PulseCRO | GrowthBook (cloud) | Optimizely Starter |
|-----------------|-----------------|----------|--------------------|--------------------|
| 10,000 | ₹15,000–₹20,000/mo | ₹1,856/mo | Free–$15/mo | $15,000/year |
| 50,000 | ₹25,000–₹40,000/mo | ₹1,856/mo | $50–$150/mo | $15,000/year |
| 150,000 | ₹45,000–₹80,000/mo | ₹1,856/mo | $200–$500/mo | Enterprise |
| 500,000+ | ₹1L+/mo, enterprise contract | ₹1,856/mo (Pro) or ₹8,250/mo (Pro Plus) | Enterprise | Enterprise |

*VWO figures are estimates based on published tier structures and reported bills from Indian customers. VWO does not publish official pricing — contact their sales team for a quote.*

## Checking Your Current VWO MTU Usage

If you're currently on VWO and want to check your MTU usage:

1. Log into your VWO account
2. Go to **Account Settings** → **Subscription** (or **Usage**)
3. Look for "Monthly Tracked Users" or "MTU Usage" — the count resets at the start of your billing month
4. Compare your current MTU count to your plan cap

If you're consistently at 80%+ of your cap, you're one traffic spike away from an overage bill.

## Migrating from VWO to PulseCRO

The migration process is straightforward:

1. **Export your VWO experiment results** — download any data you need before cancelling
2. **Sign up for PulseCRO** at [app.pulsecro.com](https://app.pulsecro.com)
3. **Replace the VWO script** — remove the VWO snippet from your `<head>`, add the PulseCRO snippet
4. **Recreate active experiments** — use the visual editor to rebuild running tests

Most teams complete the migration in under 2 hours. All future experiments run on PulseCRO with no MTU caps and no billing surprises.

**[See PulseCRO pricing → ₹1,856/month, no MTU caps](https://pulsecro.com/pricing)**
