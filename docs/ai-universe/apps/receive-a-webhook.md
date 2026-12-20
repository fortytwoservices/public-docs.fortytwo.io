---
description: Let an external service, such as a signing or payment service, call an app when an event happens, through one signed path that needs no sign-in.
icon: webhook
sidebarTitle: Receive a webhook
---

# Receive a webhook

Every page and API of an app requires sign-in. An external service cannot sign in, so to report an event (a contract signed, a payment received) it calls the app's webhook path instead:

```http
POST https://<app host>/_app/webhooks/<name>
```

This is the only path of an app that needs no sign-in. The app accepts a call there only when the service has signed it with a secret that the app and the service share. A call with a missing or wrong signature is rejected before any of the app's code runs.

:::note
Webhooks are available in .NET web portal apps on a version of the `FortytwoAIUniverse.App.Runtime` package that serves them. An app created before webhooks were added requires two changes: update that package and redeploy the app, and choose **Repair infrastructure** on its app page. The repair opens the path; it does not update the package.
:::

::::steps
### Store the signing secret

1. In the external service, create the webhook and copy its signing secret.
2. Open the app, choose the **Secrets** tab, and save the secret under a name, for example `docuseal-webhook`.

### Register the webhook in the app

In a module's `AddWebhooks` method, register a name, a verifier and the code that handles the event. The name is the last part of the URL.

```csharp
public override void AddWebhooks(AppBuilder app) =>
    app.AddWebhook(
        "docuseal",
        new HmacSha256WebhookVerifier("docuseal-webhook", "X-Docuseal-Signature")
        {
            TimestampTolerance = TimeSpan.FromMinutes(5),
        },
        (request, cancellationToken) => ContractEvents.HandleAsync(request, cancellationToken));
```

`HmacSha256WebhookVerifier` checks an HMAC-SHA256 signature over the request body with the secret it reads from **Secrets**. Set `SignaturePrefix` when the signature header starts with a fixed text, such as `sha256=` for GitHub, and `TimestampTolerance` when the service signs a timestamp with the body, as DocuSeal does. A service that signs in another way needs its own verifier, which implements `IWebhookVerifier`.

### Point the service at the app

Enter `https://<app host>/_app/webhooks/docuseal` as the webhook URL in the external service, and send a test event.
::::

## What the app returns

| Call | Response |
|-|-|
| A name the app has not registered | `404` |
| No signature, a wrong signature, or a timestamp outside the tolerance | `401` |
| The secret is not saved, or Key Vault cannot be read | `503` |
| A body larger than the app's request limit | `413` |
| More than 300 calls a minute from one address, counted on each replica of the app | `429` |
| 16 webhook calls already in progress on the same replica | `429` |

The app logs each rejected call with the webhook name and the reason, never the body or the signature. A service that retries a call that returned an error, such as DocuSeal, delivers the event once the secret is saved.

## What to check

- **Network access.** If the app or the platform allows only some IP ranges under [Network and access](../control-panel/settings.md#network-and-access), add the external service's outgoing IP addresses, or its calls are blocked before they reach the app.
- **The same event twice, late or out of order.** A sender can deliver an event twice, late or out of order, and the platform detects none of these. Write the handler so that running it again, or after a newer event, leaves the same stored state. No timestamp comparison is required when the handler treats the call as a signal that a resource changed, reads the resource's current state from the sender's API, and writes that state. Run the read and the write for one resource one at a time across every replica of the app, with a database row lock held for the read and the write or a shared queue partitioned by resource, so two signals for the same resource cannot interleave. A lock inside the app process covers one replica only. When the sender has no API to read from, use the event's own version or sequence number if the signed body contains one; a timestamp alone does not order two changes made in the same instant. A delivery id header, such as `X-GitHub-Delivery`, is useful in logs and does not order events.
- **A sender that does not retry.** After a `429` or `503`, a sender that does not retry delivers the event only when it is sent again. GitHub does not retry: redeliver a failed delivery from the webhook's **Recent Deliveries** in GitHub, or through GitHub's API.
- **Answer quickly.** Return a response within a few seconds and do slow work afterwards, because the service stops waiting for the call.
- **Rotate the secret** by creating a new one in the external service and saving it under the same name in **Secrets**. The app reads the new value within 5 minutes.
