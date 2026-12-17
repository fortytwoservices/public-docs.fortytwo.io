---
description: Upgrade the platform to a new release from the control panel. It plans the upgrade, you approve it, and it runs inside your tenant.
icon: circle-arrow-up
---

# Upgrades

New releases of AI Universe are installed from the control panel, under **Settings**, **Platform version**. Nobody needs to reinstall anything, and no one outside your tenant is involved.

When a new version is out, the home page shows it under **Needs attention** with **Open Upgrade**.

![Settings, Platform version, with a new version available](/screenshots/ai-universe/settings-upgrade.webp)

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
4. **Health**: the database, Key Vault, AI gateway and Foundry must all answer.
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

## Prepare v2026.11.3 for the release with Studio

The release that adds the new AI Universe Studio needs changes that the upgrade cannot make from inside your deployment. Fortytwo sends you a script, `prepare-studio-upgrade.sh`, that makes them before you upgrade. Run it once on a deployment that runs v2026.11.3 or later.

Run it in Azure Cloud Shell (Bash), signed in as **Owner** of the subscription. Global Administrator is not enough.

```bash
bash prepare-studio-upgrade.sh --check
bash prepare-studio-upgrade.sh
```

`--check` reads the deployment and prints what the script would change. It changes nothing. Without `--check`, the script prints the same list and changes nothing until you type `yes`.

The script:

- runs the permission changes that this release adds, and records each one on the resource group, so the upgrade does not stop for them;
- raises the capacity of the default model to all the quota your subscription has left for it, up to the most the model allows. A model with provisioned capacity is not changed. `--model` selects another model deployment, and `--model-capacity` sets a lower value;
- raises the AI gateway limit to the value a new installation of this release receives. `--token-limit` sets another value. Neither value is lowered;
- stores the address `api.<your app domain>`, which Studio calls. It stores it only when the name resolves to your deployment and the certificate is publicly trusted. When your app domain is an Azure DNS zone in the subscription, it adds the missing records. Otherwise it prints the records to add at your DNS provider. When your own proxy is in front of the deployment, add `--behind-proxy`.

The script stops before it changes anything when the deployment runs a version below v2026.11.3, when it does not receive releases from Fortytwo's registry, or when your account is not Owner. When it stops during a change, run it again: changes that are done are skipped.

When the script ends, it prints the next steps in the control panel:

1. Under **Settings**, **Platform version**, start the upgrade.
2. Under **AI**, set **Token rate limit** to the value the script printed, and select **Save changes**.
3. If the previous Studio add-on is installed, remove it under **Settings**, **Add-ons**.
4. Under **Settings**, **Studio**, type the version of Studio and choose **Install**.

:::warning
The previous Studio's unpublished work is not moved to the new Studio. When you remove the previous Studio, all unpublished work in it is deleted. Ask every user to publish or copy their work first. When the previous Studio is installed, the script requires you to type `PUBLISH` to confirm this.
:::

Run the script with `--check` again after the upgrade to confirm the result.

## Deployments from before general availability

Upgrades start from the first generally available release. A deployment installed before it cannot be upgraded from the control panel: the upgrade refuses before it changes anything. Uninstall it and [install](../get-started/install.md) the current release fresh.

## Apps and the platform libraries

Your apps use Fortytwo's libraries for sign-in, the AI gateway and their runtime. When a new version is out, Dependabot offers the update as a pull request in each app's repository, and the app's team merges it when it suits them.

:::tip
Read **What changed** before you approve. **Release notes** under Settings has the full history in plain language.
:::
