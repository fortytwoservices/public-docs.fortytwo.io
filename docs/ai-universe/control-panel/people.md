---
description: Who can sign in to the control panel, who can build apps and who looks after the platform. The three roles, and how to give and remove one.
icon: user-cog
---

# People and roles

Open **Administration** > **People and roles**: *Who can build apps, and who looks after the platform. Who uses each app is set on the app.*

![People and roles](/screenshots/ai-universe/people.webp)

:::info[This is not access to apps]
A role here does not give anyone access to an app. Each app has its own list, on that app's [Access](../apps/people.md) tab.
:::

## The roles

| Role | What it allows |
|-|-|
| **Administrator** | Can change everything here, including creating and removing apps. |
| **Builder** | Can create apps. |
| **User** | Can sign in here and see the apps shared with them, read-only. |

Each role is an app role on the control panel's sign-in app registration in Microsoft Entra ID. Until somebody has a role, only the person who installed the platform can sign in.

## Invite someone

1. Under **Invite someone**, choose **User** or **Group**.
2. Search your directory by name or email, and pick the person or group.
3. Choose the role.
4. Confirm. They sign in with their work account, and the role applies from their next sign-in.

The list under the form shows everyone with a role. A group is marked *Group in Entra ID*.

## Who can create apps

Builders can create apps while **Builders can create apps** is on, under **Administration** > **Environment and code** > **Rules for publishing**. When it is off, only administrators create apps. See [Environment and code](settings.md#environment-and-code).

## Remove someone

Choose **Remove** next to the person or group, and confirm. The role is removed from the sign-in app registration in Entra ID. For a person already signed in, the role stays on that session until it expires. Every change is written to the [activity log](settings.md#activity-log), and you can give the role again later.

When the sign-in app registration is not set up, the page shows *The sign-in app registration is not set up*, and roles cannot be given from here.
