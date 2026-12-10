---
title: "Send leads to HubSpot, Mailchimp, Klaviyo or Brevo"
description: "Add every popup, slide-in and form lead to HubSpot, Mailchimp, Klaviyo or Brevo automatically with your own API key, and check the connection first."
section: "Experiences"
order: 5
updatedDate: 2026-12-10
where: "Your popup, exit popup, slide-in or form editor › Leads › Email tool or CRM"
---

Every lead with an email address can go straight into HubSpot, Mailchimp, Klaviyo or Brevo. This is on Pro and above. You use your own account with that tool: PulseCRO never needs a key of its own.

## Set it up

1. Open the editor of your popup, exit popup, slide-in or inline form and find the **Leads** box.
2. Under **Email tool or CRM**, pick your tool.
3. Paste the key from your tool and, for Mailchimp, Klaviyo and Brevo, the list ID. The steps below show where to find them.
4. Click **Check connection**. You should see **Connected**.
5. Save your popup or form. From now on, each new lead is added to your tool.

We store the key encrypted. After you save, the editor only shows **Connected**, never the key. To change it, paste a new key. To stop, click **Disconnect** or pick **None**, then save.

## HubSpot

1. In HubSpot, open **Settings** (the gear icon) and search for **Private apps**.
2. Create a private app, for example named "PulseCRO".
3. On the **Scopes** tab, add **crm.objects.contacts.read** and **crm.objects.contacts.write**.
4. Create the app, then copy its **access token** and paste it into PulseCRO.

The lead is added as a contact, or updated if the email already exists. We fill in the email and, when your form has them, first name, last name, phone and company.

## Mailchimp

1. In Mailchimp, click your profile icon, then **Profile** › **Extras** › **API keys**, and create a key. It ends in something like `-us21`.
2. For the **Audience ID**, go to **Audience** › **All contacts** › **Settings** › **Audience name and defaults**.
3. Tick **Ask new contacts to confirm by email** if you want Mailchimp to send a confirmation email first (double opt-in).

New leads are added to the audience, or updated if they are already in it.

## Klaviyo

1. In Klaviyo, open **Settings** › **API keys** and create a **private API key**. Give it full access to **Lists**, **Profiles** and **Subscriptions**.
2. For the **List ID**, open the list under **Lists & segments**, then its **Settings**.

New leads are subscribed to the list. If the list uses double opt-in, Klaviyo sends its confirmation email first.

## Brevo

1. In Brevo, open the menu under your name, then **SMTP & API** › **API keys**, and create a key.
2. For the **List ID**, go to **Contacts** › **Lists**. The ID is the number next to the list.

New leads are added to the list, or updated if they already exist.

## Good to know

- Only leads with an email address are sent. Answers without an email, like a feedback or NPS answer, are not.
- If your tool is down, the lead is still saved in PulseCRO: see it under **Reports**.
- Menus in these tools change from time to time. If a step looks different, search your tool's help for "API key".
- You can use a webhook too. See [Send leads to Zapier or Make](/help/send-leads-to-zapier-or-make/).
