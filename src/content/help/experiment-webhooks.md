---
title: "Webhooks and Slack: get told when a test starts, stops or wins"
description: "Send experiment events to Slack or your own server when a test starts, stops or finds a winner, and check the signature to trust each message."
section: "Experiences"
order: 50
updatedDate: 2026-12-07
where: "Containers › your container › Settings › Analytics Integrations › Experiment webhook"
---

PulseCRO can call a URL when an experiment on a website **starts**, **stops** or **gets a winner**. Use it to post to a Slack channel or to update your own tools.

## Set it up

1. Open the website (container) and click **Settings** at the top right of the experiences list.
2. Under **Experiment webhook**, paste the URL.
   - **Slack:** create an *incoming webhook* in Slack for the channel you want and paste its `https://hooks.slack.com/...` URL. PulseCRO sends a short message, for example: *PulseCRO: experiment "Homepage headline" started.*
   - **Your own server:** any other HTTPS URL gets a JSON POST (below).
3. Optional: enter a **Signing secret** so your server can check the call really came from PulseCRO.
4. Save.

![The Experiment webhook URL and signing secret in container settings](/help/images/experiment-webhooks-1.webp)

## What your server receives

`POST` with `Content-Type: application/json` and the header `X-PulseCRO-Event` set to the event name.

```json
{
  "event": "experiment.winner",
  "at": "2026-12-03T09:30:00.000Z",
  "container": "your-site-id",
  "experience": { "id": 123, "name": "Homepage headline", "type": 1 },
  "winner": { "variantId": 456, "name": "Variant B" }
}
```

Events: `experiment.started`, `experiment.stopped`, `experiment.winner` (only this one has `winner`).

## Check the signature

With a signing secret set, each call has the header `X-PulseCRO-Signature: sha256=<hex>`: an HMAC-SHA256 of the raw request body using your secret. Compute the same on your side and compare. Example in Node.js:

```js
const crypto = require('crypto');
const expected = 'sha256=' + crypto.createHmac('sha256', SECRET).update(rawBody).digest('hex');
const ok = crypto.timingSafeEqual(Buffer.from(expected), Buffer.from(req.headers['x-pulsecro-signature'] || ''));
```

## Delivery

- Calls time out after 10 seconds. Network errors and 5xx responses are retried twice (after about 2 and 8 seconds).
- Redirects are not followed, and private or internal addresses are refused.
- A broken webhook never stops an experiment from starting or stopping.

Form and popup leads have their own webhook in the form editor. See [add an inline lead form](/help/add-an-inline-lead-form/).
