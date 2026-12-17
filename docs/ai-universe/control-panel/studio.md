---
description: Install, upgrade, repair and remove AI Universe Studio in your deployment, follow each step, and see what Studio creates in Azure and Entra.
icon: wand-sparkles
sidebarTitle: Studio
---

# Studio

AI Universe Studio changes an app in the browser from a description in plain words. It is an optional part of the platform: a platform admin installs it from the control panel, without waiting for a release or running a deployment.

## Where to find it

**Settings > Studio** in the control panel, in the **Platform** group. Platform admins only.

The page shows whether Studio is installed, the version that runs, its address and resource group, and the steps of the last install, upgrade or repair. While one runs, the page reads the state again every few seconds and offers no action until it ends.

## Install Studio

Type the version of Studio in **Version**, and choose **Install**. The install starts at once and runs in the background; the page shows each step as it runs:

| Step | What it does |
|-|-|
| Check that no app uses a host label Studio serves | Studio is served at `studio.<your app domain>`. The install stops here when an app already uses the address `studio` or one that starts with `studio-preview`. |
| Import the Studio images into your registry | Copies the Studio images and template of that version into your deployment's container registry. A version already there is not copied again. |
| Create the Studio resource group | Creates `rg-<portal>-studio`, with your deployment's Azure tags and the tag `fortytwo-studio`. |
| Create Studio's managed identity and give it image pull access | Creates `id-<portal>-studio`, allowed to pull the Studio images from your registry and nothing else. |
| Register Studio's app and pre-authorize it on the platform API | Creates the app registration `studio-<portal>` in your Entra tenant, lets Studio's managed identity sign in as it without a stored secret, and pre-authorizes it on the platform API. |
| Deploy Studio | Deploys Studio into its resource group. |
| Add Studio's address to its app registration | Adds Studio's address as a sign-in redirect address. |
| Route the Application Gateway to Studio | Writes Studio's address to the platform's deploy job and starts it. |

Each step shows **Running**, **Done**, **Skipped** or **Failed**. A failed step shows the reason Azure or Entra returned, and the install stops there.

## When a step fails

What the earlier steps created remains. Fix the cause the step shows, then choose **Install** again: every step runs again and reuses what is already there.

When the platform restarts during an install, the page shows the step and the install as stopped. Install again to finish it.

Only one install, upgrade or removal of Studio runs at a time. While one runs, a second is rejected with: `another install, upgrade or removal of Studio is running. Nothing was changed.`

## Upgrade Studio

**Version** contains the installed version. Change it to the version you want, and choose **Upgrade**. The upgrade imports the images of that version, checks that Studio's managed identity can still sign in as its app registration, deploys Studio again with the app registration and managed identity it already has, and writes its address to the app registration and the deploy job. It creates no new identity, app registration or access.

When a step fails, Studio keeps the version it ran before. Upgrade again, to the same or another version.

An upgrade starts only when Studio is installed or the last upgrade failed. After an install, repair or removal that did not finish, it is rejected with: `The last install, repair or removal of Studio did not finish, so the managed identity and app registration the record lists may be earlier ones. Repair it instead. Nothing was changed.` Repair Studio, then upgrade.

## Repair Studio

Choose **Repair** when something Studio uses was changed or deleted outside the control panel, for example its federated credential or its access to your registry. The repair runs every install step again at the installed version, and writes back only what differs.

## Remove Studio

Choose **Remove**, and confirm. The removal runs these steps in order and stops at the first that fails:

| Step | What it does |
|-|-|
| Remove the Application Gateway route to Studio | Writes an empty Studio address to the platform's deploy job and starts it. |
| Remove Studio's pre-authorization and delete its app registration | Removes Studio's pre-authorization on the platform API, deletes the app registration `studio-<portal>`, and deletes it permanently from Entra's deleted items. |
| Remove Studio's image pull access on your registry | Deletes the access the install gave Studio's managed identity on your registry. |
| Delete the Studio resource group | Deletes `rg-<portal>-studio`, with Studio's managed identity and everything deployed in it. |

The page lists Studio until every step succeeded. When a step fails, Studio stays listed with the reason; remove it again to finish. The Studio images remain in your registry, so a later install reuses them.

## Open Studio

Once Studio is installed, **Open Studio** next to its address opens it in a new tab. When the control panel cannot read Studio's address, the page shows the reason and **Retry** instead of the link.

## Sign-in for developer machines

A coding agent on a developer's machine signs in to your deployment with three values, which the page lists under **Sign-in for developer machines**, each with a copy button:

| Value | What it is |
|-|-|
| **Tenant id** | Your Entra tenant. |
| **Client id** | The app registration your deployment has for developer machines. |
| **Scope** | The scope the coding agent requests for the platform API. |

A deployment installed or upgraded before this app registration existed shows that it has none yet; the next platform upgrade creates it.

## App addresses Studio uses

Once your deployment runs a version with Studio, a new app cannot use the address `studio`, or an address that starts with `studio-preview`. Creating such an app shows: `"studio" is reserved for the web address of AI Universe Studio and cannot be used as a galaxy address.`

## Permissions

Installing, upgrading, repairing and removing Studio need no Azure role or Entra permission beyond what the platform's identity already has to create and delete apps.
