---
title: "CRO for Indian Fintech: Optimising KYC Flows Under the DPDP Act"
description: "India's Digital Personal Data Protection Act (DPDP) changes how fintech platforms collect consent. Here's how to A/B test KYC and onboarding flows while staying compliant."
pubDate: 2026-04-30
author: "PulseCRO Team"
tags: ["fintech", "cro india", "dpdp", "kyc conversion"]
image: /blog/images/cro-fintech-india-dpdp.webp
faqs:
  - q: "Does the DPDP Act affect A/B testing in India?"
    a: "The Digital Personal Data Protection Act (DPDP) 2023 requires explicit consent for personal data collection. A/B testing tools that store user identifiers or behaviour data need a compliant consent flow. PulseCRO uses a lightweight, anonymised tracking approach — we do not store personally identifiable information by default. For regulated fintech platforms, consult your legal team about which data elements your testing tool collects."
  - q: "What is the typical KYC drop-off rate for Indian fintech apps?"
    a: "Indian fintech KYC drop-off rates are often high. The highest drop-off points are: Aadhaar OTP verification (network + trust issues), PAN upload step (users don't have the document ready), and the video KYC step (camera permission friction on Android). Each of these is a testable conversion surface."
  - q: "How do I A/B test a KYC flow without violating data protection regulations?"
    a: "Test the UI presentation — form layout, field order, progress indicators, copy — not the data you collect. A/B testing which screen shows Aadhaar first vs PAN first is testing UX, not data handling. You are not changing what data you collect; you are changing how you ask for it. This is compliant A/B testing under DPDP as long as your consent mechanism for the test itself is in order."
seoTitle: "CRO for Indian Fintech: KYC Flows Under DPDP"
---

# CRO for Indian Fintech: Optimising KYC Flows Under the DPDP Act

Indian fintech has a conversion problem that doesn't exist at the same scale anywhere else in the world: a mandatory KYC process that sits between a user and their first transaction — and a new data protection law that changed how consent must be collected.

The result is a multi-screen funnel with multiple drop-off points, where each step is both a compliance requirement and a conversion problem.

This guide covers the intersection of CRO and DPDP compliance for Indian fintech teams: what you can test, what you can't, and where the highest-leverage experiments are.

## The Indian Fintech KYC Conversion Stack

A typical Indian fintech KYC flow (personal loans, wallets, investing apps) looks like this:

1. Mobile number entry + OTP (usually high completion — low friction)
2. PAN card number entry (drop-off: moderate)
3. Aadhaar-linked OTP (drop-off: significant)
4. Selfie / video KYC (drop-off: often the highest)
5. Bank account linking (drop-off: moderate)

Total funnel: losses compound, so a large share of users who complete mobile OTP never finish the full KYC.

Each step is a testable conversion surface. And under DPDP, each data collection step is also a consent surface.

## What the DPDP Act Changes for CRO Teams

The Digital Personal Data Protection Act 2023 (effective 2025) requires:

- **Explicit, informed consent** before collecting personal data
- **Purpose limitation** — data collected for one purpose cannot be used for another without fresh consent
- **Right to withdraw consent** at any point

For A/B testing teams, this creates a practical question: does running an A/B test on a consent screen require its own consent?

The answer is nuanced. Testing the **presentation** of a consent form — layout, copy, button placement — is UX testing, not data collection. You are not collecting additional data by testing how the consent form looks.

Testing **what you collect** — for example, testing whether asking for Aadhaar earlier in the flow increases completion — is testing the data architecture, not just the UX. This requires legal sign-off, not just a CRO team decision.

**Practical rule:** Test the form UI freely. Test the data collection sequence in consultation with your legal/compliance team.

## 5 High-Impact KYC CRO Tests for Indian Fintech

### Test 1: PAN vs Aadhaar — Which Document First?

Most Indian fintech apps ask for PAN first, then Aadhaar. The logic: PAN has lower drop-off (most users have their PAN number memorised), and Aadhaar OTP takes more steps.

But the ordering isn't obviously correct. Some platforms have seen Aadhaar-first increase overall completion because users who don't have their Aadhaar linked via OTP don't get stuck mid-funnel — they drop early, before investing further time.

**Test setup:**
- Control: PAN entry → Aadhaar OTP → Selfie
- Variant: Aadhaar OTP → PAN entry → Selfie

Track completion at each step separately, not just overall. You want to understand where drop-off moved, not just whether overall completion changed.

### Test 2: Progress Indicator Format

KYC flows are inherently long. Progress indicators help users understand how much is left.

