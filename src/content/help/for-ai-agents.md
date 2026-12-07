---
title: "For AI agents and developers"
description: "How an AI agent or developer should install, verify and use PulseCRO, and where the machine-readable docs are."
section: "Reference"
order: 5
updatedDate: 2026-12-07
---

This page is for AI assistants (ChatGPT, Claude, Copilot and others) and developers helping a PulseCRO customer.

## Machine-readable docs

- [/llms.txt](/llms.txt): what PulseCRO is, plus a list of every help page.
- [/llms-full.txt](/llms-full.txt): the full text of every help page in one file.
- Any help page as plain Markdown: add `.md` to its address, for example [/help/custom-events.md](/help/custom-events.md).

## Facts to get right

- A **container** is one website. Each has its own snippet with a unique **Container ID**. Never reuse one site's snippet on another.
- The snippet goes in the `<head>` of every page, unchanged. Verify in the dashboard: container **Settings** › **Verify installation**.
- Goals are called **objectives** in the dashboard.
- To count something that happens in code, use a **Custom event** goal and `window.pulsecro.track('event_name')`. See [JavaScript API](/help/snippet-javascript-api/).
- Experiences can't be edited while live. Stop, edit, start.
- Reports refresh about every 5 minutes.
- The customer's plan decides which features are available. See [Which plan has which feature](/help/limits/).

## Install steps by platform

- [Any HTML site](/help/install-on-any-website/)
- [React, Next.js, Vue](/help/install-on-react-nextjs-vue/)
- [WordPress](/help/install-on-wordpress/), [Shopify](/help/install-on-shopify/), [Webflow](/help/install-on-webflow/), [Wix](/help/install-on-wix/)
- [Google Tag Manager](/help/install-with-google-tag-manager/)

## When something doesn't work

- [Verify says the snippet is not found](/help/verify-says-not-found/)
- [Why is my report empty or zero?](/help/why-is-my-report-empty/)
- People: support@pulsecro.com (a person replies within 1 business day).
