---
description: Upgrade the platform to a new release from the control panel. It plans the upgrade, you approve it, and it runs inside your tenant.
icon: circle-arrow-up
---

# Upgrades

New releases of AI Universe are installed from the control panel, under **Administration** > **Upgrade**. Nobody needs to reinstall anything, and no one outside your tenant is involved.

When a new version is out, the **Upgrade** page shows it.

![Administration, Upgrade, with a new version available](/screenshots/ai-universe/settings-upgrade.webp)

The page shows the version you are running, the newer versions available, **What changed** in each, and the **Deployment state**.

## How an upgrade runs

::::steps
### Review the plan

Choose the version, then **Review plan**. The platform reads the release and shows what will change.

### Approve it

An administrator approves the plan. Nothing happens before that.

### It runs inside your tenant

1. **Check**: reads the release and the plan again.
2. **Import**: copies the release into your deployment's own registry.
3. **Infrastructure**: applies any changes to the Azure resources, with the running apps kept on the current version.
4. **Health**: checks the database, Key Vault, the AI gateway and Foundry. The database must respond, or the upgrade stops. A service that does not respond is listed as not confirmed and the upgrade continues.
5. **Migrate**: updates the database. Migrations only add, never remove.
6. **Roll**: moves the control panel and the kernel to the new version.
7. **Verify**, then **observe**: checks the new version, and again a while later.
::::

Your apps keep running throughout.

## When an upgrade fails

If a step fails, including a check after the roll, the platform goes back to the version it ran before and keeps your data. The **Upgrade** page says whether that restore completed, and if it did not, what is needed.

There is no manual rollback to perform. Do not deploy an older version by hand: that skips the database and infrastructure checks an upgrade makes, and older versions are removed from the registry over time.

:::details[An upgrade that has stopped making progress]
An open upgrade holds the deploy job, so while it is open, later upgrades and changes to alerts, tags and network settings wait. A platform administrator can close a stuck upgrade from the **Upgrade** page, as failed. Closing asks for a reason and for the version typed out, and records who closed it and why.

Closing undoes nothing: whatever the upgrade already deployed stays deployed. The platform refuses to close it while a deploy or a database update is still running, or while it cannot tell whether one is.
:::

## Admin actions

Some permission changes cannot be made by the platform's own identity. The plan lists them under **Admin actions**, each with its title, who must run it, the command to run and a second command that records it as done. While the plan lists an admin action, the plan shows **Waiting for an administrator** and cannot be approved.

::::steps
### Run the command

Copy the command from the plan and run it in Azure Cloud Shell (Bash), signed in as the administrator the plan names under *Must be done by*. The plan fills in your subscription, resource group, portal name and the platform identity.

### Record it as done

Run the second command the plan shows under *Then record it as done:*. It adds a tag to your deployment's resource group:

```bash
az tag update --resource-id /subscriptions/<subscription id>/resourceGroups/<resource group> --operation Merge --tags fortytwo-admin-action:<id>=done
```

### Generate the plan again

Choose **Review plan** again. An action recorded as done is no longer listed.
::::

Record an action as done only after its command succeeded. The tag only removes the action from the plan; it grants nothing.

This release lists these admin actions, by id. Until each is recorded as done, the upgrade cannot be approved:

| Id | What it grants | What fails without it |
|-|-|-|
| `galaxy-vault-secrets-role` | Creates the custom role `Fortytwo Galaxy Vault Secrets (<portal name>)`, which lists, writes, deletes and recovers the secrets in an app's key vault and reads no secret value, and lets the platform identity assign it on each app's key vault. | The platform identity cannot list, write, delete or recover the secrets in an app's key vault. |
| `galaxy-provisioner-writes-studio-registry-tokens` | On a deployment with the custom role `Fortytwo Galaxy Provisioner (<portal name>)`, adds to that role the right to write the registry scope map and token a Studio install writes, and to generate their passwords. | The platform identity cannot write that scope map and token, so a Studio install fails. |
| `platform-identity-assigns-session-executor` | Lets the platform identity assign the Azure role **Azure ContainerApps Session Executor**, which Studio's template gives Studio's managed identity on its session pools. | The platform identity cannot assign that role, so Azure rejects the Studio deployment that assigns it. |

`galaxy-provisioner-writes-studio-registry-tokens` applies only to a deployment that uses the custom Fortytwo Galaxy Provisioner role. On a deployment with Azure's built-in roles, the **Upgrade** page does not list it, and its command prints that the deployment has no such role, changes nothing and ends without an error. When the page cannot read whether the role exists, it lists the action.

## Prepare v2026.11.3 for the release with Studio

The release that adds the new AI Universe Studio needs changes that the upgrade cannot make from inside your deployment. The script `prepare-studio-upgrade.sh` makes them before you upgrade.

[Download prepare-studio-upgrade.zip](./prepare-studio-upgrade.zip). It is for upgrading from v2026.11.3 to the latest release. A deployment that already runs a later version needs no preparation. The script makes only the changes that Studio needs. It does not upgrade the deployment: you start the upgrade under **Settings**, **Platform version**, after the script. Run the script once on a deployment that runs v2026.11.3.

| File | SHA-256 |
|-|-|
| `prepare-studio-upgrade.zip` | `e05b4f932465802907df0a522869cde083a6fcccbeb59dec6f881616530e33cf` |
| `prepare-studio-upgrade.sh` (inside the zip) | `5befa43dc8a40b11b3675a8c22f7071931bae80d0c5741e1aad7cacc8d6605de` |

