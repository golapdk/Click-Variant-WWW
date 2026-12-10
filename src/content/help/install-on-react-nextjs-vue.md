---
title: "Install PulseCRO on React, Next.js or Vue"
description: "Add the PulseCRO snippet to a React, Next.js or Vue single-page app so it loads once and follows page changes without a full page reload."
section: "Install"
order: 7
updatedDate: 2026-12-07
where: "Containers › your container › Settings › Install the tracking snippet"
---

Single-page apps (React, Next.js, Vue, Nuxt, Angular and similar) change pages without a full reload. PulseCRO handles this for you: you add the snippet once, and page changes inside the app are picked up automatically.

## Where to put the snippet

Add the snippet to the `<head>` of the root HTML that every page of your app uses:

- **React (Vite, Create React App) and Vue:** `index.html`.
- **Next.js:** the custom `_document` file (Pages Router) or the root layout (App Router).
- **Other frameworks:** the root HTML template, often called `app.html`.

Copy the snippet from your container's **Settings** (click **Copy**) and keep it exactly as it is.

## Steps

1. Paste the snippet as an inline script in the root HTML, inside `<head>`. In JSX you will need to output it as raw HTML rather than as a React component.
2. Deploy your app.
3. In PulseCRO, click **Verify installation** in your container's **Settings**.

![Container settings with the snippet and the Copy button](/help/images/install-on-any-website-1.webp)

## Make sure Verify can see it

PulseCRO's Verify reads the HTML your server sends for the website address in your container. It does not run your app's JavaScript. So:

- Put the snippet in the HTML that is sent from the server or the static `index.html`.
- Do not add it later from inside a component (for example in a `useEffect` or `mounted` hook). It may still load for visitors, but Verify will not find it, and A/B tests can show the original page briefly before changing it.

## Good to know

- You do not need to add anything for route changes. When a visitor moves to another page inside the app, PulseCRO checks which experiences should run there.
- If your app sends a Content-Security-Policy header, allow PulseCRO's domain. Your container's **Settings** checks this automatically and shows the exact domain and server-specific instructions if it finds a block.

Not detected? See [Verify says "not found"](/help/verify-says-not-found/).
