---
description: Administration holds the platform's own settings. People and AI, reports, branding and its styling package, add-ons such as Studio2, Novi, and the technical pages IT needs.
icon: sliders-horizontal
sidebarTitle: Administration
---

# Administration

Administrators open **Administration** from the account menu. It holds the settings for the platform as a whole. Settings for one app are on that app's own [Settings](../apps/app-settings.md) tab.

| Group | Page | What it is for |
|-|-|-|
| **You** | **My profile** | Your own details, and the GitHub account linked to you. |
| **Workspace** | **Overview** | The platform at a glance. |
| | **People and roles** | Who can sign in to the control panel, and who can create apps. See [People](people.md). |
| | **AI and security** | Models, safety rules and pausing all AI. See [AI and models](ai.md). |
| | **Build rules** | Rules for AI coding assistants in every app. See [Wisdom](../apps/wisdom.md). |
| | **Agents** | Every agent in this deployment, grouped by the app it belongs to. See [Agents](#agents). |
| **Reports** | **Cost**, **AI Act and compliance**, **Vulnerabilities** | See [Governance](../governance/security-and-data.md). |
| **Platform IT** | **Environment and code**, **Network and access**, **App connections** | The deployment, who and where the control panel and apps can be reached from, and the connections apps use. |
| | **Branding** | Your colours, fonts and logo. See [Branding](#branding). |
| | **Activity log** | Every configuration change, when it was made and by whom. |
| | **Version and health**, **Upgrade** | The running version, health checks and upgrades. See [Upgrades](../operations/upgrades.md). |
| | **Add-ons** | Optional parts of the platform, such as Studio2. See [Add-ons](#add-ons). |
| | **Setup** | The [setup wizard](../get-started/first-sign-in.md#the-setup-wizard). |
| | **Support** | Health checks and approved repairs. See [Support](../operations/support.md). |

## Branding

**Branding** sets the name, logo, browser icon, colours, corners and fonts of the control panel, and the look every new app starts from. See also [Branding an app](../apps/branding.md).

The colours you save are the main colour, the highlight, a second and third colour and the grey. From them, the portal sets every colour of the design system, in light and in dark mode: text, cards, borders, inputs, focus rings, charts and the AI marks. Each text colour is checked against its background to reach WCAG AA or better. The status colours for success, warning and error stay as they are.

**Live preview** shows the top bar, buttons and a card in your colours. While the page is open, the whole portal shows the new colours; leaving it restores the saved ones. Nothing is saved until you choose **Save**. **Reset to Fortytwo default** goes back to the Fortytwo brand.

### The styling package

![The Styling package card on the Branding page](/screenshots/ai-universe/admin-branding-styling-package.jpg)

The styling package is the whole page as one JSON file: the name, copyright, logo, browser icon, colours, corners, fonts and app navigation. Use it to keep a copy of your brand, to move it to another deployment, or to edit it outside the portal.

::::steps
### Download it

**Download styling package** saves `brand-package.json`.

### Edit it

Change the values in the file. Colours are `#RRGGBB` values. The logo and the browser icon are embedded in the file.

### Upload it

**Upload styling package** reads the file and fills in the page with its values. Check them in the live preview, then choose **Save**. Nothing is saved until you do.
::::

The upload refuses a file larger than 1 MB, a file that is not JSON, a file that is not a styling package, and a file with a value that is not valid, and says which value it is.

## Add-ons

An add-on is an optional part of the platform that you install from **Add-ons**, without waiting for a release. Each card shows the add-on's maturity, such as **Beta**, and whether it is installed.

![The Add-ons page with AI Universe Studio2 installed](/screenshots/ai-universe/admin-add-ons-studio2.jpg)

### Install Studio

**AI Universe Studio** is the in-browser app builder, see [Build in Studio](../apps/studio.md). It is installed once, for the whole platform. An older add-on with the same purpose is shown as **AI Universe Studio (previous)**. This section is about **AI Universe Studio**.

::::steps
### Install it

On **AI Universe Studio**, choose **Install**. The page shows each step of the install as it runs. If you leave the page, the install keeps running; reload the page to see where it got to.

### Open it

When the card says **Installed**, Home shows the prompt box that builds apps in Studio, and **Open AI Universe Studio** opens it.
::::

When a newer version is available, the card shows it, with **Upgrade to** that version. **Remove** asks you to confirm, then deletes the add-on's resource group and everything in it. Reinstalling starts from nothing.

### Studio preview capacity

When AI Universe Studio is installed, its card under **Add-ons** has a **Preview capacity** section with two sliders. When you select **Save**, Studio uses the new values within about two minutes, with no reinstall and without stopping previews that are open.

| Setting | What it sets |
|-|-|
| **People building at the same time** | How many live previews can run at once, from 5 to 40. Each person building an app has one. When every place is in use, Studio shows the next person a message to try again in a few minutes. |
| **Previews ready in advance** | How many previews are started before anyone needs one, from 1 to 10, and never more than the first setting. With a ready preview, the next person's preview starts faster. Each one runs all the time, also when nobody is building, and is billed for 2 vCPU and 4 GiB of memory. |

A preview nobody uses for the idle time shown on the card is stopped, and its place is free again. Reinstalling or upgrading Studio sets both settings back to 10 people and 2 ready previews. Every change is listed in the **Activity log**.

## Novi

**Novi** is the platform assistant for administrators. It opens from **Novi** in the top bar as a side panel, and answers questions about this deployment: its apps, health, spend, version, recent changes and settings. Novi only reads. It changes nothing.

![Novi's settings](/screenshots/ai-universe/admin-novi-settings.jpg)

Novi is off until an administrator switches it on, so it spends nothing on AI while it is off. To switch it on, go to **Environment and code**, open **Novi**, and turn on **Novi is on for Universe admins**. The page shows which model Novi uses.

## Agents

**Agents** lists every agent in the deployment: the platform's own, under **This platform's project**, and each app's, grouped by the app.

:::note[The built-in platform agent is retired]
Novi replaces the built-in Foundry agent `platform-agent`. After an upgrade, the platform deletes that agent from the Foundry project when its instructions are the ones the platform created it with. An agent whose instructions were edited is kept, and is listed under **This platform's project**. To delete it, choose it and then **Delete**. Deleting removes the agent and its managed identity from Foundry, and cannot be undone.
:::
