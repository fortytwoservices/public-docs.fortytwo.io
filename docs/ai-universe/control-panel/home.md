---
description: The control panel opens on Home, where you describe a new app. My apps lists your apps and drafts, and each app has one page with its own tabs.
icon: house
---

# Home

The control panel is organised around the apps you build. After sign-in it opens on **Home**. If you are not allowed to create apps, it opens on **My apps** instead.

![Home, with the prompt box and the quick-start suggestions](/screenshots/ai-universe/portal-home-build-prompt.webp)

## The top bar

| Item | What it does |
|-|-|
| The logo | Goes to Home. |
| **Home** | Where you start a new app. Shown to people who can create apps. |
| **My apps** | Every app and draft you have access to. |
| **Templates** | Starting points for a new app. |
| **New app** | Opens the prompt box alone, to start a new app. Shown to people who can create apps. |
| Search | Opens **Quick find**: *Search settings and apps*. Administrators find every Administration page there. |
| Notifications | What needs your attention, under **To do** and **Updates**. |
| **Novi** | The platform assistant. Shown to administrators. See [Novi](settings.md#novi). |
| Your avatar | Opens the account menu, see [First sign-in](../get-started/first-sign-in.md#the-account-menu). |

## What Home shows

The page asks *What do you want to build?* When your platform has [Studio](../apps/studio.md), you describe the app in your own words and choose **Build the app**. The description opens as a new draft in Studio, which builds the app while you watch. The prompt box is shown to people who can create apps.

The prompt box has two buttons on its left:

| Button | What it does |
|-|-|
| **Attach files or screenshots** | Adds files to the description, for example a screenshot of a design to copy or a spreadsheet the app replaces. |
| **Create the app yourself** | Opens the [Create an app](../apps/create-an-app.md) form instead of Studio. Shown to people who can create apps. |

Under the box, quick-start suggestions such as **Router swap requests**, **Shift swaps** and **Checklist for new staff** fill the box with a full brief: who uses the app, what each person does, what it stores, who may see what, and which screens it has. Edit the text before you choose **Build the app**.

Under the prompt, people who can create apps see **Prefer your own coding tool? Copy the AI Universe skill** while external coding agents are on. It opens the AI Universe skill in a dialog, to install in Claude Code, Codex, Cursor or another coding agent, with the same **Copy skill**, **Download SKILL.md** and **Install commands** as the first step of an app's **Build** tab. See [Install the AI Universe skill](../apps/build.md#install-the-ai-universe-skill).

When Studio is not installed, Home says *This deployment has no platform Studio: an app is created from a form, then built from its Build tab.* Choose **Create an app** to open the form, and build the app from its [Build](../apps/build.md) tab afterwards. When GitHub is connected for your organisation, an administrator also sees the card **Build apps with AI Universe Studio**. **Set up Studio** opens the [Coding agents](studio.md) page, where Studio is installed.

### Below the prompt

![Or start from a type, with the four kinds of app](/screenshots/ai-universe/portal-home-start-from-a-type.webp)

| Section | What you see |
|-|-|
| **Or start from a type** | Four kinds of app: **Dashboard**, **Form and approval**, **Internal tool** and **AI assistant**. Each opens its template page, where **Use this template** sends a full brief for that kind of app to a new Studio draft. **All templates** opens the full list. |
| **Recently changed** | Your apps and drafts changed most recently. **See all** opens **My apps**. |

While GitHub is not connected, Home shows *Publishing an app requires the GitHub App.* Administrators get a **Connect GitHub** link to the [setup wizard](../get-started/first-sign-in.md#the-setup-wizard). Everyone else is told that an administrator connects it, and that drafts are saved until then.

## My apps

**My apps** lists your apps and your Studio drafts as cards, with your drafts first. Narrow the list with **All**, **Mine**, **Shared with me** and **Pinned**, filter by status and department, or search by name.

![My apps, with apps and drafts](/screenshots/ai-universe/portal-my-apps.webp)

- A draft card is marked **Draft**. Choose it to continue in Studio.
- An app card shows when it was last changed or deployed, and how many people have access. Choose it to open the app's page.
- An app shows up here as soon as a colleague shares it with you, or with a group you are in.

### Delete a draft

Your own drafts have a **...** menu with **Delete draft**.

![The menu of a draft, with Delete draft](/screenshots/ai-universe/portal-my-apps-draft-menu.webp)

**Delete draft** asks *Delete the draft &lt;name&gt;?*: *The draft and its Studio session are deleted. The app was never deployed, so nothing else is changed.* Choose **Delete draft** to delete it, or **Cancel** to keep it. A draft that has already been set up as an app cannot be deleted from here.

## Templates

**Templates** in the top bar lists every starting point: *Pick a starting point. Each change after that is a sentence to the builder.* Under **Types** are the four kinds of app. Every draft is built from the .NET web portal template, so that template has no card of its own, and the earlier Node.js template is not listed.

![Templates](/screenshots/ai-universe/templates.webp)

A template's page shows **What is it?**, **What you get**, a preview of the start page, and facts such as **Runs in**, **Sign-in**, **Starts as** and **Maturity**. **Use this template** starts a new draft in Studio with the template's description as the first message. The draft is listed under **My apps** until it is published.

## One page per app

Choose an app to open its page. **Open app** opens the app itself. When Studio is installed and you have a Studio draft of the app, **Open in Studio** opens the app in Studio in a new tab. The **...** menu of an app card in **My apps** has **Open in Studio** too. Studio changes only apps it built: an app created from the form or a coding agent has no draft, and is changed in your own coding tool. The tabs are:

| Tab | What it is for |
|-|-|
| **Overview** | Its status, questions to the AI and cost over the last 30 days, and recent changes. |
| **AI assistant** | The app's agent: its instructions, what it may do, and a place to try it. See [Agents](../apps/agents.md). |
| **Build rules** | The rules for AI coding assistants, for this app and inherited from your organisation. See [Build rules](../apps/wisdom.md). |
| **Access** | Who has access, and **Give someone access**. See [Access to an app](../apps/people.md). |
| **Settings** | About the app, who can reach it, details for developers, and removing it. See [App settings](../apps/app-settings.md). |
| **Build** | How to change the app, in the browser or in your own coding tool. When Studio is installed, it links to the app in Studio. See [Build](../apps/build.md). |
| **Secrets** | The app's secrets, such as an API key for another system. See [Secrets](../apps/app-settings.md#secrets). |

You see the tabs when you can manage the app. Otherwise the page says *You cannot manage this app. Ask its owner for access.*

## Administration and reports

Administrators open **Administration** from the account menu. Its side menu has these groups:

| Group | Pages |
|-|-|
| **You** | **My profile** |
| **Workspace** | **Overview**, **People and roles**, **AI and security**, **Build rules**, **Agents** |
| **Reports** | **Cost**, **AI Act and compliance**, **Vulnerabilities** |
| **Configuration** | **Environment and code**, **Network and access**, **App connections**, **Branding** |
| **Updates and coding agents** | **Version and health**, **Upgrade**, **Coding agents**. While an add-on is installed, the group is called **Updates and add-ons** and has **Add-ons** too. |
| **Operations** | **Setup**, **Activity log**, **Support** |

**Find a setting** at the top of the side menu opens the same search as the top bar. **Reports** in the account menu opens **Cost** directly. See [Administration](settings.md), [Security and data](../governance/security-and-data.md) and [Cost](../governance/cost.md).

:::tip[Dark mode]
Everything works in dark mode too. Switch with **Appearance** in the account menu.
:::
