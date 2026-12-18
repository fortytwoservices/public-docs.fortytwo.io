---
description: Two ways to change an app, both working on the same code. In your browser with Studio, or in the coding tool you already use. From Claude Code or Codex on your machine, you can also create a .NET app and publish it without opening the portal.
icon: hammer
---

# Build

Open an app and choose the **Build** tab: *Two ways to change this app, both working on the same code.*

![The Build tab of an app](/screenshots/ai-universe/app-build-tab.webp)

:::::cards{cols=2}
::::card{title="In your browser" icon="globe"}
Tell **Studio** what to change, in plain words, and watch it appear beside you. Publish when it is ready. Nothing to install.
::::
::::card{title="In your own coding tool" icon="terminal"}
Get the code and work in Claude Code, Codex, VS Code or Cursor.
::::
:::::

## In your browser with Studio

Choose **Set up Studio** the first time. It is a one-off that takes about two minutes, and every launch after that is instant.

## In your own coding tool

::::steps
### Run the setup script

Choose your operating system, then **Download setup script** or copy the one-line command. The script:

- checks for the tools it needs and offers to install any that are missing
- signs you in to GitHub through your browser, so git can clone and push
- asks for a folder and clones the app's repository into it

It is safe to run twice.

### Open it in your tool

Choose your coding tool and copy the command that opens the app in it.

### Brief your coding assistant

**Copy starter prompt** briefs your AI coding assistant on this app and on what the platform already handles, such as sign-in and the AI gateway. Your organisation's [Wisdom](wisdom.md) is loaded as well.
::::

## From Claude Code or Codex, without the portal

A coding agent on your machine, such as Claude Code or Codex, can create an app from the **.NET web portal** template, clone it, build it and publish it. It calls the platform's hosted apps API at `https://<api host>/hosted-apps/v1` as you, with your own sign-in, so it can do only what you can do in the portal.

What you need:

- the platform role to create apps: an administrator, or a person allowed under **Who can create apps** on the control panel's [People](../control-panel/people.md) page
- the [.NET SDK](https://dotnet.microsoft.com/download) and git
- a network the platform's gateway accepts. From any other network every call is rejected with 403. Ask your platform administrator which networks are allowed.

::::steps
### Get the sign-in values

Your coding agent needs three values: the tenant id, the client id and the scope. An administrator finds them on the control panel's **Studio** page, under **Sign-in for developer machines**, each with a copy button. The agent can also read them itself from `GET /hosted-apps/v1/sign-in`, which requires no sign-in.

The client id belongs to an app registration every deployment has for developer machines. It contains no secret, and you are not asked to consent. If the page shows that the deployment has no app registration for developer machines yet, a platform upgrade creates it.

### Sign in

Ask your agent to sign you in with the device code flow, using the three values. It prints a code and an address: open the address in a browser, enter the code and sign in with your work account. The agent then calls the API with your token.

### Create the app

Ask the agent to list the templates (`GET /hosted-apps/v1/templates`) and to create the app from `dotnet-web-portal` (`POST /hosted-apps/v1`). The request contains the same answers as the portal's **Create an app** dialog: the name, what the app should do, and the four register questions. The platform checks it the same way as the dialog, and returns the app's id and the id of its setup run.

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

In the cloned folder, run `dotnet tool restore`, then start a new agent session in that folder so it loads the app's MCP server. See [Connect a .NET web portal app](coding-assistant.md#connect-a-net-web-portal-app).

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

A new app runs the platform's starter version. To ship your own code, **publish a release** in the app's repository on GitHub. GitHub Actions builds it and deploys it to your Azure subscription. The app's **Home** tab shows under *What is running* which release is live.
