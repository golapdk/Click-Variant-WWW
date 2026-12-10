---
title: "Where your data is stored"
description: "Which servers and services hold PulseCRO data, where they are, and what each one is used for, so you can answer your privacy and security questions."
section: "Team and account"
order: 20
updatedDate: 2026-12-03
---

## Main data: India

Your account, websites, experiences, results, heatmap clicks and leads are stored in PulseCRO's database on a server in **DigitalOcean's Bangalore (India) data centre**.

## Services that handle some data

| Service | What it is used for | What it sees |
|---|---|---|
| Cloudflare | Protects and speeds up our websites and the snippet | Web traffic passes through it; it does not store your PulseCRO data |
| Brevo | Sends our emails (sign-up, alerts, summaries) | Your email address and the email content |
| Razorpay | Payments in Indian rupees | Billing details you enter at checkout (we never see card numbers) |
| Google Analytics / Tag Manager | Visit statistics on pulsecro.com (the marketing site only, after consent) | Pages visited on pulsecro.com |

The snippet on **your** website sends events to PulseCRO. If your page already runs Google Tag Manager or Google Analytics, the snippet also adds experiment events to them, so they land in your own Google account (see [Google Analytics 4](/help/google-analytics-4/)). Server-side forwarding to GA4 or Segment only happens if you connect them in the website's Settings → Analytics Integrations.

## Your visitors' data

- The snippet stores a random visitor ID in the browser so each visitor sees the same version. It does not use names, emails or IP addresses for this.
- Leads from your forms and popups contain whatever fields you ask for. You can export them from each form and delete them.
- With [consent mode](/help/consent-mode/), the snippet stores nothing and sends nothing until your cookie banner says yes.

## Export and delete

- **Export:** workspace Settings → **Download all data (CSV)**, plus the lead export on each form.
- **Delete:** delete a website, or your whole account from **My Profile → Delete account**. This removes your data from the database.

Questions about data, a DPA or security: see [security](/security/) or email support@pulsecro.com.
