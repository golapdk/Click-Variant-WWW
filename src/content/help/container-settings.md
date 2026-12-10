---
title: "Container settings, explained"
description: "Every setting in a PulseCRO container's Settings page, in one line each: what it does, when to change it, and what happens if you leave it alone."
section: "Reference"
order: 2
updatedDate: 2026-12-07
---

Open your container and click **Settings**. Some settings are only shown to admins and owners.

| Setting | What it does |
|---|---|
| **Container details** | The container's name and **Container ID** (the ID inside your snippet). |
| **Website Domain** | The website this container is for. **Edit** changes it; changing it resets verification. |
| **What does this script do?** | A plain-language summary of what the snippet does on your site. |
| **Install the tracking snippet** | Your snippet with a **Copy** button, install steps for each platform and **Email this to my developer**. Once installed: **View snippet**. |
| **Verify installation** / **Re-verify** | Checks your Website Domain page for the snippet. See [Check that PulseCRO is working](/help/check-it-works/). |
| **What data do we collect?** | What the snippet collects, and what it never collects. |
| **Verify our server security yourself** | Links to independent tools that check PulseCRO's server security. |
| **Wait for visitor consent (GDPR)** | When on, PulseCRO stores and sends nothing until the visitor accepts analytics cookies. See [Consent mode](/help/consent-mode/). |
| **Track across subdomains** | One visitor across `www` and `app` (and other subdomains). See [Track across subdomains](/help/track-across-subdomains/). |
| **Analytics Integrations** | Send experiment events to Google Analytics 4 (**Measurement ID**, **API Secret**) and Segment (**Write Key**). See [Google Analytics 4](/help/google-analytics-4/). |
| **Experiment webhook** (under Analytics Integrations) | A **URL** to tell your other tools when a test starts, stops or gets a winner, with an optional **Signing secret**. See [Webhooks](/help/experiment-webhooks/). |
| **Danger Zone** | **Delete Container**: removes the container, its experiences and their data. This cannot be undone. |
