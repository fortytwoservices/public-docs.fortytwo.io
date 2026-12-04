---
description: What you need in Azure, Entra ID, DNS, GitHub and Microsoft Marketplace before AI Universe can be installed in your tenant.
icon: clipboard-check
---

# Before you install

## Checklist

::::steps
### A dedicated Azure subscription

The platform creates a resource group for every app, so give it a subscription of its own. This is strongly recommended, not required. The subscription must be in the tenant you bought AI Universe in. Pick the Azure region you want your data in, for example Sweden Central or Norway East.

### The right person signed in

Whoever runs the installer needs, for the duration of the install:

- **Owner** on that subscription, or **Contributor** plus **User Access Administrator**
- **Global Administrator** or **Privileged Role Administrator** in Entra ID

The installer grants Microsoft Graph admin consent once, which is why it needs the Entra role. It stops before changing anything if the subscription role is missing. Without the Entra role, install in [handoff mode](troubleshoot-before-deployment.md#you-are-not-an-entra-administrator): an Entra administrator finishes the grants afterwards by running a script the installer writes. [Permissions the platform holds](../governance/security-and-data.md#permissions-the-platform-holds) lists what is granted.

### A domain for your apps

Every app gets its own address under a domain you choose, such as `hr-assistant.ai.yourcompany.com`. Decide on the domain (here `ai.yourcompany.com`) before installing. During the install you add one NS record for it at your DNS provider.

:::warning[Choose the domain carefully]
Changing the app domain later means every app has to be set up again. Pick one you intend to keep.
:::

### An email address for alerts

A shared mailbox or distribution list for the platform's alerts, for example `platform-admins@yourcompany.com`. Without one, the deployment raises no alerts at all.

### A GitHub.com organisation

Every app's code lives in its own repository. After the install you connect the platform to a GitHub **organisation** (not a personal account). See [Connect GitHub](connect-github.md).

:::note
The organisation must be on github.com.
:::

### Enroll in Microsoft Marketplace Subscription

Buy [Fortytwo AI Universe on Microsoft Marketplace](https://marketplace.microsoft.com/en-us/product/fortytwoio.fortytwo_ai_universe) in the same tenant as the subscription you will install into. The subscription is active as soon as the purchase is done.
::::

## Ready to go?

Continue to [Install AI Universe](install.md).
