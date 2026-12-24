---
description: Follow this guide to install AI Universe in your own Azure subscription.
icon: download
---

# Install AI Universe

Check [Before you install](before-you-install.md) before you start.

## Installation Steps

::::::steps
### Buy it on Microsoft Marketplace

Open [Fortytwo AI Universe on Microsoft Marketplace](https://marketplace.microsoft.com/en-us/product/fortytwoio.fortytwo_ai_universe) and buy it in the same tenant as the subscription you will install into. The subscription is active as soon as the purchase is done.

### Open the install page

Choose **Configure account now**. It opens the install page at [marketplace.fortytwo.io](https://marketplace.fortytwo.io/). You can open that address again at any time.

### Answer four questions

| Question | Rule | Example |
|-|-|-|
| Platform name | 3 to 17 lowercase letters, digits and hyphens, starting with a letter | `acme` |
| Region | Sweden Central, Norway East, West Europe, Germany West Central, East US, East US 2, West US 2, Southeast Asia or Australia East | Sweden Central |
| Workspace domain | A domain you control. Your apps get their addresses under it. | `ai.example.com` |
| Alert and certificate email | Gets Azure Monitor alerts and is the Let's Encrypt contact | `platform-admins@example.com` |

The resource group is named after the platform, for example `rg-acme`.

:::warning[Choose the domain carefully]
Changing the domain later means every app has to be set up again. See [Before you install](before-you-install.md).
:::

### Paste the command

Sign in as the person described in [Before you install](before-you-install.md), then paste the command the page gives you. It downloads the installer from Fortytwo's release registry, checks its SHA-256 and starts it.

:::::tabs
::::tab[Azure Cloud Shell]
Recommended, nothing to install. Choose **Open Azure Cloud Shell** on the install page, pick **Bash** and paste the command.
::::
::::tab[macOS or Linux]
Install the Azure CLI, run `az login`, then paste the command in a terminal.
::::
::::tab[Windows]
Install the Azure CLI, run `az login`, then paste the command in PowerShell.
::::
:::::

### Answer the installer's questions

The installer asks which subscription to install into. When it asks, add one NS record for your workspace domain at your DNS provider. The installer creates the Azure DNS zone and a Let's Encrypt certificate for it.

### Leave it running

The install takes 20 to 45 minutes. If it stops, or Cloud Shell disconnects, see [Resume the install](troubleshoot-install.md#resume-the-install).
::::::

## What gets created

The installer creates everything inside the subscription you give it: networking, the control panel, the kernel, the AI gateway, a PostgreSQL database, a Key Vault, a container registry and Microsoft Foundry for the models. Foundry starts with one model, `gpt-6-luna` on Global Standard, deployed with 5000K tokens per minute, or with the most the subscription's Global Standard quota for that model in the region and the model's maximum allow when that is less. When the installer cannot read that quota, it prints a warning and keeps the capacity of a model it already deployed, or deploys a new model with 5000K tokens per minute. Azure rejects the deployment when the subscription has less quota than that left. The control panel and the apps are reachable from the internet only through the Application Gateway and its web application firewall. The AI gateway (Azure API Management) also has a public address of its own, described below.

## What the installer sends to Fortytwo

The installer sends Fortytwo one event when the install starts and ends, and one for each step, to Application Insights. Each event contains the step, its duration, its outcome and error category, the installer version and your tenant's id. It contains no names, messages or configuration values. When the installer sends these events, it prints that at the start of the run.

To send none, add `--no-telemetry` to the install command, or set the environment variable `FORTYTWO_NO_TELEMETRY=1` before you run it:

```bash
--no-telemetry
```

## Put the API gateway behind the firewall

By default, apps and tools outside your network call the AI gateway (Azure API Management) on its own public address. To route those calls through the Application Gateway and its web application firewall too, add an API address to the install command:

```bash
--api-host api.ai.example.com
```

- An address directly under your workspace domain, such as `api.ai.example.com`, uses the workspace certificate and DNS name, so there is nothing more to set up.
- For any other address, the platform creates a self-signed certificate and creates it again at every upgrade, so a certificate you put on the Application Gateway yourself is replaced. Use an address directly under your workspace domain for callers that check the certificate. Add a DNS record that points any other address at the Application Gateway's public IP address.
- The public API Management address keeps working, so nothing that already calls it has to change.
- The platform's own services always call API Management over a private endpoint in the platform network, with or without an API address.

## When it finishes

Open the control panel address and sign in. See [First sign-in](first-sign-in.md).

:::tip
If the install stops or fails, see [Troubleshoot an install](troubleshoot-install.md).
:::
