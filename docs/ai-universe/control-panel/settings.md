---
description: The platform's own settings. This deployment, the platform features, the technical pages IT needs, and your account.
icon: sliders-horizontal
---

# Settings

The **Settings** tab holds the settings for the platform as a whole. Settings for one app are on that app's own [Settings](../apps/app-settings.md) tab.

![Settings, Provisioning](/screenshots/ai-universe/settings-provisioning.webp)

## This deployment

| Section | What you set |
|-|-|
| **Provisioning** | The **GitHub App** connection, the rate limit and database sizes for new apps, whether app creation is open, and who can use new apps by default. |
| **Access** | Who and where the control panel and apps can be reached from. |
| **Alerts & tags** | Where alerts go, and the Azure tags put on every resource the platform creates. |
| **Reporting & compliance** | How long records are kept, such as the fingerprints of AI responses. See [Compliance](../governance/compliance.md). |
| **Region & time** | The time zone and formats the control panel uses. |
| **Novi** | Whether Novi, the assistant for platform admins, is on. Novi reads this deployment's apps, health, spend, version, recent changes and settings, and changes nothing. It is on until you switch it off, and it spends nothing on AI while it is off. |

## Platform

| Section | What it is |
|-|-|
| **API assignments** | Every app with the permissions it is assigned on Microsoft Graph and other Entra APIs, and their consent state. Platform admins only. See [API assignments](api-assignments.md). |
| **Agents** | Every agent across every app, and what each one is allowed to do. |
| **Add-ons** | Optional parts of the platform you can install without waiting for a release, such as Studio. |
| **Branding** | Your colours and logo, shown in the **Designsystem**. |
| **Spend** | AI spend by app, by model and by department. |
| **Feature flags** | Experimental and beta features that ship switched off, for you to turn on. |
| **Release notes** | What changed in each version, in plain language. |

## Technical

Marked **IT**, for whoever runs the platform:

- **Support**: health checks and approved repairs. See [Support](../operations/support.md).
- **Platform version**: the running version and upgrades. See [Upgrades](../operations/upgrades.md).
- **Activity log**: every configuration change, when it was made and by whom.

![The Activity log](/screenshots/ai-universe/settings-activity-log.webp)

## Your account

**Your profile**, including the GitHub account linked to you.
