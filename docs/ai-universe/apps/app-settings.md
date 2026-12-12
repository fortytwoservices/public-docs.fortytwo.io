---
description: An app's own settings. What it is, who can reach it, its repository and the commands for your own coding tool, the advanced settings, and removing it.
icon: settings
---

# App settings

Open an app and choose the **Settings** tab.

| Section | What you set or see |
|-|-|
| **About the app** | Name, description and address, and for administrators the department and the **AI Act** answers given when the app was created. |
| **Who can reach it** | **Same as the platform**, **Only listed networks** or **Anyone on the internet**. Administrators only. |
| **For developers** | The app's repository, and the commands to work on it in your own tool. See [For developers](#for-developers). |
| **Advanced** | Code, API permissions, secrets, app size, database, developer IP addresses, infrastructure, logs, owner, rate limit and API assignments. |
| **Remove the app** | Take the app out of service. |

Under **Advanced**:

| Item | What you set or see |
|-|-|
| **Secrets** | Secrets the app needs, such as an API key for another system. They are stored in Azure Key Vault, never in the code. See [Connect an app to an API](connect-an-api.md#option-1-a-key-in-key-vault). |
| **App size**, **Database** | How much computing power the app gets, and its database. |
| **Rate limit** | How many AI requests the app may make, to protect your budget. |
| **Logs** | The app's own logs, for troubleshooting. |
| **Owner** | The app's owner, named in cost and vulnerability reports. |
| **API permissions** | The API this app exposes to other apps. See [An app's API](app-api.md). |
| **API assignments** | The permissions this app has on Microsoft Graph and other Entra APIs, and their consent state. Platform admins only. See [API assignments](../control-panel/api-assignments.md). |
| **Infrastructure** | The Azure resources behind the app. For IT. |

## For developers

*The app is plain code in your own repository. Work in the browser or in the tool you already use.*

| Row | What it has |
|-|-|
| **Code** | The address of the app's repository, **Open in GitHub**, which opens it in a new tab, and **Open in VS Code**, which asks VS Code on your computer to clone it. |
| **Work in your own tool** | The commands that clone the repository and start Claude Code in it, with **Copy**, and **Download setup** for the setup script. The same repository works in Claude Code, Codex, VS Code and Cursor. |

The commands look like this:

```bash
git clone https://github.com/acme/invoice-questions
cd invoice-questions
claude
```

To use Codex, VS Code or Cursor, run the first two lines and open the folder in that tool instead of running `claude`. **Download setup** saves the setup script for your operating system, the same script as on the [Build](build.md#in-your-own-coding-tool) tab. It installs what is missing, signs you in and clones the repository. To let Claude Code call the platform's Claude models for this app, see [Connect your coding assistant](coding-assistant.md#use-the-platforms-models-in-claude-code).

## App size

| Size | For | Roughly, per month |
|-|-|-|
| **Lite** | Small web apps, demos and internal tools. Sleeps when nobody uses it, and wakes on the next visit in a few seconds. | $0 to $20 |
| **Standard** | Apps people use every day. Always on, so every visit is instant. | $12 to $39 |
| **Production** | Apps that must stay up through real traffic. At least two copies running, more under load. | $47 to $160 |

Prices are approximate list prices for the app's container alone. A database is priced separately. Changing size is applied through a repair and does not touch the app's code.

## Cost

The app's AI cost over the last 30 days is on its **Overview** tab. Administrators see the cost of every app under **Reports** > **Cost**.

## Remove an app

**Revoke app**, under **Remove the app**, revokes the app. Its identity stops reaching the platform at once, and everything it owns in Azure is permanently deleted after 90 days. Until then it can be restored.
