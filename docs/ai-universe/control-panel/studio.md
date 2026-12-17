---
description: Install AI Universe Studio into your deployment, follow each install step, and see what the install creates in Azure and Entra.
icon: wand-sparkles
sidebarTitle: Studio
---

# Studio

AI Universe Studio changes an app in the browser from a description in plain words. It is an optional part of the platform: a platform admin installs it from the control panel, without waiting for a release or running a deployment.

## Where to find it

**Settings > Studio** in the control panel, in the **Platform** group. Platform admins only.

The page shows whether Studio is installed, the version that runs, its address, and the steps of the last install.

## Install Studio

Choose **Install**, and pick the version. The install starts at once and runs in the background; the page shows each step as it runs:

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

Each step shows **running**, **ok**, **skipped** or **failed**. A failed step shows the reason Azure or Entra returned, and the install stops there.

## When a step fails

What the earlier steps created remains. Fix the cause the step shows, then choose **Install** again: every step runs again and reuses what is already there.

When the platform restarts during an install, the page shows the step and the install as stopped. Install again to finish it.

Only one install, upgrade or removal of Studio runs at a time. While one runs, a second is rejected with: `another install, upgrade or removal of Studio is running. Nothing was changed.`

## App addresses Studio uses

Once your deployment runs a version with Studio, a new app cannot use the address `studio`, or an address that starts with `studio-preview`. Creating such an app shows: `"studio" is reserved for the web address of AI Universe Studio and cannot be used as a galaxy address.`

## Permissions

The install needs no Azure role or Entra permission beyond what the platform's identity already has to create apps.
