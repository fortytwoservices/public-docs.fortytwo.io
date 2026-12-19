---
description: Every app lives in its own GitHub repository. The setup wizard connects the platform to your GitHub organisation in four steps.
icon: github
---

# Connect GitHub

Each app has its own repository, with its code, its history and its deployments. The platform creates that repository when an app is published or created from the form, so it needs a connection to your GitHub organisation first.

Until GitHub is connected, drafts can be made and are saved, but no app can be published. Home shows *Publishing an app requires the GitHub App.*

:::warning[Use an organisation, not a personal account]
A personal GitHub account cannot hold an app's code. Connect the platform to a GitHub **organisation**. You need to be an owner of that organisation, or have one at hand.
:::

## Connect it

The [setup wizard](first-sign-in.md#the-setup-wizard) lists three steps under **Connect**. Open it from **Administration** > **Setup**, or from **Connect GitHub** on Home. Each step has a button that opens the page where it is done in a new browser tab. When a step is done, return to the wizard and choose **Check again**.

![The Connect step of the setup wizard](/screenshots/ai-universe/setup-wizard-connect.webp)

::::steps
### Create the GitHub App

**Create** opens **Publishing and limits** in Administration. On the **GitHub App** card, enter your **GitHub organisation** and choose **Set up GitHub**. GitHub opens and asks you to approve a GitHub App for your platform. Create it.

### Install it

On the **GitHub App** card, install the App on your organisation, then choose **I have installed it, continue**.

![Install the GitHub App on your organisation](/screenshots/ai-universe/github-app-install.webp)

### Turn on GitHub sign-in

Paste the App's **Client ID** and **Client secret** on the same card and choose **Save**. **Where do I find these?** shows where they are on GitHub. The secret is stored in the platform's Key Vault and never shown again. Without it, a role on an app gives nobody access to the app's repository.

::::

## Your own GitHub account

Studio, and coding agents with the [AI Universe skill](../apps/build.md#install-the-ai-universe-skill), reach an app's repository through the platform's GitHub App, so they need no personal GitHub account. Only the setup script of a Web app or Empty app clones with your own GitHub account. To link it, open **My profile**, and under **GitHub account** choose **Connect GitHub** and sign in to GitHub.

![Link your own GitHub account](/screenshots/ai-universe/profile-github.webp)

## Check or change the connection

The connection is shown under **Administration** > **Environment and code**, on the **GitHub** row. **Change** opens **Publishing and limits**, with the **GitHub App** card. Use **Reconnect** or **Disconnect** there.

![Publishing and limits, with the GitHub App card](/screenshots/ai-universe/settings-provisioning.webp)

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
GitHub changes an App's permissions only when a person edits them, so a platform upgrade cannot add a permission to the App you already have. When a newer version needs one, the **GitHub App** card under **Administration** > **Environment and code** > **Publishing and limits** shows *Add the missing GitHub App permissions* with the list. Open the App's settings on GitHub, go to **Permissions & events**, add each permission at the access level shown, and save. An owner of the organisation then approves the request.
:::
