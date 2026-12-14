---
title: "Cookieless A/B Testing: How to Run Experiments Under India's DPDP Act"
description: "India's DPDP Act 2023 changes how you track users. Here's how to run compliant A/B tests without third-party cookies — and why cookieless testing often produces better data."
pubDate: 2026-05-04
author: "PulseCRO Team"
tags: ["cookieless a/b testing", "dpdp act india", "privacy-first cro", "a/b testing compliance", "consent management"]
image: /blog/images/cookieless-ab-testing-dpdp-india.webp
imageAlt: "Cookieless A/B Testing Under India DPDP Act"
faqs:
  - q: "Does India's DPDP Act 2023 affect A/B testing?"
    a: "Yes. The DPDP Act requires consent before collecting personal data. Tracking users across sessions using third-party cookies without explicit consent is non-compliant under DPDP. However, first-party cookies (set by your own domain) for functional purposes — such as keeping a user in a consistent A/B test variant — are generally considered functional data, not personal data tracking, especially if no personally identifiable information is attached. Consult legal counsel for your specific implementation."
  - q: "What is cookieless A/B testing?"
    a: "Cookieless A/B testing assigns users to variants without using third-party tracking cookies. Methods include: first-party session cookies (compliant under DPDP when used for functional purposes), URL parameter-based assignment, server-side user ID hashing, and edge-computed variant assignment based on non-personal signals. The goal is consistent variant delivery without storing personal data."
  - q: "Will removing cookies affect my A/B test data quality?"
    a: "Removing third-party cookies improves data quality for A/B tests, because third-party cookie blocking (Safari ITP, Firefox ETP, Chrome CHIPS) was already causing uneven variant assignment. Users with cookies blocked were falling into the 'control' group by default in most SDKs, biasing results. Cookieless and first-party cookie approaches produce more consistent assignment across all users."
  - q: "Does Pulse CRO support cookieless A/B testing?"
    a: "PulseCRO sets no cookies: it keeps a random visitor ID and the variant assignment in your site's own browser storage (localStorage), not on a third-party tracking domain. No cross-site profiles are built and visitor IP addresses are not stored. With consent mode on, nothing is stored or sent until the visitor consents, which is the safe setup under the DPDP Act."
seoTitle: "Cookieless A/B Testing Under India's DPDP Act"
---

India's Digital Personal Data Protection (DPDP) Act 2023 is now operative. If you are running A/B tests using third-party cookies — which includes most major A/B testing platforms' default configurations — you need to audit your setup before running your next experiment.

This is not a reason to stop A/B testing. It is a reason to do it better.

Cookieless A/B testing — using first-party cookies, server-side assignment, or edge-based approaches — produces more reliable data than cookie-dependent approaches. Here is why, and how to implement it correctly.

---

## What the DPDP Act Says About Tracking

India's DPDP Act 2023, operative from 2024 under the rules framework, establishes:

1. **Consent requirement:** Personal data cannot be processed without explicit consent from the data principal (the user).
2. **Purpose limitation:** Data collected for one purpose cannot be used for another.
3. **Data minimisation:** Only collect data necessary for the stated purpose.

For A/B testing, the relevant question is: what counts as personal data in the context of experiment tracking?

**Third-party cookies that build cross-site profiles:** Almost certainly require consent under DPDP. These cookies identify users across domains and are used to build advertising profiles — this is personal data processing.

**First-party session cookies for variant assignment:** Generally not personal data under DPDP if they:
- Do not contain any personally identifiable information (name, email, phone, UPI ID)
- Are used only to ensure a consistent user experience within your own site (keeping users in the same test variant)
- Are disclosed in your privacy policy

**Analytics that aggregate, not identify:** Session counts, conversion counts, and aggregated heatmaps do not constitute personal data under DPDP if they cannot be linked back to an individual.

The practical conclusion: **you can run A/B tests compliantly under DPDP using first-party functional cookies, as long as you are not tracking individual user identity or sharing data with third parties.**

---

## The Problem with Third-Party Cookie Testing

