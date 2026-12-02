---
title: "VWO MTU Billing: Why Indian Series B Startups Are Getting Surprised at Renewal"
description: "VWO's MTU-based billing model creates unexpected costs for Indian Series B startups with high traffic. Here's how the pricing works, what founders are reporting, and what to do."
pubDate: 2026-05-05
author: "PulseCRO Team"
tags: ["vwo alternative", "vwo pricing india", "vwo mtu billing", "a/b testing tools india", "series b startup tools"]
image: /blog/images/vwo-mtu-series-b-india.png
imageAlt: "VWO MTU billing surprises for Indian Series B startups explained"
faqs:
  - q: "What is an MTU in VWO billing?"
    a: "MTU stands for Monthly Tracked Users. VWO counts every unique visitor who lands on a page running a VWO experiment as one MTU. If you have 100,000 monthly visitors and all pages run VWO, you are billed for 100,000 MTUs. At Series B traffic (500K–2M monthly visitors), MTU costs escalate significantly."
  - q: "How much does VWO cost for a Series B startup in India?"
    a: "VWO's pricing scales with MTU count. At 500,000 MTUs, costs typically reach ₹40,000–₹80,000/month depending on plan and negotiated rate. Most Indian Series B startups see renewal invoices 2–5x above their initial contract value as traffic grows. The specific rate depends on your contract — VWO quotes custom pricing above their listed tiers."
  - q: "Did VWO raise prices in 2026?"
    a: "VWO raised prices approximately 14% in Q1 2026 and introduced tighter MTU enforcement. This followed the Wingify/AB Tasty merger and the subsequent PE acquisition by Everstone. Multiple Indian founders have publicly reported receiving higher-than-expected renewal quotes in Q1–Q2 2026."
  - q: "What is a good alternative to VWO for Indian Series B startups?"
    a: "Pulse CRO at $20/month (₹1,856) is designed for the India/SEA market as a direct response to VWO's enterprise pricing. It includes visual A/B testing, exit-intent popups, heatmaps, redirect tests, and funnel analysis. No MTU billing — flat monthly pricing regardless of traffic volume."
  - q: "Can I migrate from VWO to Pulse CRO?"
    a: "Yes. Migration involves: (1) exporting your current VWO test results and learnings, (2) replacing the VWO script with the Pulse CRO script on your site, (3) rebuilding active experiments in the Pulse CRO visual editor. Most teams complete migration in one sprint. Pulse CRO's visual editor matches most VWO experiment types — A/B tests, redirect tests, popup experiments."
seoTitle: "VWO MTU Billing: Surprises at Renewal for Startups"
---

Somewhere in a Bangalore Series B startup's finance Slack channel right now, there is a message that reads: "VWO just sent our renewal quote. It's double what we paid last year."

This is not a hypothetical. Multiple Indian SaaS and D2C founders have publicly posted about VWO renewal surprises in 2026. The pattern is consistent, and the mechanism behind it is the same every time: MTU billing.

---

## How VWO MTU Billing Actually Works

VWO charges based on Monthly Tracked Users (MTUs). Every unique visitor who lands on a page where a VWO script is running counts as one MTU.

The calculation seems simple. In practice, it is not.

**What counts as an MTU:**
- A visitor to your homepage (if VWO script is present)
- A visitor to your pricing page (if VWO script is present)
- A visitor to your blog (if VWO script is present)
- The same visitor to all three pages in the same month counts as **one** MTU

But here is where it gets complicated:

**What most teams do:** Deploy the VWO script site-wide for convenience. This means every visitor to every page is tracked — even pages with no active experiments.

**What this means at Series B scale:**

| Monthly Visitors | MTU Count (site-wide script) | Approx. VWO Cost |
|-----------------|-------------------------------|-------------------|
| 100,000 | 100,000 | ₹15,000–₹25,000/month |
| 500,000 | 500,000 | ₹40,000–₹80,000/month |
| 1,000,000 | 1,000,000 | ₹80,000–₹1,50,000/month |
| 2,000,000 | 2,000,000 | Custom pricing (₹2,00,000+/month) |

*Estimates based on publicly available pricing tiers and reported renewal quotes from Indian founders. Actual prices vary by contract.*

For an Indian Series B startup that has grown from 200K to 1M+ monthly visitors in 12 months — typical for funded D2C, fintech, or SaaS growth — the VWO bill at renewal can be 3–5x the original contract value.

---

## The 2026 Price Increase

VWO (Wingify) completed its acquisition by Everstone PE and its merger with AB Tasty in late 2025. In Q1 2026, multiple Indian founders reported:

