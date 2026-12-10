---
title: "Choose where an experience runs"
description: "Choose where a PulseCRO experience runs: page targeting decides which pages it shows on, and audience rules decide which visitors see it."
section: "Experiences"
order: 10
updatedDate: 2026-12-07
where: "Open an experience › Page targeting / Audience targeting"
---

Every experience has two filters:

- **Page targeting**: which pages it runs on.
- **Audience targeting**: which visitors see it, for example only mobile visitors.

## Page targeting

1. Open the experience. Under **Page targeting**, click the pencil (edit) button next to the page address.
2. Under **Activate On**, pick a **Target Type**:
   - **URL**: the full address, for example `https://yoursite.com/pricing`.
   - **URL path**: just the part after the domain, for example `/pricing`.
   - **URL subdomain**: for example `shop.yoursite.com`.
   - **URL fragment** and **URL parameter**: the part after `#`, or a value such as `?utm_source=google`.
3. Pick a **Match Type**: **matches** (exactly), **contains** or **starts with**, and type the value. **Current rule** shows the rule in plain words.
4. Under **Do Not Activate On**, add pages to skip, such as your checkout, and click **Add**.
5. Click **Save**.

![The page targeting drawer with Activate On and Do Not Activate On](/help/images/targeting-and-audience-1.webp)

Tip: "URL contains /blog/" runs on every blog post. "URL matches" runs on one page only.

## Audience targeting

1. Under **Audience targeting**, click **Add Rules**.
2. Pick a rule, for example **Device Type** (Desktop, Mobile, Tablet), **Geo / Country**, **Referrer URL** or **Cookie Value**. Popups, banners and slide-ins also offer **Visit Count**, **Scroll Depth**, **Time on Page** and **Element Clicked**.
3. Save.

With no rules, every visitor on the targeted pages can see the experience. Audience rules are on the Pro and Pro Plus plans.

## Good to know

- You can't change targeting while an experience is live. Stop it, change it, start it again.
- If your site has several subdomains, see [Track across subdomains](/help/track-across-subdomains/) for which rules reach the other subdomains.