Test three formats:
- Linear progress bar (% completed)
- Step counter ("Step 2 of 4")
- Estimated time remaining ("2 minutes left to complete")

"Time remaining" often outperforms step counts for users who have previously abandoned the flow and are returning — they want to know if the effort is worth re-starting. Step counters work better for first-time users.

Use PulseCRO's [geo-targeting](/tools/) to run this test separately on Tier 1 and Tier 2 city users — completion patience differs by location.

### Test 3: Selfie / Video KYC Camera Permission Copy

Camera permission is a trust flashpoint. Android shows a system-level permission dialog, but the copy your app shows before that dialog significantly affects whether users tap "Allow."

Test the pre-permission screen copy:
- Control: "We need camera access to verify your identity (required by RBI)"
- Variant A: "Take a 10-second selfie to complete your KYC — required by law"
- Variant B: "Almost done — quick face scan for final verification. Takes 10 seconds."

The "almost done" framing with a specific time estimate reduces camera permission denial rates by orienting the user toward completion rather than the request.

### Test 4: Aadhaar OTP Screen Wait Copy

Aadhaar OTP delivery is slow. Users wait 30–90 seconds for the UIDAI OTP to arrive. The copy displayed during this wait significantly affects whether users stay or abandon.

Control (most apps): Spinner + "Waiting for OTP…"

Test variants:
- "OTP sent. Aadhaar OTPs sometimes take up to 60 seconds — please wait"
- "Sent! Check your number ending in XXXX. OTP valid for 10 minutes."
- "OTP on the way — UIDAI network typically delivers in 30–60 seconds"

Setting explicit time expectations dramatically reduces "OTP not received" support tickets and reduces abandonment on the OTP waiting screen.

### Test 5: Bank Linking Method Order

For apps that require bank account linking, users can typically link via:
- Net banking (fastest for most users)
- IFSC + account number (slower, more friction)
- UPI ID (lowest friction if the user knows their VPA)

Test the default selection and the order in which options are shown. For consumer fintech (salary advance, neo-banking), UPI ID first often wins because most users have their UPI VPA memorised. For investment platforms, net banking first can win because the user already has their bank linked for trading.

---

## DPDP Consent Screen CRO

The DPDP consent screen — where users agree to data collection terms — is typically treated as a legal document, not a conversion surface. This is a mistake.

Consent screens have significant drop-off rates when they:
- Use legal language users don't understand
- Show a wall of text before any primary CTA
- Require explicit acknowledgement of 8+ different data categories

What you can test on the consent screen (compliant with DPDP):
- **Layout:** Checkbox placement, summary vs full text on load, accordion vs expanded view
- **Copy:** Plain language summary vs full legal language, "I agree to data collection" vs "I understand my data is secure and I can withdraw consent anytime"
- **CTA label:** "Agree and Continue" vs "I Understand — Continue" vs "Accept and Proceed"

What you cannot test: the actual consent categories, the consent mechanism itself, or data use descriptions.

The plain language summary variant consistently outperforms full legal text for consent completion. Users who understand what they're agreeing to complete the form — users who encounter a wall of legal text often abandon.

---

## Measurement Framework for Fintech KYC CRO

| Test | Primary Goal | Compliance Note |
|------|-------------|-----------------|
| Document order (PAN vs Aadhaar) | Overall KYC completion rate | Legal review required — sequence changes |
| Progress indicator | Step-by-step completion rates | No compliance impact — UX only |
| Camera permission copy | Permission grant rate | No compliance impact — UX only |
| Aadhaar OTP wait copy | OTP screen abandonment rate | No compliance impact — UX only |
| Bank linking method order | Bank linking completion rate | Legal review if method changes affect data scope |
| Consent screen layout | Consent completion rate | Legal sign-off on any copy changes near consent language |

---

## Getting Started

Indian fintech KYC flows are among the most complex conversion funnels to optimise — but also among the highest-leverage. For example, a 10-percentage-point improvement in KYC completion at a fintech platform with 100,000 monthly signups = 10,000 additional activated users.

Start with the progress indicator test (Test 2) — it's the lowest-risk, highest-confidence experiment you can run on a KYC flow. No legal review needed, no data architecture changes, and the impact on completion rates is measurable within 2 weeks.

Use our [A/B test duration calculator](/tools/ab-test-duration-calculator/) to estimate how long your test needs to run at your current traffic levels before reaching statistical significance.

**[Start with PulseCRO — ₹1,856/month →](https://app.pulsecro.com)**
