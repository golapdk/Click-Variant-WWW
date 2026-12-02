Last updated: 2 December 2026

This DPA forms part of the agreement between the customer ("Customer", controller) and Pulse CRO
("PulseCRO", processor) for the PulseCRO service, and applies when PulseCRO processes personal data of visitors to
the Customer's websites on the Customer's behalf.

## 1. Subject matter, duration, nature and purpose
- **Subject:** running A/B tests, popups, banners, slide-ins, forms and heatmaps on the Customer's websites and
  reporting results to the Customer.
- **Duration:** for the term of the Customer's subscription, plus the deletion period in section 9.
- **Nature:** collection through the PulseCRO snippet, storage, aggregation into reports, and forwarding to tools
  the Customer connects.

## 2. Data subjects and data
- **Data subjects:** visitors to the Customer's websites; people who submit the Customer's forms and popups.
- **Personal data:** random visitor ID kept in browser storage; pages viewed (full URL), referrer, user agent,
  screen size, country (IP address not stored); scroll, time on page, clicks and click positions, short text of
  clicked elements; form-field timing (not values); form and popup submissions (fields the Customer configures,
  e.g. name, email, phone), consent records; optional order value/ID and Customer user ID if the Customer sends them.
- **Special categories:** none intended. The Customer must not configure forms to collect special-category data or
  pass it to the snippet.

## 3. Customer's instructions and responsibilities
PulseCRO processes personal data only on the Customer's documented instructions, which are this agreement and the
Customer's configuration of the service. The Customer is responsible for having a legal basis, for its own privacy
notice and consent banner, and for turning on consent mode where consent is required. PulseCRO will tell the
Customer if it believes an instruction breaks data protection law.

## 4. Confidentiality
Everyone at PulseCRO who can access Customer personal data is bound by confidentiality.

## 5. Security measures (Annex: technical and organisational measures)
- HTTPS for all traffic; origin servers accept traffic only through Cloudflare.
- Tenant isolation: every request is checked against the user's workspace and role.
- Passwords hashed with bcrypt; 2FA available for all dashboard users, required for PulseCRO staff with admin access.
- Production access limited to the Pulse CRO team members who need it; administrative actions are written to an audit log.
- Bot and crawler traffic filtered.
- Uptime monitoring and error reporting are in place.

## 6. Sub-processors
The Customer authorises the sub-processors listed at pulsecro.com/privacy/ (section "Who we share data with"): DigitalOcean
(hosting, India), Cloudflare (network, security, CAPTCHA), Brevo (email), and, only when the
related feature is used, Google (reCAPTCHA) and the enabled AI provider (Groq, Anthropic or Google Gemini; page
content and aggregate statistics only). Payment providers process the Customer's own billing data, not visitor data.
PulseCRO will give at least 30 days' notice of a new sub-processor by email, and the Customer may object; if the
objection cannot be resolved, the Customer may cancel. PulseCRO imposes data protection terms on each
sub-processor equivalent to this DPA and remains responsible for them.

Tools the Customer connects itself (webhooks, notification email addresses, Google Analytics 4, Segment, analytics
scripts on the Customer's site) are the Customer's own recipients, not PulseCRO sub-processors.

## 7. Data subject requests
PulseCRO will help the Customer answer requests (access, deletion, etc.). Today the Customer can delete or export
form and popup submissions in the dashboard and delete experiments; for anything else (for example erasing one
visitor's events by visitor ID) the Customer emails support@pulsecro.com and PulseCRO responds within 10 business days.

## 8. Personal data breaches
PulseCRO will notify the Customer without undue delay, and where feasible within 72 hours, after becoming aware of
a breach affecting the Customer's personal data, with the information the Customer needs for its own notifications.

## 9. Deletion at the end of the service
After the subscription ends, the Customer can delete its workspace or its whole account in the dashboard, which
deletes its websites, experiments, events, heatmap clicks, form analytics and submissions, or ask PulseCRO to do so.

## 10. Audits
PulseCRO will provide the information needed to show compliance with this DPA, including answers to reasonable
security questionnaires once a year, and allow audits by the Customer or its auditor on 30 days' notice, at the
Customer's cost, limited to what is necessary.

## 11. International transfers
Where personal data from the EU/UK is processed in a country without an adequacy decision, the parties agree to
the EU Standard Contractual Clauses (and the UK Addendum), which are incorporated by reference.

## 12. Liability and precedence
Liability under this DPA follows the limits in the main agreement. If this DPA conflicts with the main agreement on
data protection, this DPA prevails.

Signed for the Customer: ____________________   Signed for PulseCRO: ____________________   Date: __________
