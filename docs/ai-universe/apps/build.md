---
description: Two ways to change an app, both working on the same code. In your browser with Studio, or in the coding tool you already use. From Claude Code or Codex on your machine, you can also create a .NET app and publish it without opening the portal.
icon: hammer
---

# Build

Open an app and choose the **Build** tab. It has two cards, both working on the same code.

![The Build tab of an app](/screenshots/ai-universe/app-build-tab.webp)

:::::cards{cols=2}
::::card{title="In your browser" icon="globe"}
*Studio changes this app from a prompt. Nothing to install.* **Open in Studio** opens the app in Studio, for an app you have a Studio draft of.
::::
::::card{title="In your own coding tool" icon="terminal"}
*Clone the code and change it in Claude Code, Codex, VS Code or Cursor.*
::::
:::::

## In your browser with Studio

**Open in Studio**, on the **Build** tab or at the top of the app's page, opens the app in [AI Universe Studio](studio.md). It is shown only for an app you have a Studio draft of: Studio changes only apps it built. For another app, the card says *You have no Studio draft of this app. Change it in your own coding tool.* When Studio is not installed, the card says *Studio is not set up on this platform. A platform administrator sets it up.* Studio does not open an app that is retired or whose status is unknown.

A new app built in Studio starts with your organisation's [Branding](../control-panel/branding.md).

### The preview

The preview beside the chat shows the app as it runs. When the app is not running, the preview shows a page in the app's branding instead:

| Page | When |
|-|-|
| *Starting your app* | The app is starting. |
| *The app did not build* | The build failed. **Show details** lists the errors. |
| *The app stopped with an error* | The app stopped during start-up. |

**Fix it** puts a prompt with the errors in the chat box. Studio sends nothing until you choose **Send**, so you can edit the prompt first. Firefox does not show the **Fix it** button.

If Studio could not set up your app, select **Try again** in the chat to run the setup again. Your draft and your changes are kept.

## In your own coding tool

What the card shows depends on the app's template. An app created in Studio or by a coding agent is a .NET web portal app. An app created with the form, or earlier from the Node.js template, shows a setup script instead.

### A .NET web portal app

The card has three numbered steps:

