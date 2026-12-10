---
title: "Verify says the snippet is not found"
description: "The common reasons PulseCRO cannot detect your snippet when you click Verify, such as caching or the wrong page, and how to fix each one."
section: "Troubleshooting"
order: 8
updatedDate: 2026-12-02
---

When you click **Verify**, PulseCRO's server loads the website address saved in your container and looks for your snippet in the page's HTML. If it says **Not found** or **Not detected**, work through this list.

## 1. Wrong website address

Open your container's **Settings** and check **Website Domain** under Container details. It must be the live site where you added the snippet, not a staging copy or an old domain. To change it, click **Edit**. Changing the domain resets verification, so verify again afterwards.

## 2. The change is not published yet

- Website builders (Webflow, Wix, Shopify themes) need you to save and publish.
- **Google Tag Manager:** click **Submit** and publish the container. Preview mode does not count.

## 3. Caching

Your host, a caching plugin or a CDN (such as Cloudflare) may still serve the old page without the snippet. Clear every cache, wait a minute and verify again.

## 4. The snippet is in the wrong place

- Paste it inside `<head>` on every page, including the page at your Website Domain address.
- Verify reads the HTML as sent from your server. A snippet added later by JavaScript (other than through Google Tag Manager) is not visible to it.
- Do not edit the snippet. Verify looks for your exact container ID.

## 5. The page is not public

Password-protected stores, maintenance or "coming soon" pages, and firewalls that block automated visitors stop the check. If PulseCRO reports an SSL certificate error, your site's certificate needs fixing first.

## Verified, but nothing shows on your site

Your site may send a **Content-Security-Policy** header that blocks PulseCRO's script. PulseCRO checks this automatically each time you open your container's **Settings**. If it shows **Your site is blocking the SDK**, it also shows the domain to allow and instructions for Nginx, Apache, Next.js / Vercel, Cloudflare, Express / Node, WordPress and Caddy. If you already have a CSP header, add the domain to its existing `script-src` and `connect-src` values rather than adding a second header.

Also check that the experience is live and that its **Page targeting** matches the page you are looking at.

Still stuck? Email support@pulsecro.com with your website address. A person replies within 1 business day.
