---
description: Administration contains the platform's own settings. People, AI and security, reports, the environment, network access, app connections, branding, the activity log, version and upgrades, add-ons such as AI Universe Studio, setup, support and Novi.
icon: sliders-horizontal
sidebarTitle: Administration
---

# Administration

Administrators open **Administration** from the account menu. It contains the settings for the platform as a whole. Settings for one app are on that app's own [Settings](../apps/app-settings.md) tab.

The side menu has six groups. **Find a setting** at the top of it opens the search for settings and apps.

| Group | Page | What it is for |
|-|-|-|
| **You** | **My profile** | Your own details, appearance and linked GitHub account. See [My profile](#my-profile). |
| **Workspace** | **Overview** | Open tasks and the state of the workspace. See [Overview](#overview). |
| | **People and roles** | Who can sign in, build apps and run the platform. See [People and roles](people.md). |
| | **AI and security** | The pause switch, where inference runs, models, safety rules, token limits and records. See [AI and security](ai.md). |
| | **Build rules** | Rules for AI coding assistants in every app. See [Build rules](../apps/wisdom.md). |
| | **Agents** | Every agent in this deployment, grouped by where it runs. See [Agents](#agents). |
| **Reports** | **Cost**, **AI Act and compliance**, **Vulnerabilities** | See [Cost](../governance/cost.md), [Compliance](../governance/compliance.md) and [Vulnerabilities](../governance/vulnerabilities.md). |
| **Configuration** | **Environment and code** | The Azure environment, the rules for publishing, GitHub, and the settings pages behind it. See [Environment and code](#environment-and-code). |
| | **Network and access** | Which networks can reach the control panel and each app. See [Network and access](#network-and-access). |
| | **App connections** | Which app may call which other app's API. See [App connections](#app-connections). |
| | **Branding** | Your name, logo, colours and fonts. See [Branding](#branding). |
| **Updates and coding agents** (**Updates and add-ons** while an add-on is installed) | **Version and health** | The running version, health checks and release notes. See [Version and health](#version-and-health). |
| | **Upgrade** | Installs a newer platform version. See [Upgrades](../operations/upgrades.md). |
| | **Add-ons** | Optional parts of the platform. Shown only while an add-on is installed. See [Add-ons](#add-ons). |
| | **Coding agents** | Installs, upgrades, repairs and removes AI Universe Studio, and turns coding agents on developer machines on or off. See [Coding agents](studio.md). |
| **Operations** | **Setup** | The setup steps. See [Setup](#setup). |
| | **Activity log** | Every configuration change, when it was made and by whom. See [Activity log](#activity-log). |
| | **Support** | Health checks, approved repairs and logs for Fortytwo. See [Support](../operations/support.md). |

Administration is for administrators. Other people who open one of its pages see *This page is for administrators*, except on **My profile**.

## My profile

**My profile** is open to everyone who can sign in, also without a role. It shows your **Name**, **Email** and **Role**, read from your Microsoft account, the **Language**, and **Appearance**: **Light**, **Dark** or **Same as device**. Under **GitHub**, you link your own GitHub account, which gives you access to the repositories of the apps you build. See [Connect GitHub](../get-started/connect-github.md).

## Overview

**Overview** is the first page of Administration: *Open tasks and the state of the workspace.*

![Administration, Overview](/screenshots/ai-universe/admin-overview.webp)

| Part | What it shows |
|-|-|
| The greeting | The number of open tasks, and the first of them. |
| The figures | **Apps**, **People who build** (people with the Builder or Administrator role), **AI questions** and **Cost**, with the days they cover. |
| **To do** | Each open task with a link to where it is done, such as apps that stopped during setup, apps missing AI Act register fields, an available update and setup steps not done. **Start the retries** runs setup again on the apps that stopped. |
| **Get started** | Whether GitHub is connected, how many required setup steps are done, and **Continue setup** or **Go through setup step by step**. |

When part of the page could not be read, a notice names what is missing. Treat a missing figure as unknown, not as zero.

## Agents

**Agents** lists every agent in the deployment under **All agents**, grouped by where they run: the platform's own under **This platform's project**, and each app's under the app. Each agent shows its model and its number of tools.

:::note[The built-in platform agent is retired]
Novi replaces the built-in Foundry agent `platform-agent`. After an upgrade, the platform deletes that agent from the Foundry project when its instructions are the ones the platform created it with. An agent whose instructions were edited is kept, and is listed under **This platform's project**. To delete it, choose it and then **Delete**. Deleting removes the agent and its managed identity from Foundry, and cannot be undone.
:::

## Environment and code

**Environment and code** lists *where the apps run. Fortytwo set it up and updates it, so a change here is rare.*

![Environment and code](/screenshots/ai-universe/admin-environment.webp)

| Section | Row | What it shows or sets |
|-|-|-|
| **Environment** | **Azure tenant** | Your organization's Microsoft tenant. |
| | **Subscription** | Where the costs are billed. |
| | **Region and time** | The Azure region and the time zone. **Change** opens [Region and time](#region-and-time). |
| | **Sign-in** | Whether the sign-in app registration in Microsoft Entra ID is set up. **Change** opens [People and roles](people.md). |
| | **Alerts and tags** | The alert address and the number of resource tags. **Change** opens [Alerts and tags](#alerts-and-tags). |
| **Rules for publishing** | **Builders can create apps** | When off, only administrators create apps. |
| | **Apps can be shared outside your organization** | When on, guests from other organizations can be given access to apps. |
| **Code and rollout** | **GitHub** | The GitHub App that creates a repository for each app. **Change** opens [Publishing and limits](#publishing-and-limits). |
| | **Updates from Fortytwo** | **Up to date**, or the number of newer versions. **Review** opens [Upgrade](../operations/upgrades.md). |
| | **Add-ons** | The installed add-ons. Shown only while an add-on is installed. **Change** opens [Add-ons](#add-ons). |

**Advanced: request limits, default group, reporting and Novi** contains:

| Row | What it opens |
|-|-|
| **Requests per app** | The request limit a new app starts with. **Change** opens [Publishing and limits](#publishing-and-limits). |
| **Group added to every new app** | The directory group given access to every new app, or **None**. **Change** opens [Publishing and limits](#publishing-and-limits). |
| **Reporting and retention** | Prices, departments, and how long removed apps and AI responses are kept. **Open** opens [Reporting and retention](#reporting-and-retention). |
| **Novi** | The assistant in the control panel. **Open** opens [Novi](#novi). |

### Publishing and limits

**Publishing and limits** contains:

| Card | What it sets |
|-|-|
| **GitHub App** | The GitHub App that publishes apps, with **Reconnect** and **Disconnect**. See [Connect GitHub](../get-started/connect-github.md). |
| **Rate limit for new apps** | The requests allowed and the seconds in the window that a new app starts with. Each app's own limit is on its [Settings](../apps/app-settings.md) tab. |
| **App creation** | **Creators may create their own apps. Administrators always can.** The same switch as **Builders can create apps**. |
| **App database sizes** | The PostgreSQL sizes an app's administrators may choose for its database, and the largest storage an app database may grow to. When Azure has no capacity for the default size, setup uses the next larger allowed Burstable size. See [When Azure does not create the app's database](../apps/create-an-app.md#when-azure-does-not-create-the-apps-database). |
| **Who can use new apps** | A directory group given access to every app created from now on. |

### Alerts and tags

**Alerts and resource tags** sets who gets this deployment's alerts, and the tags on its Azure resources:

- **Alert email**: the address that receives the platform's alerts.
- **Resource tags, one name=value per line**: the tags written to the platform's Azure resources.

### Reporting and retention

**Reporting and retention** contains five cards:

| Card | What it sets or lists |
|-|-|
| **Reporting prices** | The Azure list price per 1,000 input and output tokens of each deployed model, in USD, read from Azure's Retail Prices API. The [Cost](../governance/cost.md) report and the token limit cost line use them. The list is read-only; a model Azure lists no price for shows **No Azure list price**, and a model whose deployments have different list prices shows **Azure lists different prices**. |
| **Departments** | The cost centers an app can belong to, for grouping spend. |
| **Deprovisioning** | How many days a removed app can be restored before it is deleted for good. |
| **Compliance records** | How many months a fingerprint of every AI response is kept. |
| **Inactive apps** | After how many days without AI activity an app is listed as inactive in the reports. |

### Region and time

**Region & time** sets how dates and times are written across the control panel, for everyone: the **Date and time format** and the **Time zone**.

## Network and access

**Network and access** lists *which networks can reach the portal and each app.*

![Network and access](/screenshots/ai-universe/admin-network.webp)

**Whole platform** sets **Who can reach the platform**:

- **Anyone on the internet**
- **Only listed networks**, with the **Allowed networks** list. The list covers the portal and every app that uses the platform setting.

Restricting the platform requires at least one network range, and you type **restrict access** to confirm. When the address you connect from is not in the list, the page warns that applying it can block the portal for you. Restoring access then requires a run of the installer from a machine that reaches Azure.

Under it, each app has **Open to**: **Same as the platform**, **Anyone** or **Only listed networks**.

**Save** stores the rules. The firewall changes only when you choose **Apply**: the page shows how many changes are waiting, and **Apply** starts a deploy that replaces the rules at the firewall. When the new rules leave an app with no allowed network, the confirmation lists those apps first.

:::note[Agents run from Microsoft addresses]
Agent runs in Foundry connect from Microsoft addresses, not from the listed networks. The tools of an app limited to listed networks therefore return no response to its AI assistant.
:::

## App connections

**App connections**: *A connection lets one app call another app's API with the permissions it was assigned, in one direction.*

**Who can use whom** draws each connection as an arrow from the calling app to the app it calls. The table lists each connection with **From → to**, **Permissions** and **Admin consent**: **Granted**, **Not granted** or **Not read**.

**New connection**, and **Manage** on a connection, open **API permissions**. See [API assignments](api-assignments.md) and [An app's API](../apps/app-api.md).

## Branding

**Branding** sets the name, logo, browser icon, colours, corners and fonts of the control panel, and the look every new app starts from. A saved change is written to the activity log. See also [Branding](branding.md) and [Branding an app](../apps/branding.md).

| Card | What it sets |
|-|-|
| **Start from a website** | Fills in the page from a website or a description of the brand. See [Start from a website](#start-from-a-website). |
| **This portal** | **Name** (shown in the top bar), **Short name** (the title of the browser tab), **Copyright** (shown in the footer), the logo and the browser icon. |
| **Colours of apps** | The five colours, **Corner radius**, **Body font** and **Heading font**, for this portal and every app that reads the platform design. **Use the Fortytwo palette** fills in the default colours. |
| **Navigation and spacing of new apps** | The navigation and spacing a new app starts with. |
| **Styling package** | Download and upload the whole page as one file. See [The styling package](#the-styling-package). |

The colours you save are the main colour, the highlight, a second and third colour and the grey. From them, the portal sets every colour of the design system, in light and in dark mode: text, cards, borders, inputs, focus rings, charts and the AI marks. Each text colour is checked against its background to reach WCAG AA or better. The status colours for success, warning and error stay as they are.

**Live preview** shows the top bar, buttons and a card in your colours. While the page is open, the whole portal shows the new colours; leaving it restores the saved ones. Nothing is saved until you choose **Save**. **Reset to Fortytwo default** goes back to the Fortytwo brand.

### Start from a website

::::steps
### Enter the brand

Enter a **Website**, such as `example.com`, a **Brand description** with colours, mood or fonts, or both.

### Fill in the page

Choose **Fill in from the brand**. The AI reads the website and the description, and fills in the name, short name, colours, fonts, logo, browser icon and copyright. The page lists what it filled in. A value it could not read is left unchanged, and the page says why, for example when the site serves no logo of 512 kB or less.

### Check and save

Check the values in the live preview, then choose **Save**. Nothing is saved until you do.
::::

When the site cannot be read, for example because it blocks automated reads, the page says so: describe the brand in words instead. When the AI returns no usable theme, try again, or describe the brand in words.

### The styling package

![The Styling package card on the Branding page](/screenshots/ai-universe/admin-branding-styling-package.webp)

The styling package is the whole page as one JSON file: the name, copyright, logo, browser icon, colours, corners, fonts and app navigation. Use it to keep a copy of your brand, to move it to another deployment, or to edit it outside the portal.

::::steps
### Download it

**Download styling package** saves `brand-package.json`.

### Edit it

Change the values in the file. Colours are `#RRGGBB` values. The logo and the browser icon are embedded in the file.

### Upload it

**Upload styling package** reads the file and fills in the page with its values. Check them in the live preview, then choose **Save**. Nothing is saved until you do.
::::

The upload rejects a file larger than 1 MB, a file that is not JSON, a file that is not a styling package, and a file with a value that is not valid, and names the value that is not valid.

## Activity log

**Activity log** lists *every configuration change, when it happened and who made it. Newest first.*

![The activity log](/screenshots/ai-universe/settings-activity-log.webp)

Narrow the list with **Outcome** (**Everything**, **Allowed** or **Stopped**), **App**, and the search box. **Verify the log is intact** checks the seal on every entry: each entry is sealed against the one before, so a changed or removed entry is detected. The result is *The log is intact* with the number of entries, or the entry where the log is broken.

**Advanced: Foundry agent activity** lists the agents' runs, model calls and tool calls from Foundry tracing.

## Version and health

**Version and health** is *for the people who run the platform. Nothing here is needed to build or use an app.*

| Figure | What it shows |
|-|-|
| **Platform version** | The running version, and since when. |
| **Newer versions** | How many are available, and the latest. |
| **Health** | How many health checks pass, or how many fail. |
| **AI agents** | The number of agents in the deployment. |

**Open the Upgrade page** opens [Upgrade](../operations/upgrades.md), and **Open Support** opens [Support](../operations/support.md). **What is new** lists the latest release notes, with **New since the last version** on notes newer than the version this control panel ran before. **All release notes** opens the full history in plain language.

## Add-ons

An add-on is an optional part of the platform. The **Add-ons** page is in the menu only while an add-on is installed; without one, the menu group is called **Updates and coding agents**. Each card shows the add-on's maturity, such as **Beta**, and whether it is installed. When Azure rejects an add-on's deployment, the failed step shows Azure's message and, after `Azure reported:`, one line for each inner error Azure returned.

The card **AI Universe Studio** on this page is the previous Studio, which was set up per app; the **Build** tab no longer offers it. The card is shown only while the previous Studio is installed, and it cannot be installed again from the control panel after it is removed. The new AI Universe Studio, which serves the whole platform, has its own page: see [Coding agents](studio.md).

## Setup

**Setup** contains the same three steps as the [setup wizard](../get-started/first-sign-in.md#the-setup-wizard): **Connect**, **Make it yours** and **Start building**. Each optional step shows its current setting in one sentence, such as where questions are processed and how many models apps can use, with **Review** to change it.

## Novi

**Novi** is the platform assistant for administrators. It opens from **Novi** in the top bar as a side panel, and replies to questions about this deployment: its apps, health, spend, version, recent changes and settings. Novi only reads. It changes nothing.

![Novi's settings](/screenshots/ai-universe/admin-novi-settings.webp)

Novi is on by default. To switch it off, open **Environment and code**, then **Advanced: request limits, default group, reporting and Novi**, choose **Open** next to **Novi**, and turn off **Novi is on for Universe admins**. While it is off, it spends nothing on AI. The page shows which model Novi uses.