Run it in Azure Cloud Shell (Bash). Without `--check` the account must be **Owner** of the subscription. Global Administrator is not enough. Download the zip, verify it, and unzip it:

```bash
cd "$(mktemp -d)" &&
  curl -fsSLO https://docs.fortytwo.io/ai-universe/operations/prepare-studio-upgrade.zip &&
  echo "e05b4f932465802907df0a522869cde083a6fcccbeb59dec6f881616530e33cf  prepare-studio-upgrade.zip" | sha256sum --check &&
  unzip -o prepare-studio-upgrade.zip
```

The commands run in a new empty folder, so a repeat replaces no file and creates no nested folder, and they stop at the first failure. Run the next commands in the same Cloud Shell session, because they run in that folder. `sha256sum --check` prints `prepare-studio-upgrade.zip: OK` when the file is the one on this page. When a command fails, do not run the script. Run `--check` first, read its output, and run the script itself only when `--check` ends with the line `Check finished. Nothing was changed.` and prints no `[warn]` line you cannot explain:

```bash
bash prepare-studio-upgrade.sh --check
```

Then run the script, which prints the same list and changes nothing until you type `yes`:

```bash
bash prepare-studio-upgrade.sh
```

`--check` reads the deployment and prints what the script would change. It changes nothing. Without `--check`, the script prints the same list and changes nothing until you type `yes`. `--subscription` and `--resource-group` select the subscription and the resource group when the account has access to several installations. Pass the same options to the `--check` run and to the run that changes, so both read the same deployment.

The script:

- runs the permission changes that this release adds, so the upgrade does not stop for them;
- raises the capacity of the default model to all the quota your subscription has left for it, up to the most the model allows. A model with provisioned capacity is not changed. `--model` selects another model deployment, and `--model-capacity` sets the capacity to raise it to, in thousands of tokens per minute, instead of all the quota. The script never lowers a capacity;
- raises the AI gateway limit to the value a new installation of this release receives. `--token-limit` sets another value. Neither value is lowered;
- stores the address `api.<your app domain>`, which Studio calls. It stores it only when the name resolves to your deployment and the certificate is publicly trusted. When your app domain is an Azure DNS zone in the subscription, it adds the missing records. Otherwise it prints the records to add at your DNS provider. When your own proxy is in front of the deployment, add `--behind-proxy`.

The script stops before it changes anything when the deployment runs a version below v2026.11.3, when it does not receive releases from Fortytwo's registry, or, without `--check`, when your account is not Owner. When it stops during a change, run it again: changes that are done are skipped.

When the script ends, it prints the next steps in the control panel. The first step is in the control panel of v2026.11.3, the others in the upgraded one:

1. Under **Settings**, **Platform version**, start the upgrade: select **Review plan**, then **Approve and start**. Plan for some minutes of downtime.
2. Under **Administration** > **AI and security**, set **Token rate limit** to the value the script printed (see [Token limits](../control-panel/ai.md#token-limits)), and save.
3. If the previous Studio add-on is installed, remove **AI Universe Studio** under **Administration** > **Add-ons**.
4. Under **Administration** > **Coding agents**, in **Studio**, choose the version of Studio and choose **Install**. See [Coding agents](../control-panel/studio.md).
5. If developers use coding agents such as Claude Code or Codex on their own machines, turn on the **External coding agents** switch on the same page.

The script prints the control panel paths of v2026.11.3, such as **Settings** > **Studio**. In the upgraded control panel, these pages are under **Administration**, and Studio is on the **Coding agents** page.

:::warning
The previous Studio's unpublished work is not moved to the new Studio. When you remove the previous Studio, all unpublished work in it is deleted. Ask every user to publish or copy their work first. When the previous Studio is installed, the script requires you to type `PUBLISH` to confirm this.
:::

Run the script with `--check` again after the upgrade to confirm the result.

:::note[External coding agents are off after the upgrade]
After the upgrade to this release, coding agents on developer machines, such as Claude Code and Codex, cannot sign in until an administrator turns external coding agents on. Where developers use them today, turn on the **External coding agents** switch under **Administration** > **Coding agents** after the upgrade. See [External coding agents](../control-panel/studio.md#external-coding-agents).
:::

## Deployments from before general availability

Upgrades start from the first generally available release. A deployment installed before it cannot be upgraded from the control panel: the upgrade refuses before it changes anything. Uninstall it and [install](../get-started/install.md) the current release fresh.

## What an upgrade removes

Migrations only add, but an upgrade can retire a part of the platform that something newer replaces. It then removes only what the platform created and nobody has changed:

- **The built-in platform agent.** Novi, the admin assistant, replaces the Foundry agent `platform-agent`. After the upgrade, the platform deletes that agent when its instructions are the ones the platform created it with. An agent with edited instructions is kept, and an administrator can delete it from **Administration** > **Agents**. See [Novi](../control-panel/settings.md#novi).

## Apps and the platform libraries

Your apps use Fortytwo's libraries for sign-in, the AI gateway and their runtime. When a new version is out, Dependabot offers the update as a pull request in each app's repository, and the app's team merges it when it suits them.

:::tip
Read **What changed** before you approve. **All release notes**, under **Administration** > **Version and health**, has the full history in plain language.
:::
