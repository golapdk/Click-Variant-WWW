---
title: "Experimentation Platform Consolidation: 2026 Buyer's Guide"
description: "Experimentation platform consolidation claimed Google Optimize, Statsig, Hotjar, and now VWO–AB Tasty. Five stability questions to ask before renewal."
pubDate: 2026-07-08
author: "PulseCRO Team"
tags: ["experimentation platforms", "cro tools", "vendor risk", "ab testing", "saas pricing"]
faqs:
  - q: "Is the VWO–AB Tasty merger bad news for existing customers?"
    a: "Not immediately — but the risk profile changed. The merger, agreed January 20, 2026, creates a reported $400–500M company with $100M+ combined ARR, 4,000+ customers, and Everstone Capital as majority owner. The official line is that contracts and pricing are unchanged; analysts instead expect pricing, roadmap, and support shifts to surface over 12–24 months, the typical integration window. With roughly 90% of combined revenue coming from the US and EU, customers outside those regions should assume they are not the integration's priority. Treat your next renewal as the checkpoint: ask about indexation clauses, module rebundling, and metering definitions before you sign."
  - q: "How do I assess whether my experimentation vendor is stable?"
    a: "Five questions cover most of the risk. Who owns the company, and what does the owner need — private-equity majorities need margin, acquirers need the product to serve their own roadmap. Where is revenue concentrated — if ~90% comes from the US and EU, other regions are a rounding error. Is pricing public — demo-gated pricing with 15–40% negotiated discounts means list prices are fiction. What is your export path — can you take experiment history, audience rules, and event data out in a weekend? And what happens at renewal — check for indexation, rebundling, and redefined usage meters. Any two red flags together justify pricing an exit."
  - q: "How much does it cost to switch A/B testing platforms?"
    a: "Less than the fear suggests. The technical work is small: swapping one JavaScript snippet takes about 30 minutes, and rebuilding audience rules and conversion goals is typically an afternoon for an SMB-sized setup. The real costs are re-baselining — in-flight experiments can't migrate mid-run, so schedule the switch between test cycles — and data export, which ranges from trivial to painful depending on the vendor. The good news: accumulated knowledge transfers even when raw data doesn't. Documented wins, losses, and hypotheses live in your own docs and carry over completely. Budget a weekend of setup plus one test cycle of calendar time, not a quarter."
---

Between September 2023 and January 2026, four of the best-known names in A/B testing stopped existing as independent products. Google Optimize was shut down. Hotjar was folded into Contentsquare. Statsig was absorbed into OpenAI. And on January 20, 2026, VWO and AB Tasty — the two vendors most SMB shortlists came down to — agreed to merge. **Experimentation platform consolidation** has stopped being industry-watcher trivia and become a line on your renewal risk register. This is a buyer's guide, not commentary: what happened, why the fallout reaches small and mid-sized customers first, and the five questions that predict whether your vendor will still be recognisable in 24 months.

## The consolidation scoreboard

| Platform | What happened | What it means for SMBs |
|----------|---------------|------------------------|
| **Google Optimize** | Shut down September 2023 | The free default vanished; "google optimize alternative" still draws ~5,000 searches/month 2.5+ years later — orphaned users don't resettle quickly |
| **VWO + AB Tasty** | Merger agreed January 20, 2026: reported $400–500M entity, $100M+ combined ARR, 4,000+ customers, Everstone Capital majority | Official line: contracts and pricing unchanged. Analyst expectation: pricing, roadmap, and support shifts over 12–24 months |
| **Statsig** | Absorbed into OpenAI (reported ~$1.1B) | The roadmap now serves the acquirer's priorities, not the customer list |
| **Hotjar** | Merged into Contentsquare, July 1, 2025 | Rebuilt as three separately-billed modules; free plan capped at 35 recordings/day |

Four deals, one direction: the independent mid-market experimentation vendor is disappearing, replaced by enterprise platforms digesting integrations — or by features inside someone else's product. The [Google Optimize shutdown](https://pulsecro.com/blog/google-optimize-alternative-2026/) was the dress rehearsal: when a platform exits, the migration bill is paid entirely by the customer.

## Why platform consolidation lands on SMBs first

Every deal on the scoreboard follows the same sequence. A merged or acquired company owes its new owner a return, and the fastest route runs through enterprise accounts — bigger contracts, multi-year terms, procurement departments that tolerate opaque pricing. So the combined entity refocuses upmarket, and the SMB customers who built the vendor get deprioritised. It rarely arrives as an announcement. It arrives as slower support, an SMB tier that stops getting features, and pricing changes discovered at renewal rather than read in a changelog.

Hotjar shows the end state: a simple, popular tool re-emerged from its merger as three separately-billed modules with the free plan capped at 35 recordings/day. No contract was breached. The product was reshaped around a more profitable customer.

**If you run growth for an Indian or SEA company, the arithmetic is harsher still.** Roughly 90% of the merged VWO–AB Tasty revenue comes from the US and EU. Your region — even given VWO's Indian roots — is officially a rounding error in the spreadsheet that decides support staffing, price localisation, and roadmap priorities. When integration pressure forces trade-offs, the 10% gets traded first. Indian and SEA SMBs are now, structurally, nobody's priority customer at any of the merged giants.

