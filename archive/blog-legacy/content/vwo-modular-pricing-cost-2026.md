---
title: "VWO's Modular Pricing Explained: The Four-Invoices Problem (2026)"
description: "VWO sells Testing, Insights, Personalize and Rollouts as separately billed, MTU-metered products. Here's how the modular model compounds costs, and how to audit what you actually use."
pubDate: 2026-07-07
author: "PulseCRO Team"
tags: ["vwo pricing", "vwo cost", "vwo modules", "cro tool cost", "saas pricing"]
faqs:
  - q: "How is VWO priced in 2026?"
    a: "VWO no longer publishes prices — plans are quoted through sales and billed by monthly tracked users (MTU). The platform is modular: Testing, Insights (heatmaps/recordings), Personalize, and Rollouts (feature flags) are separate products, each with its own MTU-based cost. As of July 2026, buyer-side reports put growing-team plans in the thousands to tens of thousands of dollars per year at around 100K MTUs, scaling higher with traffic and module count; renewal discounts off list are reportedly common, which tells you the list numbers are soft anchors."
  - q: "What does MTU-based billing actually meter?"
    a: "Monthly tracked users — unique visitors your VWO snippet processes, whether or not they're in an experiment. That's the structural catch: the meter runs on traffic, not on testing activity. A traffic spike from a campaign, a viral post, or festive-season sales raises your CRO bill even if you ran the same three experiments all quarter. Modular pricing compounds this because each product you've licensed meters the same traffic separately."
  - q: "How do I audit whether VWO's modules are worth it?"
    a: "Pull three numbers per module for the last two quarters: active usage (experiments run, heatmaps viewed, flags served), the people who touched it, and its share of your invoice. The common findings: Insights duplicates a free tool your team already uses (Microsoft Clarity), Personalize is licensed but rarely used because it needs traffic depth most SMBs don't have, and Testing — the thing you actually wanted — is a minority of the bill. Cancel or renegotiate the passengers; keep only what earns its meter."
---

Most software has a price. VWO has a **pricing surface**: four products (Testing, Insights, Personalize, Rollouts), each licensed separately, each metered by monthly tracked users, none with public list prices since the pricing page went demo-gated. Understanding how the pieces compound is the difference between a defensible CRO budget and a bill that quietly triples.

## The model, in one diagram

Your cost = **(modules licensed) × (MTU tier) × (list-price drift) − (whatever you negotiated)**.

Four properties of that equation matter:

1. **Every module meters the same traffic.** License Testing and Insights, and one visitor is counted by both. Traffic growth multiplies across every module you hold.
2. **The meter runs on traffic, not usage.** MTUs count visitors your snippet processes — not experiments run. Same three tests + 60% traffic growth = 60% cost growth. Festive-season spikes (hello, Indian D2C in October) bill like product launches.
3. **The anchors are soft.** Buyer reports suggest sizeable discounts off list at signature are common. Good news for [negotiation](https://pulsecro.com/blog/vwo-renewal-negotiation-guide-2026/); bad news for anyone who paid list.
4. **Buyer-side reports (as of July 2026) put growing teams in the thousands to tens of thousands of dollars a year around 100K MTU** — before Personalize, before add-ons, before growth.

## The four-invoices audit (do this before any renewal)

For each module, two quarters of data, three questions:

| Module | Ask | Common finding |
|--------|-----|----------------|
| **Testing** | Experiments launched/month? | The workhorse — usually the reason you bought, and a minority of the bill |
| **Insights** | Heatmaps/recordings actually viewed? | Duplicates **Microsoft Clarity, which is free and unlimited** — the [Clarity comparison](https://pulsecro.com/blog/microsoft-clarity-vs-hotjar-2026/) is the awkward read here |
| **Personalize** | Campaigns live right now? | Licensed on ambition; needs traffic depth most SMBs don't have |
| **Rollouts** | Flags served from VWO vs your own infra? | Engineering usually already has LaunchDarkly, or homegrown flags |

The typical outcome: you're paying a four-product platform price to use one and a half products. That's not a discount conversation — that's a scope conversation.

## What the modular model is actually for

To be fair: enterprises with experimentation teams, personalization programs, and procurement departments genuinely consume all four modules, and one vendor with one security review is worth paying for. The model isn't dishonest — it's **enterprise-shaped**. The mismatch happens when a 15-person growth team buys enterprise shape because it arrived bundled in the demo.

## The unbundled alternative, priced flat

The counter-architecture for startup-sized teams in 2026:

- **Testing + popups + heatmap experiments:** Pulse CRO — free plan (visual A/B tests, exit-intent popups, heatmaps, full significance reporting), Pro at **$20/month flat**, Pro Plus with AI planning at $99. No MTU meter; a traffic spike costs you nothing.
- **Behavior insight:** Microsoft Clarity — free, unlimited ([stack setup](https://pulsecro.com/blog/microsoft-clarity-pulse-cro-integration-2026/)).
- **Feature flags:** your existing engineering tooling.
- **The math:** the [conversion rate](https://pulsecro.com/tools/conversion-rate-calculator/) and [revenue uplift](https://pulsecro.com/tools/revenue-uplift-calculator/) calculators, free, for making the budget case in rupees rather than adjectives.

Total: ₹0–9,188/month depending on tier, with the pricing printed on a public page — the [full comparison](https://pulsecro.com/blog/cro-tools-comparison-india-2026/) has the side-by-side.

## The takeaway

Modular MTU pricing isn't a scam; it's a structure that transfers traffic risk from vendor to customer, module by module. Audit what you use, negotiate what you keep, cancel the passengers — and if the audit shows you're a one-module team paying four-module money, the exit math is already done: [export your history](https://pulsecro.com/blog/vwo-free-plan-discontinued-alternatives-2026/), keep the knowledge, and put the difference back into traffic.
