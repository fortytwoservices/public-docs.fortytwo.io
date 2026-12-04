---
description: Every app lives in its own GitHub repository. The setup guide connects the platform to your GitHub organisation in four short steps.
icon: github
---

# Connect GitHub

Each app has its own repository, with its code, its history and its deployments. The platform creates that repository when you create an app, so it needs a connection to your GitHub organisation first.

Until GitHub is connected, apps cannot be created, and the home page says *Connect GitHub so apps can be built*.

:::warning[Use an organisation, not a personal account]
A personal GitHub account cannot hold an app's code. Connect the platform to a GitHub **organisation**. You need to be an owner of that organisation, or have one at hand.
:::

## Connect it

The setup guide walks you through it. Open it from **Setup guide** in the account menu if it is not already open.

::::steps
### Create the GitHub App

*Connect your GitHub organisation*: choose **Continue on GitHub**. GitHub opens in a new tab and asks you to create a GitHub App for your platform. Create it.

![Connect your GitHub organisation](/screenshots/ai-universe/setup-guide-connect-github-dialog.webp)

### Come back from GitHub

The guide waits with *Finish up in the GitHub tab* until GitHub is done, then moves on by itself.

### Install it on your organisation

*Now install it on* your organisation: choose **Install on GitHub**, approve the installation, then choose **I've installed it**.

![Install the GitHub App on your organisation](/screenshots/ai-universe/setup-guide-install.webp)

### Link your own GitHub account

*Last one: link your own GitHub account*: choose **Link my GitHub account**. This lets the platform give you access to the repositories of the apps you build.

![Link your own GitHub account](/screenshots/ai-universe/setup-guide-link-account.webp)
::::

## Check or change the connection

The connection is shown under **Settings**, **Provisioning**, on the **GitHub App** card. Use **Reconnect** or **Disconnect** there.

![Settings, Provisioning, with the GitHub App card](/screenshots/ai-universe/settings-provisioning.webp)

## What the platform does with it

- Creates one repository per app, from Fortytwo's app template.
- Sets up GitHub Actions in that repository, so the app deploys to your Azure subscription. Actions sign in to Azure without any stored secret.
- Turns on Dependabot alerts and security updates. See [Vulnerabilities](../governance/vulnerabilities.md).

## Permissions the GitHub App asks for

The platform creates the GitHub App with the permissions below already set, so you do not choose them. Your security team can review them before an owner of the organisation approves the installation. All of them are repository permissions: the App asks for no organisation or account permissions, subscribes to no webhook events, and is private to your organisation.

| Permission | Access | What the platform uses it for |
|-|-|-|
| Metadata | Read | Required by GitHub for every App. Reads basic repository information. |
| Contents | Read and write | Creates each app's repository from the app template and reads its branches and commits. |
| Workflows | Read and write | Writes the GitHub Actions workflow files into the app's repository. |
| Actions | Read and write | Starts the app's first deploy and reads the status of its workflow runs. |
| Variables | Read and write | Writes the Actions variables the deploy workflow reads, such as the gateway URL and the Azure IDs it signs in with. |
| Secrets | Read and write | Writes the token for the package feed the app installs platform libraries from, when your platform uses one. |
| Administration | Read and write | Creates the repository, protects `main`, adds the people who build the app as collaborators, and turns on Dependabot alerts and security updates. |
| Pull requests | Read and write | Reads open pull requests, such as Dependabot's security updates. |
| Checks | Read | Reads the results of checks on a pull request. |
| Commit statuses | Read | Reads the status of a commit. |

:::note[An App created by an earlier version]
GitHub changes an App's permissions only when a person edits them, so a platform upgrade cannot add a permission to the App you already have. When a newer version needs one, the **GitHub App** card under **Settings**, **Provisioning** shows *Add the missing GitHub App permissions* with the list. Open the App's settings on GitHub, go to **Permissions & events**, add each permission at the access level shown, and save. An owner of the organisation then approves the request.
:::
