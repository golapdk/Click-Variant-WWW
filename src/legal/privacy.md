Last updated: 8 December 2026

PulseCRO ("we", "us") is operated by Pulse CRO, Guwahati, Assam, India. This policy
explains what personal data we handle, why, and your choices. Questions: support@pulsecro.com.

## 1. Two kinds of data, two roles

- **Our customers' accounts** (people who sign up for PulseCRO). For this data we are the **controller**.
- **Visitors of our customers' websites**, where a customer has installed the PulseCRO snippet. For this data our
  customer is the controller and we are a **processor** acting on their instructions (see our [Data Processing
  Agreement](/dpa/)). If you visited a website that uses PulseCRO and have a question about your data, contact that website;
  we will help them answer you.

## 2. Data about our customers

| What | Why | Legal basis (GDPR) |
|---|---|---|
| Email, optional name and phone, password (stored only as a bcrypt hash) | Create and secure your account | Contract |
| Two-factor (2FA) settings, stored encrypted; trusted-device cookie | Secure sign-in, if you turn 2FA on | Contract |
| Sign-in history: time, IP address, country, browser, device | Detect suspicious sign-ins, support | Legitimate interest (security) |
| Workspaces, websites, experiments, team members and invitations | Provide the service | Contract |
| Billing details: plan, invoices; card or UPI details are handled by Razorpay or Stripe, never stored by us | Take payment, tax invoices | Contract, legal obligation |
| Error reports from the dashboard (page, message, browser) | Fix bugs | Legitimate interest |
| Text you enter in AI features and the page content they read | Generate suggestions (Pro Plus) | Contract |
| Emails we send you and your replies | Service and account messages | Contract, legitimate interest |

**Cookies on app.pulsecro.com:** `access_token` (1 hour) and `refresh_token` (30 days) keep you signed in;
`mfa_trust` (30 days) remembers a trusted browser for 2FA. All are strictly necessary. `pcro_user` (1 year, on all of pulsecro.com) is set after you sign in and holds only the value "1", so our own website does not show you sign-up popups; it contains no account details, and you can delete it in your browser at any time.

**Our marketing website (pulsecro.com)** uses Google Tag Manager and Cloudflare analytics to measure visits, and
the PulseCRO snippet itself (we use our own product). Visitors from the EU/EEA, the UK and Switzerland are asked
first and can accept or decline; elsewhere these analytics run by default. Anyone can change the choice with
"Cookie settings" in the footer. The choice is stored in your browser (localStorage), not in a cookie. If you accepted, the sign-up page on app.pulsecro.com also uses Google Analytics (the link to it carries "pc=1" so it knows); it is never used after you sign in.

## 3. Data about visitors of our customers' websites (processor)

When a customer installs the snippet, it may collect, depending on which features the customer turns on:

- **A random visitor ID** stored in the visitor's browser storage (localStorage). The snippet **does not set
  cookies**. It also stores which test version the visitor saw and when a popup was last shown.
- **Page activity:** pages viewed (full URL), referrer, browser and screen size, country (derived by our CDN from the
  IP address; **we do not store visitors' IP addresses**), scroll depth, time on page, links clicked, positions of
  clicks for heatmaps, and up to 30 characters of text of an element clicked repeatedly or without effect.
- **Form analytics:** how long fields take to fill and which fields are left. **Field values are not collected**
  by form analytics.
- **Form and popup submissions:** whatever the customer's form asks for (for example name, email, phone), plus
  page, referrer, browser and country, and any consent the visitor gave.
- **Optional data the customer sends us:** an order value, currency and order ID, or the customer's own user ID.

**Consent:** customers can turn on consent mode. Then no visitor ID is stored and no tracking data is sent until
the visitor consents through Cookiebot, OneTrust, Google Consent Mode or our own consent call. Even with consent
mode on, the snippet asks our server for the visitor's country (to apply location rules) and sends error reports
without personal data. Visitors can opt out on any site with `pulsecro.optOut()`; customers can expose this in
their own privacy settings. We do not currently respond to Do Not Track or Global Privacy Control signals.

**Bots** (search crawlers, headless browsers) are filtered out and not recorded.

## 4. Who we share data with

We do not sell personal data. We use these service providers (sub-processors):

| Provider | Purpose | Location |
|---|---|---|
| DigitalOcean | Server and database hosting | India |
| Cloudflare | Network, security, DNS, email routing, Turnstile CAPTCHA | Global |
| Brevo | Sending emails | EU |
| Razorpay | Payments | India |
| Stripe | Payments (international) | Global |
| Groq, Anthropic or Google (Gemini), whichever is enabled | AI features (Pro Plus) | USA |
| Google | reCAPTCHA if a customer chooses it; Tag Manager on pulsecro.com; fonts in the dashboard | Global |

When a customer connects them, data also goes to the customer's own tools: their webhook URL, notification email,
Google Analytics 4, Segment, or analytics tools already on their website. We may disclose data if the law requires.

## 5. How long we keep data

- **Account data:** while your account exists. Deleting your account removes it at once; sign-in history is kept
  without your email or IP address.
- **Experiment data** (events, heatmaps, form analytics): while the experiment exists. For an archived
  experiment they are deleted 24 months after it was last changed. Deleting an experiment, website or workspace deletes
  its events, heatmap clicks, form analytics and form submissions.
- **Form and popup submissions:** until the customer deletes them (one by one or all at once).
- **Activity log:** 90 days. **Sign-in history:** 12 months. **Dashboard error reports:** 90 days.

## 6. Security

Traffic is encrypted (HTTPS). Passwords are hashed with bcrypt; 2FA secrets are encrypted. Two-factor sign-in is
available for every account. Access to production systems is limited to the Pulse CRO team members who need it. No system is perfectly
secure; we will notify affected customers without undue delay if a breach affects their data.

## 7. Your rights

Depending on where you live (including the GDPR, UK GDPR and India's DPDP Act), you can ask to access, correct,
delete or export your data, object to or restrict processing, and complain to your data protection authority.
Email support@pulsecro.com; we reply within 30 days. Customers can delete their own experiments, websites,
workspaces and leads in the dashboard, and delete their whole account in Profile → Delete account (this also
deletes the workspaces they own; a workspace with teammates must be handed over first).

## 8. International transfers

Our providers may process data outside your country. Where the GDPR applies, we rely on the providers' Standard
Contractual Clauses or adequacy decisions.

## 9. Children

PulseCRO is a business tool and not meant for children under 18.

## 10. Changes

We will post changes here and email customers about material changes before they take effect.
