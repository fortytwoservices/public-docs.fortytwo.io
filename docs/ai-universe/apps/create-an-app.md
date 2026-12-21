---
description: Create an app from a form in two steps. Name it, answer the compliance questions and name the person who oversees it. The platform sets up the repository, the cloud resources, sign-in and the AI in about a minute.
icon: circle-plus
---

# Create an app

An app is one AI solution for one purpose, such as an HR assistant or a contract reviewer. Each app gets its own repository, its own address, its own people and its own agent, and is kept apart from every other app.

This page describes the form. When your platform has [AI Universe Studio](studio.md), the quickest way is to describe the app on **Home** and let Studio build it; Studio creates the app for you when you choose **Start using**.

:::note[Who can create apps]
Administrators can always create apps. Someone with the **Builder** role can create apps while **Builders can create apps** is on. See [People and roles](../control-panel/people.md#who-can-create-apps).
:::

## Open the form

- On **Home**, choose **Create the app yourself** in the prompt box.
- When your platform has no Studio, choose **Create an app** on **Home**.

The form has two steps: **Name it** and **Details**. **Next** and **Back** move between them, and **Cancel** or the close button closes the form without creating anything.

## Every app starts as a web app

There is nothing to choose before you start. Every app is a web app that people sign in to and use in their browser, and it is created with:

- its own database
- an AI helper connected to the platform
- tests and deployment

Everything in it can be changed later.

:::note[Apps from Studio and coding agents are .NET web portal apps]
[Studio](studio.md) and coding agents such as Claude Code or Codex create each app from the **.NET web portal** template: a signed-in web app built on ASP.NET Core, with pages rendered on the server. The **Templates** page lists it with the maturity **Beta**. See [From Claude Code or Codex, without the portal](build.md#from-claude-code-or-codex-without-the-portal).

This form creates an app from the earlier Node.js template. Such an app keeps working, and the pages under **Apps** state where it differs from a .NET web portal app.
:::

::::steps
### Name it

![The Name it step](/screenshots/ai-universe/create-app-wizard-name-it.webp)

**Name** becomes the app's address. The form shows it as you type, for example `https://invoice-questions.ai.example.com`. The address cannot be changed later, so choose the name with care. A name can be at most 120 characters. If the address is taken, the form says so under the name.

**What should it do?** is one or two plain sentences. It is also what the app's agent starts out knowing about its job.

### Details

![The Details step](/screenshots/ai-universe/create-app-wizard-details.webp)

The questions under **What it handles** fill in the app's entry in your [AI system register](../governance/compliance.md). Each is required, but **Not assessed yet** is an allowed answer you can change later.

| Question | What you choose |
|-|-|
| **Data classification** | How sensitive the information the app reads or stores is: **Public**, **Internal**, **Confidential** or **Restricted**. |
| **Personal data** | **None**, **Personal data**, or **Special category** (health, beliefs and the like). |
| **Who uses it** | **Our own staff**, **Partners or customers**, or **Anyone, publicly**. |
| **EU AI Act risk** | **Minimal**, **Limited** or **High**, based on what the AI is used for, not on how capable it is. If unsure, choose **Not assessed yet** and check with your compliance contact. |

**Human oversight** is the person accountable for what the app does. It starts as you, the creator. Pick someone else from the list to change it. **How they review it** is an optional note, for example *checks a sample of conversations every week*. See [Human oversight](../governance/compliance.md#human-oversight).

**Cost group** is the department the app's AI spend is reported under.

### Create it

Choose **Create it**. The platform now sets up the app and shows each step as it runs, such as the repository, sign-in, the cloud resources and the guardrails.

![The app being set up, a third of the way through](/screenshots/ai-universe/create-app-dialog-provisioning.webp)

It is ready in about a minute. You don't have to wait: **Leave it running** closes the window and setup carries on. The app's card shows that it is still running, and **View progress** opens the window again.
::::

:::note[Starters and switches from earlier versions]
The **Start from** step, the **Empty app** starter and the **Stores data** and **Has an AI helper** switches are gone. Apps created with them keep working as they are.
:::

## When it is ready

![The finished app](/screenshots/ai-universe/create-app-dialog-done.webp)

The app is running at its own address. **Get started** opens its **Build** tab. You can also open it from **My apps** to set it up further on its own page.

| Next | Where |
|-|-|
| Decide what its agent may do and try it | [Agents](agents.md) |
| Give colleagues access | [Access to an app](people.md) |
| Change what the app does | [Build](build.md) |

## When setup does not finish

If a step fails, the app is marked **Stopped during setup** in **My apps**, and its page shows *This app's setup didn't finish* with **Repair**, or *This app isn't running yet* with **Finish setup**. Both pick up where setup stopped and build only what is missing; your code and repository stay as they are. Administrators can also start the retries for every stopped app from **Administration** > [Overview](../control-panel/settings.md#overview).

### When Azure does not create the app's database

An app that stores data needs its database before it can run. When Azure does not create the database server, setup stops at **Apply Azure infra** and the step shows the reason Azure returned. Nothing after that step runs.

When Azure returns `SkuNotAvailable` for the database size, setup tries the next larger Burstable size that a platform admin allows under **App database sizes** in the [platform settings](../control-panel/settings.md#publishing-and-limits), in the same region and zone: Standard_B1ms is the default, then Standard_B2s, then Standard_B2ms. By default only Standard_B1ms is allowed, so setup deploys no larger size until an admin allows one. A larger size costs more each month, and the step shows which size was deployed. Setup never uses a General Purpose size in its place. A size chosen for the app itself is deployed as chosen, with no other size tried.

To run the step again, choose **Retry the setup** in Studio, or **Finish setup** or **Repair infrastructure** on the app page.
