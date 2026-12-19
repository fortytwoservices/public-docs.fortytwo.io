---
description: An app's own settings. What it is, who can reach it, its repository and the commands for your own coding tool, the advanced settings, and removing it.
icon: settings
---

# App settings

Open an app and choose the **Settings** tab. The tab is shown to administrators and to people with **Runs it** on the app. A person with only **Can help build it** sees the app's **Build** tab.

| Section | What you set or see |
|-|-|
| **About the app** | Name, description and address, and for administrators the department and the **AI Act** answers given when the app was created. |
| **Who can reach it** | **Same as the platform**, **Only listed networks** or **Anyone on the internet**. Administrators only. |
| **For developers** | The app's repository, and the commands to work on it in your own tool. See [For developers](#for-developers). |
| **Advanced** | Code, app size, database, developer IP addresses, infrastructure and logs, and for administrators the API permissions, owner, rate limit and API assignments. |
| **Remove the app** | Take the app out of service. |

Secrets the app needs, such as an API key for another system, are on the app's own **Secrets** tab, see [Secrets](#secrets).

Under **Advanced**, each row has **Change** or **Open**:

| Item | What you set or see |
|-|-|
| **Code** | The app's repository. |
| **App size**, **Database** | How much computing power the app gets, and whether it has a database (**On** or **Off**). |
| **Developer IP addresses** | The addresses or ranges allowed to reach the app's database from outside, with a label each, and the database logins the app reports. Each person or group with **Runs it** or **Can help build it** on the app gets a Microsoft Entra login on the database within about 5 minutes, in a Web app and in a .NET web portal app alike. Until the app first reports, the list shows *No login report yet.* |
| **Rate limit** | How many requests the app may send through the AI gateway in a window, from 1 to 100000 requests per 1 to 3600 seconds. Administrators only. The token limits for every app are under [AI and security](../control-panel/ai.md#token-limits). |
| **Logs** | The app's own logs, for troubleshooting. |
| **Owner** | The app's owner, named in cost and vulnerability reports. Administrators only. |
| **API permissions** | The API this app exposes to other apps. Administrators only. See [An app's API](app-api.md). |
| **API assignments** | The permissions this app has on Microsoft Graph and other Entra APIs, and their consent state. Administrators only. See [API assignments](../control-panel/api-assignments.md). |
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

The app's AI cost over the last 30 days is on its **Overview** tab, with the cost by model over the last 24 hours. Administrators see the cost of every app under **Administration** > **Cost**, see [Cost](../governance/cost.md).

## Remove an app

**Revoke app**, under **Remove the app**, revokes the app. Its identity stops reaching the platform at once, and everything it owns in Azure is permanently deleted after the number of days set under **Deprovisioning** (see [Reporting and retention](../control-panel/settings.md#reporting-and-retention)). Until then it can be restored.

## Secrets

The **Secrets** tab, titled **App secrets**, lists the app's secrets by name: An app secret is a value such as an API key, written to the app's own Key Vault. The app reads it by name at runtime; the portal never shows the value again. Under **Add a secret**, enter a name and a value, or choose a file, and save. Each secret can be deleted. To use a secret in the app, see [Connect an app to an API](connect-an-api.md#option-1-a-key-in-key-vault).

The tab is shown to administrators and to people with **Runs it** on the app. Before the app's Key Vault is created, the tab shows *This app has no reachable secret store yet.* The Key Vault is created when the app is deployed, and secrets can be entered after that.