| Step | What it shows |
|-|-|
| **Add the AI Universe skill** | *Once, in each coding agent you use.* **Copy skill** and **Download SKILL.md**. **Install commands** shows how to install the skill in each coding agent, see [Install the AI Universe skill](#install-the-ai-universe-skill). |
| **Clone this app** | *Paste this prompt into your coding agent.* The prompt is *Use the ai-universe skill to clone the app &lt;app id&gt; and open it.* |
| **Open the cloned folder** | *Start your coding tool there. The .NET SDK version is in global.json.* **Copy starter prompt** copies a brief on this app for your coding assistant. |

In the cloned folder, the app's `AGENTS.md` and its `aiu-mcp` server supply the rules, see [Connect a .NET web portal app](coding-assistant.md#connect-a-net-web-portal-app).

While external coding agents are off, the card shows only *External coding agents are turned off on this deployment. An admin turns them on in the admin portal, under Coding agents.* When the app has no repository yet, the card says so.

### A Web app or Empty app

A Web app or Empty app is an app created from the earlier Node.js template.

The setup script clones with your own GitHub account. While none is linked, the card says *This route clones with your own GitHub account.* with **Connect it under My profile**, see [Your own GitHub account](../get-started/connect-github.md#your-own-github-account).

::::steps
### Run the setup script

Choose your operating system, then **Download setup script** or copy the one-line command. The script:

- checks for the tools it needs and offers to install any that are missing
- signs you in to GitHub through your browser, so git can clone and push
- asks for a folder and clones the app's repository into it
- signs you in to Azure, then offers to set up Claude Code to use the platform's models for this app (see [Connect your coding assistant](coding-assistant.md#use-the-platforms-models-in-claude-code))

It is safe to run twice.

### Open it in your tool

Choose your coding tool and copy the command that opens the app in it.

### Brief your coding assistant

**Copy starter prompt** briefs your AI coding assistant on this app and on what the platform already handles, such as sign-in and the AI gateway. Your organisation's [build rules](wisdom.md) are loaded as well.
::::

**What the script does** explains each step of the script. **Open the repository** opens the app's repository on GitHub.

## From Claude Code or Codex, without the portal

A coding agent on your machine, such as Claude Code or Codex, can create an app from the **.NET web portal** template, clone it, build it and publish it. It calls the platform's hosted apps API at `https://<api host>/hosted-apps/v1` as you, with your own sign-in, so it can do only what you can do in the portal. Every route, status and error is listed in [Hosted apps for coding agents](coding-agents.md).

What you need:

- the platform role to create apps: an administrator, or a builder while **Builders can create apps** is on (see [Administration](../control-panel/settings.md#environment-and-code))
- the [.NET SDK](https://dotnet.microsoft.com/download) of the version the app's `global.json` names, and git. No other .NET SDK or runtime is needed: the app runs its tests on the runtime of that SDK
- external coding agents turned on by an administrator, under **Administration** > **Coding agents**. They are off on a new installation and after the upgrade to this release; while they are off, Entra issues no token to a coding agent on your machine and the sign-in values are not returned. See [External coding agents](coding-agents.md#external-coding-agents)
- a network the platform's gateway accepts. From any other network every call is rejected with 403. Ask your platform administrator which networks are allowed.

::::steps
### Install the AI Universe skill

The **AI Universe skill** gives your coding agent this platform's sign-in values and the requests of the steps below, so you can ask it in plain words, for example *create an AI Universe app for expense claims*. Install it once.

Get it from the **Build** tab of a .NET web portal app, from **Prefer your own coding tool? Copy the AI Universe skill** on [Home](../control-panel/home.md#what-home-shows), or, as an administrator, under **Administration** > [Coding agents](../control-panel/studio.md#the-ai-universe-skill). Choose **Copy skill** or **Download SKILL.md**, then install it:

| Coding agent | Install |
|-|-|
| **Claude Code** | Move `SKILL.md` to `~/.claude/skills/ai-universe/SKILL.md`. |
| **Codex** | Move `SKILL.md` to `~/.agents/skills/ai-universe/SKILL.md`. |
| **Cursor and others** | Paste the copied skill as a rule (in Cursor: **Settings**, **Rules**) or at the start of your first prompt. |

For Claude Code, after **Download SKILL.md**, on macOS and Linux:

```bash
mkdir -p ~/.claude/skills/ai-universe && mv ~/Downloads/SKILL.md ~/.claude/skills/ai-universe/SKILL.md
```

On Windows:

```powershell
New-Item -ItemType Directory -Force "$HOME\.claude\skills\ai-universe" | Out-Null; Move-Item -Force "$HOME\Downloads\SKILL.md" "$HOME\.claude\skills\ai-universe\SKILL.md"
```

For Codex, use `.agents` in place of `.claude`. The page shows the lines for each coding agent.

Without the skill, give your agent the three sign-in values on the same page, **Tenant id**, **Client id** and **Scope**, and the steps below. The agent can also read the values from `GET /hosted-apps/v1/sign-in`, which requires no sign-in. The client id belongs to an app registration every deployment has for developer machines. It contains no secret, and you are not asked to consent.

### Sign in

The agent signs you in with the device code flow, using the three values. It prints a code and an address: open the address in a browser, enter the code and sign in with your work account. The agent then calls the API with your token.

### Create the app

The agent lists the templates (`GET /hosted-apps/v1/templates`) and proposes a name. Once you confirm the name, it creates the app from `dotnet-web-portal` (`POST /hosted-apps/v1`). The name sets the app's address and repository name, which cannot be changed later. The request contains the same answers as the portal's **Create an app** form: the name, what the app should do, and the four register questions. The platform records your organisation from your sign-in. See [Create a hosted app](coding-agents.md#create-a-hosted-app) for the request body. The platform checks it the same way as the form, and returns the app's id and the id of its setup run. The skill answers the four register questions with **Not assessed yet**; an administrator answers them later on the app's [Settings](app-settings.md) tab, or the app's owner has the coding agent send them with `PUT /hosted-apps/v1/{hostedAppId}/compliance-statement` (see [the hosted apps API](coding-agents.md)).

### Follow the setup

The agent follows the setup on `GET /hosted-apps/v1/<app id>/provisioning` and shows each step as it finishes. If the setup fails, it can start it again with `POST /hosted-apps/v1/<app id>/provisioning/retry`.

### Clone the repository

The agent requests repository access with `POST /hosted-apps/v1/<app id>/repository-access` and clones the app with the address and token it returns. The token is valid for one repository and expires after one hour; the agent requests a new one when it needs it.

| Access | Lets the agent | Who can request it |
|-|-|-|
| `read` | clone | the owner, admins and developers of the app |
| `write` | push | the owner, admins and developers of the app |
| `publish` | push, open pull requests and run workflows | the owner and admins of the app |

No token changes the files under `.github/workflows`.

### Connect the agent to the platform

In the cloned folder, run `dotnet tool restore`, then start a new agent session in that folder so it loads the app's MCP server. The skill runs `dotnet tool restore` for you, and tells you to open the new session. See [Connect a .NET web portal app](coding-assistant.md#connect-a-net-web-portal-app).

### Build and test

Build and test with the .NET SDK:

```bash
dotnet build -warnaserror
dotnet test
```

Warnings are errors, and a method with a cyclomatic complexity of 10 or more fails the build.

### Open a pull request

Push a branch and open a pull request. The app's checks run on it.

### Publish

Publish a release in the app's repository, as below. The agent can do this with `publish` access.
::::

## Publishing changes

A new app runs the platform's starter version. To ship your own code, **publish a release** in the app's repository on GitHub. GitHub Actions builds it and deploys it to your Azure subscription.

## Calling a model from your app's code

Your app's server code can call the AI models the app may use, through the platform's AI gateway and with the app's own identity, so the code contains no key. See [Call a model from an app](call-a-model.md).
