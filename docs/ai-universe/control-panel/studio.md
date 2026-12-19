---
description: Install, upgrade, repair and remove AI Universe Studio, and turn coding agents on developer machines, such as Claude Code and Codex, on or off.
icon: wand-sparkles
sidebarTitle: Coding agents
---

# Coding agents

**Administration** > **Coding agents** in the control panel, in the **Updates and add-ons** group, is for administrators. It has two sections, both marked **Beta**:

- **Studio**: *Studio builds apps with a coding agent in the browser, signed in through its own app registration.* AI Universe Studio is an optional part of the platform that you install from this page, without waiting for a release or running a deployment.
- **External coding agents**: *Lets developers use Claude Code, Codex, Cursor and other coding agents on their own machines with the apps they have a role on. Studio is not affected.* See [External coding agents](#external-coding-agents).

## Where to find Studio

The card **AI Universe Studio** shows the state of Studio, the version that runs, its **Address** and **Resource group**, and the steps of the last install, upgrade or repair. The state is one of **Not installed**, **Installing**, **Installed**, **Upgrading**, **Removing** or **Failed**. After a failed operation, the card shows *The install failed.*, *The upgrade failed.* or *The removal failed.* with the error. An install takes about 30 minutes, an upgrade about 10 minutes, and you can leave the page while it runs. The page offers no action until the operation ends. When Studio is installed but its address is not yet reachable, the card shows **Routing its address**, which takes about 10 minutes, or **Not reachable**. For **Not reachable**, repair Studio.

:::note
The **AI Universe Studio** card under **Administration** > **Add-ons** is the previous Studio, set up per app. This page is about the new AI Universe Studio, which serves the whole platform.
:::

## Install Studio

Choose a version in **Version**, and choose **Install**. The install starts at once and runs in the background; the page shows each step as it runs:

| Step | What it does |
|-|-|
| Check that no hosted app uses a host label Studio serves | Studio is served at `studio.<your app domain>`. The install stops here when a hosted app already uses the address `studio` or one that starts with `studio-preview`. |
| Check that the subscription's Container Apps quotas allow Studio's environment and session pools | Studio runs in a Container Apps environment of its own, with two session pools. The install stops here, before anything is created, when your subscription's Container Apps quotas in Studio's region have too few free places for them. See [Container Apps quotas](#container-apps-quotas). |
| Import the Studio images into your registry | Copies the Studio images and template of that version into your deployment's container registry. A version already there is not copied again. |
| Create the Studio resource group | Creates `rg-<portal>-studio`, with your deployment's Azure tags and the tag `fortytwo-studio`. |
| Create Studio's managed identity and give it image pull access | Creates `id-<portal>-studio`, allowed to pull the Studio images from your registry and nothing else. |
| Register Studio's app and pre-authorize it on the platform API | Creates the app registration `studio-<portal>` in your Entra tenant, lets Studio's managed identity sign in as it without a stored secret, and pre-authorizes it on the platform API. |
| Give Studio's managed identity the galaxy.call role on the platform API | Lets Studio call models through the platform's AI gateway, always for one signed-in person. See [Security and data](../governance/security-and-data.md). |
| Deploy Studio | Deploys Studio into its resource group. |
| Add Studio's address to its app registration | Adds Studio's address as a sign-in redirect address. |
| Route the Application Gateway to Studio | Routes Studio's address on your Application Gateway. |

Each step shows **Running**, **Done**, **Skipped** or **Failed**. A failed step shows the reason Azure or Entra returned, and the install stops there. When Azure rejects the Studio deployment, the step shows Azure's message and, after `Azure reported:`, one line for each inner error Azure returned, with its error codes and message, up to five lines. The same holds for a repair and an upgrade.

On a first install, Entra can take a few minutes to make Studio's new managed identity known everywhere. The step **Give Studio's managed identity the galaxy.call role on the platform API** then tries again for up to about 3 minutes. When Entra still returns the identity as not found, the step fails with `the galaxy.call app role was not assigned to Studio's managed identity <principal id>, because Entra returned the identity as not found for 185 seconds (<reason>). Try again to continue.` Choose **Try again**.

### Container Apps quotas

Studio creates one Container Apps environment, `cae-studio`, and two session pools, `studio2sandbox` and `studio2sandboxdotnet`, in Studio's region, which is your deployment's region. Before anything is created, the install reads two Azure quotas for Container Apps in that region: **Managed Environment Count**, which needs 1 free place, and **Session Pools**, which needs 2.

- When both quotas have enough free places, the step is **Done**.
- When a quota is short, the install reads Studio's resource group. The environment `cae-studio` and the session pools `studio2sandbox` and `studio2sandboxdotnet` that are already there, for example after an install that failed at a later step, do not count, since the install updates them instead of creating them. An environment or session pool with any other name does not reduce what Studio needs.
- When a quota is still short after that, the step is **Failed** and nothing is created. The text names each short quota, its usage and its limit, for example: `the subscription's Container Apps quotas in westeurope have too few free places for Studio: "Managed Environment Count" uses 2 of 2, and Studio requires 1 more. Nothing was installed. Raise these quotas for Container Apps in westeurope in the Azure portal under Quotas, or delete what the subscription no longer uses, then install again.`
- When the quotas or Studio's resource group cannot be read, the step is **Skipped** with a warning, `the Container Apps quotas in <region> were not checked (<reason>), so the install continues`. A quota that cannot be read never stops the install.

To raise a quota, open **Quotas** in the Azure portal, select **Container Apps**, filter on your subscription and Studio's region, and request a higher limit for **Managed Environment Count** or **Session Pools**. Or delete the environments and session pools the subscription no longer uses. Then choose **Install** again.

Upgrade and repair use the environment and session pools Studio already has, so they do not run this check.

### The version list

**Version** lists the released versions of Studio, newest first, with *(installed)* after the version that runs. **Another tag (a dev build)** opens a **Tag** field, for a version Fortytwo gives you that is not in the list.

The list can show one of these notices instead:

| Notice | What to do |
|-|-|
| *This deployment is not entitled to Studio.* | No version can be installed. Contact Fortytwo. |
| *The Studio versions could not be listed* followed by the reason | The list could not be read. This does not mean that no version exists: type the version to install or upgrade. |
| *No released Studio versions are in this deployment's registry. Type a dev tag to install one.* | Only a dev build can be installed, by its tag. |

## When a step fails

What the earlier steps created remains. Fix the cause the step shows, then choose **Try again**: every step runs again and reuses what is already there.

When the platform restarts during an install, the page shows the step and the install as stopped. Install again to finish it.

Only one install, upgrade or removal of Studio runs at a time. While one runs, a second is rejected with: `another install, upgrade or removal of Studio is running. Nothing was changed.`

## Upgrade Studio

When a newer released version exists, the page shows *Version &lt;version&gt; is available.*, and that version is selected in **Version**.

Choose the version you want, and choose **Upgrade**. The upgrade imports the images of that version, checks that Studio's managed identity can still sign in as its app registration, deploys Studio again with the app registration and managed identity it already has, and writes its address to the app registration and the Application Gateway. It creates no new identity, app registration or access.

When a step fails, Studio keeps the version it ran before. Upgrade again, to the same or another version.

An upgrade starts only when Studio is installed or the last upgrade failed. After an install, repair or removal that did not finish, it is rejected with *Repair it instead. Nothing was changed.* Repair Studio, then upgrade.

## Repair Studio

Choose **Repair** when something Studio uses was changed or deleted outside the control panel, for example its federated credential or its access to your registry. The repair runs every install step again at the installed version, except the Container Apps quota check, and writes back only what differs.

## Remove Studio

Choose **Remove**. **Remove Studio?** lists what is removed and deleted; choose **Remove** to confirm. The removal runs these steps in order and stops at the first that fails:

| Step | What it does |
|-|-|
| Remove the Application Gateway route to Studio | Removes Studio's address from your Application Gateway. |
| Remove Studio's pre-authorization and delete its app registration | Removes Studio's pre-authorization on the platform API, deletes the app registration `studio-<portal>`, and deletes it permanently from Entra's deleted items. |
| Remove Studio's image pull access on your registry | Deletes the access the install gave Studio's managed identity on your registry. |
| Delete Studio's sandbox pull token on your registry | Deletes the registry token Studio's previews pull images with. |
| Remove Studio's galaxy.call role on the platform API | Removes the role the install gave Studio's managed identity. |
| Delete the Studio resource group | Deletes `rg-<portal>-studio`, with Studio's managed identity and everything deployed in it. |

The page lists Studio until every step succeeded. When a step fails, Studio stays listed with the reason; remove it again to finish. The Studio images remain in your registry, so a later install reuses them.

## Open Studio

Once Studio is installed, **Open Studio** next to its address opens it in a new tab.

## Preview capacity

Each person who builds an app in Studio has one preview, which runs in Studio's preview pool. The **Preview capacity** section of the Studio card sets two numbers:

| Setting | Range | What it sets |
|-|-|-|
| **People building at the same time** | 5 to 40 | The most previews that run at once. When every place is in use, Studio asks the next person to try again in a few minutes. |
| **Ready previews** | 1 to 10, and at most the first number | Previews started ahead of use, so a person's preview opens without waiting for a new session. Each one runs all the time, also when nobody builds. |

Choose **Save** to write them: the page shows *Saved. Azure applies the new values within about two minutes.* There is no reinstall, and open previews keep running. A preview nobody uses for the idle time the section shows is stopped, and its place is free again. Each preview runs 2 vCPU and 4 GiB of memory, and the Container Apps environment Studio runs in has a default quota of 100 vCPU, so 40 previews use 80 vCPU.

A save is rejected while Studio is not installed, or while an install, upgrade or removal of it runs. A save sent while Azure still applies an earlier one is rejected by Azure (`SessionPoolOperationInProgress`); save again once it finishes. Every save is written to the [activity log](settings.md#activity-log), with the numbers before and after. When the section shows *Studio has no preview pool*, repair Studio to create it.

An upgrade or repair deploys Studio's template again, which sets both numbers back to the template's values. Set them again after an upgrade or repair.

## The Studio link on Overview

Once Studio has an address, **Administration** > **Overview** shows the card **AI Universe Studio** with **Open Studio**. 

## External coding agents

Every coding agent on a developer's machine, such as Claude Code, Claude Desktop, Codex or Cursor, signs in through the one app registration your deployment has for developer machines. One switch, **External coding agents**, turns them all on or off. Studio is not affected by it.

The switch is off on a new installation and after the upgrade to this release. Where developers use a coding agent on their own machine, turn it on.

| State | What the section shows |
|-|-|
| Off | *Off: Entra issues no token to coding agents on developer machines, and the platform returns no sign-in values to them.* A coding agent that asks for the sign-in values receives *External coding agents are turned off on this deployment. An admin turns them on in the admin portal, under Coding agents.* |
| On | *A coding agent on a developer's machine signs in with these values.*, with **Tenant id**, **Client id** and **Scope**, each with a copy button. See [Build from Claude Code or Codex](../apps/build.md#from-claude-code-or-codex-without-the-portal). |

The switch disables or enables the app registration for developer machines in Microsoft Entra. While it is off, Entra issues no token to coding agents on developer machines; a token issued before works until it expires, within about one hour. Studio and the control panel are not affected. Every change is written to the [activity log](settings.md#activity-log). Turning the switch off does not delete the app registration. With the switch on, a person still reaches only the apps they have a role on.

When Entra does not match the setting, the section shows a warning with **Apply again**. Choose it, or run the upgrade, to write the setting to Entra again.

| Warning | When |
|-|-|
| *External coding agents are off, but the service principal of the shared coding agent app registration is enabled in Entra, so Entra still issues tokens to coding agents on developer machines. Select Apply again, or run the upgrade, to disable it.* | The switch is off and the app registration is enabled in Entra. |
| *External coding agents are on, but the service principal of the shared coding agent app registration is disabled in Entra, so Entra issues no token to coding agents on developer machines. Select Apply again, or run the upgrade, to enable it.* | The switch is on and the app registration is disabled in Entra. |
| *The setting was saved, but Entra was not updated. Select Apply again, or run the upgrade.* | A save reached the platform but not Entra. |
| *The setting was saved, but Entra returned no confirmation, so whether Entra issues tokens to coding agents on developer machines is unknown. Select Apply again, or run the upgrade.* | Entra did not confirm the change. |
| *Whether Entra issues tokens to coding agents on developer machines could not be read: the service principal of the shared coding agent app registration could not be read; retry.* | Entra could not be read. Reload the page. |

A save while another save runs returns *Another save of the coding agent settings is running. Try again.*

While the switch is on, the section shows one of these texts in place of the values when the sign-in cannot be shown:

| Text | What to do |
|-|-|
| *No sign-in for external coding agents is registered. The next upgrade from the portal registers it, or lists the admin action it requires.* | Upgrade the platform, or run the admin action the **Upgrade** page lists. See [Sign in from a developer machine](../apps/coding-agents.md#sign-in-from-a-developer-machine). |
| *This deployment has no sign-in for external coding agents: the kernel has no tenant id, platform API client id or Entra configuration for it.* | Contact Fortytwo. |
| *The sign-in for external coding agents could not be read from Entra; retry.* | Reload the page. |

On a platform version without the setting, the section shows *This kernel version does not serve the external coding agents setting, so this page cannot read or change it. Upgrade the platform to manage it here.* There, coding agents on developer machines keep working until the upgrade.

### The AI Universe skill

While the switch is on, the section shows the AI Universe skill under the sign-in values, with *Add it once, in each coding agent you use.*

- **Copy skill** copies the skill, and **Download SKILL.md** saves it as a file.
- **Install commands**, closed until you open it, selects **Claude Code**, **Codex** or **Cursor and others**, and shows how to install the skill in it, with the commands for **macOS and Linux** and for **Windows PowerShell**.

The skill dialog on Home and the first step of an app's **Build** tab show the same buttons and **Install commands**.

The skill contains this deployment's API address, tenant id, client id and scope, and the steps a coding agent follows to sign a person in, list their apps and the templates, create an app once the person confirms its name, follow its setup and clone its repository. It contains no token or secret. While the switch is off, or the sign-in cannot be read, the section shows the same text as above in place of the skill. See [From Claude Code or Codex, without the portal](../apps/build.md#from-claude-code-or-codex-without-the-portal).

## App addresses Studio uses

Once your deployment runs a version with Studio, a new hosted app cannot use the address `studio`, or an address that starts with `studio-preview`. Creating such an app shows: `"studio" is reserved for the web address of AI Universe Studio and cannot be used as a hosted app address.`

## Permissions

Installing, upgrading, repairing and removing Studio need no Azure role or Entra permission beyond what the platform's identity already has to create and delete apps. The quota check reads the subscription's Container Apps usages and Studio's resource group, which that identity can already read.