Before discussing the DPDP-compliant approach, it is worth understanding why the third-party cookie approach was already producing poor data — even before compliance became a concern.

**Safari's Intelligent Tracking Prevention (ITP)** blocks or restricts third-party cookies. For a 3-week A/B test, a meaningful share of Safari users (iOS has a significant share among urban Indian users) may be re-assigned to a different variant mid-experiment.

**Firefox's Enhanced Tracking Protection (ETP)** blocks most third-party cookies by default.

**Chrome's CHIPS proposal** (Cookies Having Independent Partitioned State) will partition third-party cookies, preventing cross-site tracking — rolling out through 2025–2026.

The result: third-party cookie-based A/B tests are already unreliable for a significant share of your Indian users. The data quality problem preceded the compliance problem.

---

## How Cookieless A/B Testing Works

There are four approaches, ordered from simplest to most sophisticated:

### Approach 1: First-Party Cookies (Recommended for Most Sites)

Set a cookie on your own domain (not a third-party domain) that stores the variant assignment. This is the approach Pulse CRO uses.

```
Set-Cookie: abt_variant_hero=treatment; Domain=yoursite.com; Path=/; Max-Age=2592000; SameSite=Lax
```

The cookie is:
- Set by your domain, not a third-party tracker
- Contains no personal data (just a variant identifier)
- Used only to maintain a consistent experience on your site
- Disclosed in your privacy policy

This approach is compliant under DPDP for functional purposes, requires no consent popup for the cookie itself, and works in all browsers (first-party cookies are not blocked by ITP or ETP).

**Variant assignment stays consistent across sessions for 30 days.** Users see the same variant every time they visit. Your experiment data is clean.

### Approach 2: URL Parameter Assignment

For campaigns, landing pages, or situations where users come from a specific source:

```
yoursite.com/landing?variant=treatment
```

The variant is assigned from the URL parameter and stored in session storage (not persistent cookies). This is fully cookieless and DPDP-compliant.

Limitation: only works for sessions where users enter from the parameterised URL. If a user navigates directly to your homepage on a return visit, they get a new random assignment.

**When to use:** Testing landing pages for specific campaigns. Not suitable for testing homepage variants for organic traffic.

### Approach 3: Server-Side User ID Hashing

For authenticated users (logged-in state), assign variants deterministically based on a hash of the user's internal ID.

```python
import hashlib

def get_variant(user_id: str, experiment_id: str) -> str:
    hash_input = f"{user_id}:{experiment_id}"
    hash_value = int(hashlib.sha256(hash_input.encode()).hexdigest(), 16)
    # 50/50 split — no random, fully deterministic
    return 'treatment' if (hash_value % 2 == 0) else 'control'
```

This requires:
- User is logged in (you have an internal user ID)
- No cookies needed
- User always gets the same variant — perfectly consistent
- No personal data stored for A/B testing purposes (hash is one-way)

**When to use:** In-app A/B testing for logged-in SaaS users. Ideal for testing onboarding flows, dashboard layouts, and in-app feature discovery. Not applicable for anonymous landing page testing.

### Approach 4: Edge-Based Variant Assignment

For Next.js and Vercel/Cloudflare deployments, assign variants at the edge using middleware before any HTML is sent to the browser.

The edge runtime has access to:
- IP geolocation (country, city — but not individual identifier)
- Browser fingerprint signals (screen resolution, language, OS)
- Traffic source (UTM parameters, referrer)

You can build a consistent variant assignment based on non-personal signals:

```typescript
// middleware.ts
export function middleware(request: NextRequest) {
  // Use a combination of signals that is consistent for this user
  // without storing any personal data
  const assignmentSeed = request.headers.get('accept-language') + 
    request.headers.get('user-agent')?.slice(0, 20);
  
  const variant = simpleHash(assignmentSeed) % 2 === 0 ? 'treatment' : 'control';
  
  const response = NextResponse.next();
  response.cookies.set('abt_variant', variant, { httpOnly: false });
  return response;
}
```