## The 5 vendor-stability questions

Ask these before any new contract or renewal. Two red flags together justify pricing an exit.

### 1. Who owns the company, and what does the owner need?

Good looks like a founder-controlled or profitably independent vendor whose only route to more revenue is keeping customers happy. A private-equity majority — Everstone Capital, in the VWO–AB Tasty deal — means margin pressure on a fund timetable; a strategic acquirer, as with Statsig inside OpenAI, means the roadmap now serves the acquirer's needs first. **Red flag:** ownership changed in the last 18 months and the new owner's core business isn't selling software to companies like yours.

### 2. Where is the revenue concentrated?

Good looks like a customer base where your region and company size are material to the vendor's results — visible in localised pricing, support hours in your timezone, and case studies featuring companies your size. When ~90% of revenue is US/EU, everything about your experience is a side effect of decisions made for someone else. **Red flag:** no regional pricing, no support coverage in your working hours, and reference customers 100× your size.

### 3. Is pricing public?

Good looks like prices printed on a public page — a printed price is a constraint, because it can't quietly change for you specifically. Demo-gated pricing makes every renewal a private negotiation, and VWO's pattern of 15–40% discounts off list proves the list numbers are soft anchors, not prices. Our [breakdown of VWO's modular pricing](https://pulsecro.com/blog/vwo-modular-pricing-cost-2026/) shows how the opacity compounds once modules multiply. **Red flag:** you can't find out what you'll pay next year without booking a sales call.

### 4. What is your export path?

Good looks like being able to leave in a weekend: documented, self-serve export of experiment history, audience rules, and event data — tested before you need it. Run the fire drill once a year: actually export, actually open the files. **Red flag:** export requires a support ticket, arrives in a proprietary format, or omits the historical results that justify your testing programme to your CFO.

### 5. What happens at renewal?

Good looks like a boring renewal: same price, same product, no meter that got redefined. The post-merger playbook hides increases in mechanics rather than headlines — indexation clauses adding a few percent annually, modules rebundled so your current plan no longer exists, and metering redefinitions (what counts as a "tracked user") that raise the bill at flat usage. **Red flag:** the renewal quote lands less than 30 days before expiry, priced against a plan you can't find documented anywhere.

## Exit-cost math: what leaving actually costs

The fear that keeps teams overpaying is switching cost. Priced honestly, it's smaller than it feels:

- **Snippet swap: ~30 minutes.** Remove one script tag, add another, redeploy.
- **Rebuilding audiences and goals: an afternoon** for a typical SMB setup.
- **Data export: hours-to-painful**, depending on the vendor — exactly why question 4 gets fire-drilled in advance.
- **Re-baselining: the only real cost.** In-flight experiments can't migrate mid-run. Schedule the move between test cycles and you lose calendar time, not learning.

The last distinction is the one that matters: **knowledge transfers even when data doesn't.** Your wins, losses, and hypotheses live in your own docs, and they move for free. The [migration playbook from VWO's discontinued free plan](https://pulsecro.com/blog/vwo-free-plan-discontinued-alternatives-2026/) applies to any platform you're leaving: export what you can, document what you know, rebuild only what's active.

## Building a consolidation-proof stack in 2026

You can't predict the next acquisition — nobody had "Statsig inside OpenAI" on their bingo card. You can only pick vendors whose structure limits the blast radius:

- **Public flat pricing.** A price on a public page can't quietly change at renewal.
- **No traffic metering.** A growth spike shouldn't be a billing event — and a meter that doesn't exist can't be redefined.
- **Independence.** No acquirer's roadmap to serve, no fund's exit clock to beat.
- **A tested export path.** A standing option to leave is your negotiating position at every renewal.

Pulse CRO is built to pass its own screen: independent, with flat pricing printed on a public page — a free plan with visual A/B tests, exit-intent popups, heatmaps, and full significance reporting; Pro at $20/month (₹1,856); Pro Plus at $99 — and no traffic metering on any tier. That's consolidation-proof by construction: if the price is public, it can't quietly change; if there's no meter, it can't be redefined. For teams re-shortlisting after the shake-out, the [Statsig-for-marketing-teams comparison](https://pulsecro.com/blog/statsig-vs-pulsecro-marketing-2026/) covers what changes when your platform's owner isn't in the experimentation business.

The wave isn't over — $400–500M entities with private-equity majorities eventually need exits of their own. Buy like the scoreboard will get longer.

**Two updates since this was published.** The VWO and AB Tasty merger completed, and [roughly 90% of the combined entity's revenue comes from the US and Europe](/blog/vwo-ab-tasty-merger-india-2026/) — which reframes the whole thing as a segment exit rather than a price rise if you buy from India or SEA. And [Statsig has now changed hands twice](/blog/statsig-alternative-2026/): OpenAI in September 2025, then Amplitude taking the brand and customer base in May 2026 while the engineering team stayed behind.

Run your experiments on a platform with its price on a public page — start free at [pulsecro.com](https://pulsecro.com).
