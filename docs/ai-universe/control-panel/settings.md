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

### Studio2 preview capacity

When AI Universe Studio2 is installed, its card under **Add-ons** has a **Preview capacity** section with two sliders. When you select **Save**, Studio2 uses the new values within about two minutes, with no reinstall and without stopping previews that are open.

| Setting | What it sets |
|-|-|
| **People building at the same time** | How many live previews can run at once, from 5 to 40. Each person building an app has one. When every place is in use, Studio2 shows the next person a message to try again in a few minutes. |
| **Previews ready in advance** | How many previews are started before anyone needs one, from 1 to 10, and never more than the first setting. With a ready preview, the next person's preview starts faster. Each one runs all the time, also when nobody is building, and is billed for 2 vCPU and 4 GiB of memory. |

A preview nobody uses for the idle time shown on the card is stopped, and its place is free again. Reinstalling or upgrading Studio2 sets both settings back to 10 people and 2 ready previews. Every change is listed in the **Activity log**.

## Technical

Marked **IT**, for whoever runs the platform:

- **Support**: health checks and approved repairs. See [Support](../operations/support.md).
- **Platform version**: the running version and upgrades. See [Upgrades](../operations/upgrades.md).
- **Activity log**: every configuration change, when it was made and by whom.

![The Activity log](/screenshots/ai-universe/settings-activity-log.webp)

## Your account

**Your profile**, including the GitHub account linked to you.
