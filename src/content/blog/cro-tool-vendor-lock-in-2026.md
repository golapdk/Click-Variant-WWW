---
title: "CRO Tool Vendor Lock-In: How to Spot It Before You're Stuck"
description: "CRO tool vendor lock-in costs more than the subscription. Learn the 5 lock-in mechanisms and the pre-signing checklist that keeps your exit free."
pubDate: 2026-07-13
author: "Pulse CRO Team"
tags: ["cro tools", "a/b testing", "pricing"]
faqs:
  - q: "What is vendor lock-in in SaaS tools?"
    a: "Vendor lock-in is when the cost of leaving a tool — lost data, rebuild work, contract penalties — grows so high that you keep paying even after the price or product stops making sense. In CRO tools it usually comes from non-exportable experiment history, proprietary visual-editor changes, and annual contracts with auto-renewal."
  - q: "How do I export my A/B test data?"
    a: "Check for CSV or PDF export and shareable report links before you sign — many enterprise CRO platforms only show results inside their own dashboard. Also keep an independent record: log every test's hypothesis, variants, dates, and outcome in a spreadsheet you own as you go."
  - q: "Is MTU billing bad for growing sites?"
    a: "Monthly tracked user (MTU) billing means your bill rises automatically as traffic grows, even if you run the same number of tests. Indian SaaS companies have publicly reported 2–3x renewal increases on MTU-billed contracts, so model your bill at 2x and 5x your current traffic before signing."
  - q: "How do I switch A/B testing tools without losing my data?"
    a: "Export everything the old tool allows, screenshot what it doesn't, and archive each test's hypothesis, variants, and results in a document you own. Hard-code winning variants into your site, then run the new tool's script in parallel on one test before removing the old snippet."
---

