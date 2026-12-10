---
title: "Install PulseCRO on WordPress"
description: "Add PulseCRO to a WordPress site with our plugin or with the free WPCode plugin, then check the snippet is found before you start your first test."
section: "Install"
order: 2
updatedDate: 2026-12-10
where: "Containers › your container › Settings › Install the tracking snippet"
---

You can install PulseCRO on WordPress without editing your theme. Use our plugin (recommended) or, if you already use it, the free WPCode plugin. Either way you only do this once.

## Option 1: the PulseCRO plugin

1. In WordPress, go to **Plugins → Add New**, search for **PulseCRO**, click **Install Now**, then **Activate**. (It is the official plugin: [wordpress.org/plugins/pulsecro](https://wordpress.org/plugins/pulsecro/).)
2. In PulseCRO, open your container and click **Settings**. Copy the **Container ID** shown under Container details. It looks like AB-123-C4-D5. (In the setup wizard it is shown as "Your site ID".)
3. In WordPress, go to **Settings → PulseCRO**, paste the ID into **Site ID** and click **Save Changes**. The page then says "Installed. Now press Verify in PulseCRO."
4. In PulseCRO, click **Verify installation**.

Can't install plugins from the directory (some hosts block it)? Download [pulsecro-wordpress.zip](https://pulsecro.com/downloads/pulsecro-wordpress.zip) and use **Plugins → Add New → Upload Plugin** instead, then follow steps 2 to 4.

![Container settings with the snippet and the Copy button](/help/images/install-on-any-website-1.webp)

Installed from the directory, the plugin gets updates through WordPress like any other plugin. It adds the snippet near the top of the `<head>` on every page of your site. It does not load on the WordPress admin screens.

## Option 2: WPCode

1. Install and activate the free **WPCode** plugin (Plugins → Add New).
2. In PulseCRO, open your container's **Settings** and click **Copy** on the snippet.
3. In WordPress, go to **Code Snippets → Header & Footer**.
4. Paste the snippet into the **Header** box and click **Save**.
5. In PulseCRO, click **Verify installation**.

Use only one of the two options, not both.

## If Verify says "not found"

- **Caching plugins** (and host or CDN caches) can keep serving the old page without the snippet. Clear the cache, then verify again.
- Check that the website address saved in your container is the live WordPress site, not a staging copy.
- Maintenance or "coming soon" modes hide the real page from our check.

More fixes: [Verify says "not found"](/help/verify-says-not-found/).