- **14% headline price increase** on existing tiers
- **Tighter MTU enforcement** — previously some teams had soft overages; post-merger, strict hard caps and overage fees were introduced
- **Minimum contract values** increased for Indian market quotes
- **Self-serve cancellation** removed in some markets (following the AB Tasty pattern)

A Bangalore Series A founder posted on Twitter in March 2026: "VWO renewal came in at ₹25,000/month. We have 800K monthly visitors. We're getting punished for growing."

A G2 reviewer from an Indian company wrote in April 2026: "VWO was fine when we were small. Now that we've grown, the MTU model has become a trap. Every month we have to calculate whether we can afford to A/B test."

---

## Why This Hits Series B Particularly Hard

Seed and early Series A startups often fly under the MTU threshold — 50K–150K monthly visitors, relatively predictable costs.

Series B is where it breaks:
- **Traffic scale:** Series B startups in India often have 500K–3M+ monthly visitors post-fundraise
- **Growth rate:** Traffic growing 3–5x/year means each renewal is against a significantly higher base
- **Investment appetite:** Series B founders are under pressure to grow faster, not to rein in tool costs
- **Multiple pages:** Series B products have checkout flows, feature pages, landing pages, onboarding funnels — all with VWO scripts, all counting MTUs

The combination of rapid growth and per-visitor billing creates a compounding cost problem at exactly the stage when you can least afford operational friction.

---

## What Indian Founders Are Doing

**Option 1: Script segmentation.** Only deploy VWO on high-value pages (pricing, checkout, landing pages). Remove the script from blog posts, help docs, and low-conversion pages. This reduces MTU count but requires ongoing maintenance as the site grows.

**Option 2: Hard cap experiments.** Limit how many concurrent experiments run at once to stay within a lower MTU tier. This is the opposite of what a growth team should be doing — you end up optimising tool cost instead of product performance.

**Option 3: Switch tools.** An increasing number of Indian Series B founders are evaluating VWO alternatives that do not use MTU-based billing.

---

## Pulse CRO's Approach: No MTU Billing

Pulse CRO is priced on a flat monthly model. Pro plan at $20/month (₹1,856). No MTU tiers. No overage fees. No renewal surprise.

Whether you have 10,000 monthly visitors or 2,000,000 monthly visitors, the price is the same.

This is a deliberate positioning decision. The India/SEA market has rapidly growing startups — penalising growth through usage-based billing is the wrong model for this segment.

**What Pulse CRO Pro includes for ₹1,856/month:**
- Unlimited A/B tests
- Redirect URL tests
- Popup templates (9 designs, 4 trigger types)
- Exit-intent experiments (free on all plans)
- Heatmaps
- Funnel analysis
- Export CSV/PDF
- Share report links
- Audience targeting rules
- Banner templates
- Statistical significance (Bayesian + frequentist)

No MTU tracking. No traffic tier calculations. No renewal negotiation.

---

## Migration From VWO: What's Involved

If your team is evaluating a switch, the migration is typically completed in one sprint:

1. **Export VWO results** — document what has worked and what has not. VWO's export function produces CSV files of experiment results.
2. **Replace the script** — swap the VWO snippet for the Pulse CRO snippet. Both are single JavaScript includes; this is a 10-minute change.
3. **Pause active VWO experiments** — wind down in-flight tests before migrating to avoid split traffic.
4. **Rebuild active experiments** — use Pulse CRO's visual editor to recreate your top 3–5 ongoing experiments. Most take 20–30 minutes each.
5. **Verify tracking** — confirm conversion events are firing correctly in Pulse CRO before cancelling VWO.

Most teams find the migration itself is straightforward. The hesitation is usually institutional: "We've had VWO for two years, there's a lot of institutional knowledge." The counter-argument: that institutional knowledge is in your experiment results and your team's heads, not in the tool.

---

## The Real Question at Series B

At Series B, your experiments are moving from "does this button colour matter?" to "which checkout flow produces the highest LTV customer?" The tool matters less; the velocity and discipline of your experimentation culture matters more.

A tool that bills you more as you run more experiments is misaligned with a high-velocity testing culture. A tool that charges a flat ₹1,856/month removes cost as a variable.

If you are receiving a VWO renewal quote that does not match your growth budget, that is a reasonable time to evaluate the market. For a full comparison of VWO vs Optimizely vs the alternatives built for Indian startups, see [VWO vs Optimizely in 2026: Which Is Better for Indian Startups?](/blog/vwo-vs-optimizely-india-2026/)

[See how Pulse CRO pricing compares to VWO](https://app.pulsecro.com/auth/sign-up) — flat $20/month, no MTU billing, no surprises.