The most expensive part of your CRO tool isn't the subscription. It's the exit. Over the past 18 months, [three major experimentation vendors have consolidated](https://pulsecro.com/blog/experimentation-platform-consolidation-2026/) — VWO and AB Tasty merged under Everstone Capital in January 2026, and Hotjar was absorbed into Contentsquare — and each deal followed the same pattern: customers discovered the true cost of their tool only when they tried to leave it. CRO tool vendor lock-in never shows up in the sales demo. It shows up at renewal time, in an export button that doesn't exist, and in three years of experiment history you can't take with you.

Here are the five mechanisms vendors use to make leaving expensive — and the pre-signing checklist that keeps your exit cheap.

## What Is CRO Tool Vendor Lock-In? The Short Answer

CRO tool vendor lock-in is the accumulated cost of switching away from a conversion optimisation platform — lost experiment history, rebuilt visual-editor changes, contract exit penalties, and re-integration work — which grows until leaving becomes more expensive than staying. Unlike an ordinary subscription, a CRO tool holds your test results, your audience segments, and often your live page modifications inside its own system. The longer you run experiments, the more of your institutional knowledge exists only in the vendor's dashboard. Lock-in is not a line you can read on a pricing page; it is the sum of everything you cannot take with you.

The proof is recent and blunt. When Google Optimize shut down in September 2023, teams that had built their entire experimentation programme on it lost access to their experiment archives — years of learnings gone with the product. Consolidation makes the same risk systemic: when your vendor is acquired, its roadmap, pricing model, and data-retention policy become someone else's decision overnight.

## Mechanism 1: MTU Billing That Scales Against You

The first lock-in mechanism hides inside the pricing meter. Most enterprise CRO platforms bill on monthly tracked users (MTUs) — every visitor your site receives, whether or not they ever see a test. VWO's listed Starter plan is about $314 per month for 10,000 MTUs, but real contracts commonly land at $1,500–3,000 per month once add-ons get bundled in. The trap is structural: as your marketing succeeds and traffic grows, your bill rises automatically, even if you run the same three tests a month. Indian SaaS companies have publicly reported 2–3x renewal increases on VWO's MTU-based billing — not because they used more of the product, but because more people visited their site. And the increase arrives precisely when you are most committed: a year of experiments, segments, and integrations already lives inside the platform. Our [VWO MTU billing guide](https://pulsecro.com/blog/vwo-mtu-billing-guide/) shows how to model this bill curve before you're on it.

## Mechanism 2: Experiment History You Can't Take With You

Your experiment archive is the most valuable asset a CRO programme produces — and on many platforms, it is the hardest thing to export. Test hypotheses, variant designs, segment definitions, and results often exist only inside the vendor's reporting interface: no CSV download, no API for historical results, no way to rebuild them anywhere else. That archive is your institutional memory. It records which headlines worked, which pricing-page layouts failed, and what mobile visitors respond to — so losing it means the next tool starts from zero, re-running tests you already paid to learn from. Google Optimize customers lived through the worst case in September 2023, when the shutdown took experiment archives down with the product. The defence is boring and effective: during the trial, attempt a full export of one test's results yourself. If the answer is "contact support" or "available on the enterprise tier", you have found the lock-in before it found you.

## Mechanism 3: Visual-Editor Changes That Exist Only in Their Platform

No-code visual editors are the best and worst part of modern CRO tools. Best, because a marketer can change a headline, hide a section, or restyle a button without waiting on a developer. Worst, because every one of those changes is stored as proprietary instructions inside the vendor's platform and applied to your site at runtime through their script. Cancel the subscription and the winning variant you "shipped" six months ago silently disappears, because it never existed in your codebase at all. Teams routinely discover this mid-migration: dozens of small conversion wins — trust badges, reworded CTAs, reordered sections — all evaporate the moment the script is removed. The fix is process, not tooling. Every winning test must be hard-coded into your site by a developer after it is declared, so the testing tool stays an experimentation layer rather than becoming a shadow CMS. If your team is not doing this today, you are more locked in than you think.

## Mechanism 4: Annual Contracts, Auto-Renewal, and Negotiation-Only Pricing

Enterprise CRO pricing is designed to be negotiated, not read. AB Tasty's average contract runs around $45,000 per year according to third-party spend trackers, and there is no public price list to check that figure against. Renewal discounts of 15–40% off list are commonly negotiated — which sounds like a win until you see what it implies: the list price is fiction, and your real price depends on your appetite for a procurement fight every twelve months. Annual contracts with auto-renewal clauses raise the stakes further; miss the cancellation window and you are committed for another year at whatever the new rate is. The January 2026 merger of VWO and AB Tasty under Everstone Capital adds a fresh wrinkle. Both products operate separately for now, but their roadmaps are expected to converge, and customers on either side will eventually be re-papered onto whichever pricing model the combined company prefers. Our [AB Tasty pricing breakdown](https://pulsecro.com/blog/ab-tasty-pricing-2026/) covers what current contracts actually look like.

## Mechanism 5: Bundled Modules That Multiply Your Dependencies

The final mechanism is the bundle. Modern experimentation suites rarely sell testing alone: analytics, session insights, personalisation, and feature flags arrive as separately billed modules on one contract. VWO's FullStack, Insights, and Personalize add-ons are how a $314 listed plan becomes a $1,500–3,000 monthly invoice — our [VWO modular pricing analysis](https://pulsecro.com/blog/vwo-modular-pricing-cost-2026/) walks through the full arithmetic. Hotjar's absorption into Contentsquare between July 2025 and 2026 showed the endgame: standalone signups ended, features were split across three separately billed modules, and existing customers faced forced migrations on roughly 30 days' notice. Bundling deepens lock-in because leaving no longer means replacing one tool; it means replacing three or four at once — testing, heatmaps, recordings, personalisation — each with its own data to migrate and integrations to rebuild. Any single module is replaceable in a weekend. The bundle is a quarter-long migration project, and vendors understand that maths better than you do.

## The Escape Checklist: What to Verify Before You Sign

Every mechanism above is detectable before you sign anything. Switching A/B testing tools is a project either way — these five checks decide whether it is a weekend or a quarter. Put them to the vendor in writing:

- **Data export.** Can you download every test's results as CSV or PDF without an enterprise tier or a support ticket? Ask for a live demonstration, not a roadmap answer.
- **Month-to-month option.** Is there a plan with no annual commitment? A vendor that only sells annual contracts is pricing in your inability to leave.
- **Public pricing.** Can you see the real price — including the modules you will actually need — on a public page? Negotiation-only pricing means renewal-time surprises.
- **Script-swap cost.** What breaks when the snippet is removed? Count the winning variants that exist only in their editor and nowhere in your codebase.
- **Where results live.** Can reports be shared outside the platform — exported, linked, emailed — so your experiment archive survives the tool?

If a vendor fails two or more of these, the subscription price is not the real price. To put a rupee figure on what an honest alternative is worth on your traffic, run your numbers through our [revenue uplift calculator](https://pulsecro.com/tools/revenue-uplift-calculator/).

## Why India and SEA Feel Renewal Shock Hardest

Enterprise CRO pricing is written in US dollars for US budgets, and the exchange rate does not care about your market. Entry-level enterprise testing tools start at ₹15,000+ per month in India — roughly an 8x gap against a tool like Pulse CRO's Pro plan at ₹1,856 per month, and that is before add-ons. For an Indian D2C brand or a Singapore SaaS startup, a 2–3x MTU renewal increase is not a budget line-item conversation; it can be the difference between running an experimentation programme and shutting it down. The negotiation dynamic is lopsided too: you are arguing in INR revenue terms against a price list written for US enterprise procurement, where even a 15–40% discount off an inflated list price still lands above your entire marketing tools budget. That is why lock-in bites hardest in this region — the exit costs are identical to what a US company faces, but the renewal shock arrives with several times the relative force.

## Choosing a Tool That Doesn't Need an Exit Plan

The anti-lock-in posture is easy to describe because it is the opposite of everything above: public flat pricing you can read without a sales call, no annual contract required, and results you can export from day one. That is deliberately how Pulse CRO is built — the free plan includes full reports, statistical significance, and winner declaration, and Pro at $20 per month (₹1,856) adds CSV and PDF export plus shareable report links, month to month, cancel whenever. But whichever tool you pick, the principle matters more than the brand. Run the escape checklist before you sign. Hard-code every winning variant into your site. Keep your experiment log in a document you own, not in a vendor's dashboard. The consolidation wave of the past 18 months will not be the last — vendors will keep merging and pricing models will keep changing. The teams that ride out those waves are the ones whose data, wins, and history never belonged to the vendor in the first place.

For a worked example of how fast the ground moves under you, [the completed VWO and AB Tasty merger](/blog/vwo-ab-tasty-merger-india-2026/) removed a free tier, moved mid-tier pricing behind a login, and concentrated ~90% of revenue outside India and SEA — all within a few months of the deal closing.

Start optimising your conversion rate free — no contract, no lock-in — at pulsecro.com.