This is not perfectly sticky (user-agent strings can change), but for most web sessions, a user will receive a consistent variant across visits within a session. Combine with a first-party cookie for persistence.

---

## DPDP Compliance Checklist for A/B Testing

Use this checklist before running your next experiment:

**Data collection:**
- [ ] Variant assignment cookie is first-party (your domain) — not a third-party SDK domain
- [ ] Cookie contains no PII (no email, name, phone, device ID linked to identity)
- [ ] No data is shared with third-party advertising networks as part of A/B tracking

**Privacy policy:**
- [ ] Privacy policy discloses functional cookies used for A/B testing and personalisation
- [ ] Privacy policy states data retention period for experiment cookies (30 days recommended)
- [ ] Privacy policy explains user's right to opt out (clear cookie or use browser's cookie settings)

**Consent management:**
- [ ] If you use third-party analytics (GA4, Mixpanel) for conversion tracking, ensure these are gated on consent under DPDP
- [ ] Functional cookies (variant assignment) should be excluded from consent walls — they do not require consent under most interpretations of DPDP's functional data exemption

**Data processing:**
- [ ] No A/B test data is exported to third parties for advertising or profiling purposes
- [ ] Conversion data is aggregated before any reporting — individual user conversions are not surfaced

---

## Why Cookieless Testing Produces Better Data

Paradoxically, removing third-party cookie dependency improves your A/B test data quality:

**Consistent variant assignment.** Third-party cookie deletion can cause a noticeable share of users to be reassigned mid-experiment. First-party cookies are not affected by ITP/ETP. Your variant groups stay clean.

**No bot inflation.** Third-party tracking cookies inflate impressions with crawler traffic. First-party functional cookies are not set on crawler sessions (crawlers typically do not execute JavaScript). Your conversion rates reflect real user behaviour.

**True 50/50 split.** When third-party cookies are blocked and the SDK falls back to assigning a variant without cookie persistence, the same user may be counted in both the control and treatment groups across sessions. First-party cookies prevent this.

**Smaller, more accurate sample.** Without anonymous cookie-based inflated impressions, your true sample size is smaller but more accurate. This means: your significant A/B test results are genuinely significant, not artefacts of cookie inflation.

---

## Consent UI Best Practices for Indian E-Commerce

If your site uses any third-party tracking (GA4, Facebook Pixel, Hotjar) alongside A/B testing, you need a consent management platform (CMP) that handles DPDP correctly:

**What to include in your consent UI:**
- Categorise A/B testing cookies as "Functional" — not requiring consent, but disclosed
- Categorise analytics and advertising as "Analytics / Marketing" — requiring explicit opt-in
- Write the consent UI in English and Hindi for Tier 2 coverage
- Use a clear, binary yes/no — no pre-ticked boxes

**What not to do:**
- Do not gate your entire site on cookie consent (dark pattern, likely DPDP violation)
- Do not use deceptive interfaces that make "Reject all" hard to find
- Do not mix functional cookies and tracking cookies in the same consent category

The goal is to continue running A/B tests (functional, first-party — no consent needed) while separately managing consent for third-party analytics. These are two separate concerns.

---

## Summary

| Method | DPDP status | Browser compatibility | Stickiness |
|--------|-------------|----------------------|------------|
| Third-party cookies | Non-compliant (requires consent, cross-site) | Poor (blocked by ITP/ETP) | Low (deleted 24h–7 days) |
| First-party cookies (Pulse CRO) | Compliant (functional, no PII) | Excellent (not blocked) | High (30-day max-age) |
| URL parameter | Compliant | Excellent | Session only |
| User ID hash (logged-in) | Compliant | N/A (server-side) | Permanent |
| Edge middleware + first-party cookie | Compliant | Excellent | High |

Run your next experiment with first-party cookies. Your data will be cleaner, your compliance will be intact, and your results will be reliable.

Use Pulse CRO's [A/B test significance calculator](/tools/ab-test-calculator/) to validate results and the [sample size calculator](/tools/sample-size-calculator/) to plan your experiment runtime.
