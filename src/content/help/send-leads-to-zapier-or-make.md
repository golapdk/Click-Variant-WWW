---
title: "Send leads to Zapier or Make"
description: "Send every popup, slide-in and form lead to Zapier or Make with a webhook, and send a test lead before a real visitor signs up to check it works."
section: "Experiences"
order: 4
updatedDate: 2026-12-10
where: "Your popup, exit popup, slide-in or form editor › Leads"
---

Every lead from a popup, exit popup, slide-in or inline form can go straight to Zapier or Make. From there you can add it to Google Sheets, your CRM, your email tool or a Slack channel. This is on Pro and above.

## Where to find it

Open the editor of your popup, exit popup, slide-in or inline form. The **Leads** box is on the step with the display settings (for an inline form, on the **Settings** tab). It has three fields:

- **Email me new leads**: we send you an email for each lead.
- **Webhook URL**: we send each lead to this URL as JSON.
- **Signing secret** (optional): only needed for your own server. Zapier and Make don't need it.

## Zapier

1. In Zapier, click **Create** › **Zaps**.
2. For the trigger, choose **Webhooks by Zapier**, then the event **Catch Hook**. Click **Continue**.
3. Copy the webhook URL Zapier shows you. It starts with `https://hooks.zapier.com/`.
4. In PulseCRO, paste it into **Webhook URL** in the **Leads** box and click **Send test lead**.
5. Back in Zapier, click **Test trigger**. You should see a lead with the email `test@example.com`.
6. Add the action you want, for example **Google Sheets** › **Create Spreadsheet Row**, and map the fields.
7. Publish the Zap, then save your popup or form in PulseCRO.

## Make

1. In Make, create a new scenario and add the **Webhooks** module **Custom webhook**.
2. Click **Add**, give it a name and click **Save**. Copy the URL. It starts with `https://hook.` and ends with `.make.com/...`.
3. Make now waits for data. In PulseCRO, paste the URL into **Webhook URL** and click **Send test lead**.
4. Make shows **Successfully determined**. Add the next module, for example **Google Sheets** › **Add a Row**, and map the fields.
5. Turn the scenario on, then save your popup or form in PulseCRO.

## What we send

Each lead is one POST request with a JSON body like this:

```json
{
  "submissionId": 1234,
  "formId": "pcro-form-1",
  "experienceId": 42,
  "pageUrl": "https://yoursite.com/pricing",
  "fields": { "email": "jane@yoursite.com", "name": "Jane" },
  "submittedAt": "2026-12-10T09:30:00.000Z"
}
```

The keys inside `fields` are the fields of your popup or form. A test lead has the same shape, with `"test": true` and the email `test@example.com`, so you can filter it out later.

Every request has the header `X-PulseCRO-Event: form.submission`. If you set a signing secret, it also has `X-PulseCRO-Signature`. See [Webhooks and Slack](/help/experiment-webhooks/) for how to check it.

## If the test fails

- **"The URL must start with https://"**: copy the full URL again from Zapier or Make.
- **"The URL answered 404" or "410"**: the webhook was deleted or the scenario is off. Make a new one.
- **"Could not reach the URL"**: check the URL for typos, then try again.
- **"Sending leads to a webhook needs the Pro plan or higher"**: upgrade on the **Billing** page.

Real leads are retried up to 3 times if the URL is down. The test lead is sent only once, so you see the result right away.
