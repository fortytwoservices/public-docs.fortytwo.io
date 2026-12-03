---
description: See who holds which license in Identity Universe, whether they use it and what it costs, and reclaim the licenses nobody uses.
---

# Licensing

**Administration → Licensing** in Identity Universe answers four questions about your licenses: who holds what, whether they use it, what it costs, and what to do about the ones nobody uses. It reads license assignments, sign-ins and Microsoft 365 usage from Entra ID, and a *policy* can warn idle holders and remove the license when nobody presses **Keep**.

You see Licensing in the menu when you hold the **Licensing - administrator** or **Licensing - reader** role. A reader sees every page, with everything that would change something turned off.

## Before you start

::::steps

### Consent to Fortytwo Universe - Licensing - Read
Licensing reads users, licenses, sign-ins, usage reports, applications and group memberships from your tenant through its own application. A Global Administrator or Privileged Role Administrator consents to it:

[Fortytwo Universe - Licensing - Read](https://login.microsoftonline.com/common/adminconsent?client_id=6511886a-300a-466b-8c7b-09539178e242)

| Microsoft Graph application permission | Used for |
| - | - |
| `User.Read.All` | Users, their account state and their last sign-in |
| `LicenseAssignment.Read.All` | The licenses each user holds and how they were given |
| `Organization.Read.All` | The subscriptions the tenant has |
| `AuditLog.Read.All` | Sign-ins to the applications you track |
| `Reports.Read.All` | Microsoft 365 usage reports |
| `ReportSettings.Read.All` | Whether usage reports hide user names |
| `Application.Read.All` | Enterprise applications, their assignments, and whether the consents are in place |
| `GroupMember.Read.All` | The groups that give a license |
| `MailboxSettings.Read` | Shared, room and equipment mailboxes, which are never warned |

### Consent to Fortytwo Universe - Licensing - Reclaim
Only needed if licenses are to be removed. Removing a license is done by a second application, so a tenant that only reports and warns never grants write access. Consent to it before you turn on **Allow reclaiming licenses** under **Settings**:

[Fortytwo Universe - Licensing - Reclaim](https://login.microsoftonline.com/common/adminconsent?client_id=c928b742-23ab-4c3b-8a5d-65abc8a7529d)

| Microsoft Graph application permission | Used for |
| - | - |
| `LicenseAssignment.ReadWrite.All` | Removing and putting back a direct license |
| `GroupMember.ReadWrite.All` | Removing and putting back the group membership that gave a license |

A tenant that consented before December 2026 lists these applications under **Enterprise applications** by their former names, **Fortytwo Licensing (read)** and **Fortytwo Licensing (reclaim)**. They are the same applications, so there is nothing to consent to again.

### Assign the roles

Give administrators **Licensing - administrator** or **Licensing - reader** on the **Fortytwo Universe** enterprise application, as described in [Permissions](../get-started/permissions/index.md).

### Check Entra ID P1 and usage reports

Sign-in evidence needs Entra ID P1 in your tenant. Microsoft 365 usage reports hide user names by default: turn off **Display concealed user, group, and site names in all reports** in the Microsoft 365 admin center under **Settings → Org settings → Reports**, or nobody counts as using Exchange, OneDrive, SharePoint, Teams, Viva Engage or Copilot.

::::

A collector that is missing a consent or a permission is shown as **Refused** under [Runs](#runs), with what an Entra ID administrator has to consent to.

## Words used here

- **Product**: anything that can be held. A **Microsoft subscription** (read from Entra ID), an **enterprise application** you track, or an **external product** you upload a seat list for.
- **Holder**: a person who holds a product, directly or through a group.
- **Evidence of use**: what counts as using a product. Activity in a Microsoft 365 workload, a sign-in to an application, any sign-in, or the last activity in a seat list. A holder with none of it within the period is **idle**.
- **Policy**: finds idle holders of one product, and reports them, warns them, or removes the license.
- **Warning**: what a policy gives an idle holder. A case here and a notice at the top of the holder's **My licenses**. Licensing sends no message itself; [Cases](#cases) says how a warning reaches a mailbox or Teams.
- **Case**: one warning a policy gave one person, and what became of it.

## Getting started

::::steps

### Turn on collection

Turn on **Collect from Entra ID** under **Settings**. Microsoft subscriptions appear after the first directory collection.

### Price the products

Give each product a price (**Products → Import prices**, or on the product), so the overview can say what idle licenses cost.

### Choose what to follow

Track the enterprise applications and add the external products you want to follow.

### Preview a report policy

Create a policy from the built-in **Report idle licenses** template, and look at its **Preview** before anyone is warned.

### Decide how warnings reach people

Licensing sends no message itself: someone with a Workflows role creates a [workflow](../events/index.md) under **Administration → Workflows** that runs on the Licensing event **License holder warned** and sends an [email](../events/actions/email.md), a [Teams message](../events/actions/teams.md) or calls a [webhook](../events/actions/webhook.md). Without one, a warning shows only on the holder's **My licenses**.

### Warn, then reclaim

When the preview looks right, move the policy to **Notify**, and to **Reclaim** once you trust it.
::::

## Overview

![The licensing overview with spend, idle spend and use per product.](media/licensing-tour-overview.png)

The **Overview** tab totals what you spend a month, how much of it goes to holders who have not used their license in the last 30 days, and what unassigned seats cost. Below that, **Where the monthly spend goes** shows that split as one bar, **How licenses are used** shows every license held by kind of use, and **Most spent on idle holders** ranks the products whose idle holders cost the most. **Use per product** splits each product's holders by use, with a bar per product, and **Upcoming renewals** lists subscriptions and contracts that renew in the next 90 days.

A product without a price counts toward no cost, so **Products without a price** says how many totals are short. Prices in another currency than the one chosen under **Settings** are totalled separately.

If the overview says **Usage reports hide user names**, nobody counts as using Exchange, OneDrive, SharePoint, Teams, Viva Engage or Copilot until that is turned off in the Microsoft 365 admin center. The warning says where.

## Products

![The products list with holders, seats, cost and renewal.](media/licensing-tour-products.png)

**Products** lists every product with its holders, seats bought, unassigned seats, cost per month, where the price came from and when it renews. Search narrows the list; select a product to open it. Above the list, **Highest monthly cost** shows the products that cost the most in the currency most of them are priced in, and **Seats bought** how many seats are assigned and how many are not, across every product whose seats are known. Each row's seat use draws the same split.

- **Track an application**: follow an enterprise application that signs in through Entra ID. Give its application (client) id, found on the application's overview in Entra ID. Its holders come from its app role assignments, and its use from sign-ins.
- **Add an external product**: a product outside Entra ID, such as a SaaS subscription. Name the applications whose sign-ins show it is used, or leave them out when the seat list's last activity says so.
- **Import prices**: upload a Partner Center reconciliation CSV, or a simple file with the columns `product`, `price` and `currency`. `product` is a SKU part number, SKU id, product id or name; use `flatPerYear` instead of `price` for a flat contract. An imported price replaces one from an earlier file, never one set by hand. Lines that could not be used are listed with the reason.

```csv
product,price,currency
SPE_E5,570,NOK
Microsoft 365 Copilot,336,NOK
```

### A product

![A product with its price, contract and evidence of use.](media/licensing-product.png)

Each card on a product saves on its own.

- **Details**: the name shown here and in warnings. Entra ID is not changed.
- **Price**: per seat per month, or a flat amount per year, in a three-letter currency such as NOK or EUR. **Remove the price** takes it out of every total.
- **Contract**: seats bought (when Entra ID does not say), the renewal date, an owner and notes. A renewal reminder is published 90, 60 and 30 days before.
- **Evidence of use**: what counts as using the product. By default a Microsoft subscription is judged on the workloads in its service plans, and an application on its own sign-ins. Choose workloads, sign-ins to named applications, or **Any successful sign-in** (needs Entra ID P1). **Reset to the default** goes back.
- **Reclaim through a joinable collection**: when a [joinable collection](../collections/index.md) gives this license, reclaiming takes the holder out of that collection, and [Group Link](../collections/plandesign/group-link-entraid.md) then takes them out of its group. A holder outside the collection is handled by the policy's group rules. Not offered for an external product.
- **Seat list**: external products only. Upload a CSV with a `user` column (user principal name or email) and, optionally, `lastActivity`, `lastLogin` or `lastUsed`. Each upload replaces the list before it; users Entra ID does not know are listed as problems.
- **Policies for this product**: the policies that cover it, with **New policy** to start one for it.
- **Holders**: everyone who holds the product and when they last used it. Change the **Active window in days** or narrow it to a collection and press **Show**. A holder shows as **Unknown** rather than **Never used** while the usage history is shorter than the window. The bar above the list counts each kind of use; select one to list only those holders.

![The holders of a product, with their use, last use and how the license was assigned.](media/licensing-tour-product-holders.png)

A Microsoft subscription can only be deleted once the tenant no longer has it. Delete a product's policies before the product.

## Policies

![A policy with its mode, collections and day counts.](media/licensing-tour-policies.png)

**Policies** lists the policies with their product, mode, idle period and what the last run did. **New policy** opens a new one. Under **Start from a template**, pick a template to fill in the form, or **Start blank**.

A policy has three parts.

- **Policy**: a name, the product (chosen once: a policy's cases belong to it, so another product needs a new policy), the mode and whether it is on. Turning a policy off cancels its open warnings.

    ![The Policy part: name, product, mode and on.](media/licensing-tour-policy-1.png)

- **Who it covers**: an optional **scope collection** (only its members are covered) and **exemption collection** (its members are never warned). They must differ.

    ![The Who it covers part: scope and exemption collections.](media/licensing-tour-policy-2.png)

- **When**: the days a holder may be idle (7 to 730), the warning period before removal (0 to 90), the minimum account age (0 to 365, younger accounts are never warned), how long **Keep** lasts (1 to 365), the most removals in one run (1 to 1000), and whether a license that comes from a group may be removed by taking the holder out of that group.

    ![The When part: the day counts of a policy.](media/licensing-tour-policy-3.png)

The three modes:

| Mode | What happens |
| --- | --- |
| **Report** | Shows who would be warned. Nothing is changed and nobody is told. |
| **Notify** | Warns idle holders. No license is removed. |
| **Reclaim** | Warns, then removes the license when the warning period is over, unless someone presses **Keep**. |

Only one policy per product can be in Notify or Reclaim at a time, so the same license is never warned about twice. Report policies are not limited.

Policies run once a day. **Preview**, on a saved policy, shows what the next run would do (who will be warned, reclaimed, blocked or left alone, and why) without changing anything. If the usage history is still shorter than the idle period, the preview says from which date anyone can count as idle.

Under the form, **Last run** says when the policy ran and how many holders it warned, reclaimed and blocked, and whether it stopped at its removal limit. **Cases** lists every case the policy has opened.

### Templates

**Templates**, on the **Policies** tab, are ready-made settings for a new policy: everything a policy has except the product.

| Built-in template | Mode | Idle after | Warning | Minimum account age | Keep | Most removals per run |
| --- | --- | --- | --- | --- | --- | --- |
| **Report idle licenses** | Report | 60 | 7 | 30 | 90 | 25 |
| **Warn idle users** | Notify | 60 | 14 | 30 | 90 | 25 |
| **Reclaim after a warning** | Reclaim | 90 | 14 | 30 | 90 | 25 |
| **Reclaim cautiously** | Reclaim | 180 | 30 | 90 | 180 | 10 |

- **Use for a new policy** opens a new policy filled in from the template. You choose the product and can still change everything else; the policy is checked like any other.
- A built-in template cannot be changed. **Copy as my own** makes an editable copy.
- **New template** starts your own, and **Save as template** on a saved policy turns its settings into one.
- Changing or deleting a template does not change the policies already started from it.

### What is never removed

- A license from a dynamic, synchronized, role-assignable, Microsoft 365 or mail-enabled group, or from a group that gives other licenses too.
- A license from a group, unless the policy allows group removal.
- A direct application assignment, and a seat on an external product: those are removed in Entra ID or the vendor's portal.
- Anything, until **Allow reclaiming licenses** is on under **Settings** and the Fortytwo Universe - Licensing - Reclaim application is consented in your tenant.

These become **Blocked** cases with the reason, so nothing is skipped silently. Shared, room and equipment mailboxes are never warned, and a disabled account gets no warning period.

### Nobody is called idle on old evidence

If any evidence a product relies on is not current (a collector stopped, consent lapsed, the tenant has no Entra ID P1, or usage reports hide names), the policy does nothing that run, and its last run says why. **Runs → Evidence and collectors** shows how current each source is.

## Cases

![The cases list with states and Keep, Restore and Close case.](media/licensing-tour-cases.png)

**Cases** lists every warning, filtered by state and policy and searchable. Select a person to see all their licenses and cases.

| State | Means |
| --- | --- |
| **Warned** | The holder has a warning on **My licenses**, and the warning was published for a workflow to pass on. **Will be removed** or **Warning only** says whether the license goes when the period is over. |
| **Kept** | Someone pressed **Keep**. The holder is not warned again until the keep period is over. |
| **Removing** | The license is being removed right now. |
| **Reclaimed** | The license was removed. The details say how: the direct license, the groups that gave it, or the joinable collection. |
| **Blocked** | It could not be removed safely. The details say why. |
| **Restored** | An administrator put it back. |
| **Cancelled** | The warning was withdrawn: the holder used it again, left the scope, lost the license, or the policy was turned off. |

The actions follow the state, and each asks first:

- **Keep**: on a warned or removing case. The holder keeps the license for the policy's keep period.
- **Restore**: on a reclaimed case, or a kept one marked **Not put back** because the license could not be returned. It puts back exactly what was removed: the license, the group memberships or the collection membership.
- **Close case**: on a blocked or cancelled case, on a kept case once its keep period is over, and on a restored case once the policy's keep period has passed since the license was put back. The case is deleted and the next run looks at the holder afresh. Until then a kept or restored case has no action, because closing it would forget that the holder keeps the license.

Licensing sends no email or Teams message itself. Every warning, keep, removal and block is published as an event, with the holder, their manager and the removal date, and is kept in the [audit log](../auditlog/index.md). A message reaches people only when a workflow delivers it: under **Administration → Workflows**, a workflow with the trigger **When a Licensing event happens** and the event **License holder warned** sends an [email](../events/actions/email.md) or a [Teams message](../events/actions/teams.md), or calls a [webhook](../events/actions/webhook.md), for example a Logic App. Without such a workflow, a warning shows only on the holder's **My licenses**. The event carries a link to that page, where the holder presses **Keep**.

## Findings

![Findings with overlapping licenses and cheaper licenses that would do.](media/licensing-findings.png)

**Findings** points at money that needs no policy:

- **Overlapping licenses**: people who hold a product another of their products already includes.
- **Cheaper licenses would do**: people whose use is covered by a cheaper product, with the possible saving per month.
- **Disabled accounts**: people who are disabled in Entra ID but still hold a license, with every license they hold and since when they have been disabled. **Disabled accounts holding licenses** on the overview opens this list.

## A person

![A person's licenses with their use, how they were assigned and their cost.](media/licensing-tour-user-licenses.png)

From a case, a finding or a product's holders, select a person to see every license they hold, how it is assigned, when they last used it, and their cases. Prices are always shown here. When the person has a Universe ID and you can read IAM Core, **Universe ID** opens them in Identity Explorer.

## Runs

**Evidence and collectors**, at the top of **Runs**, shows when each source's history starts and when it was last read, and each collector's last run: **Succeeded**, **Failed** or **Refused** (the tenant said no, for example without consent or Entra ID P1), with a link to the run in progress when there is one. **Run now**, on each collector that runs on a schedule, asks for a run; it starts within 15 minutes. Select a collector to see only its runs.

Below it, **Runs** lists every time Licensing collected from Entra ID, imported a file or applied its policies, newest first. Filter by **Job**, **State** and **Started by**: the schedule, someone who pressed **Run now**, or an upload.

Open a run to see what it did:

- **Steps**: each step with its outcome, how long it took and its counts. While a run is in progress, the page updates by itself.
- **What changed**: the events the run recorded, such as licenses assigned or removed and holders who went idle, grouped by kind. Each group shows the first events, with **Show more**. Reading them needs an Events role; without one you see the counts only.
- A job's first successful run **records the starting point**: everything it read is where later runs begin, so it has no change events.
- A failed or refused run can be acknowledged with **Acknowledge**, which also acknowledges that job's earlier failures since it last succeeded.

Runs are kept for 90 days.

The jobs menu at the top of every page has a **Licensing** section for anyone who can see Licensing. It shows what is **Running**, what **Finished recently** and what has **Failed** until it is acknowledged, with **All runs** to open this tab.

## Settings

![The licensing settings with collection and reclaiming.](media/licensing-settings.png)

- **Currency**: the currency the overview totals in.
- **Collect from Entra ID**: turned off, nothing is read and nothing new is learned about use.
- **Show My licenses to users**: lets people see the licenses they hold on **My licenses** and on their profile. Off by default. Turned off, a person sees only a license that is about to be removed from them, so they can still keep it, and **My licenses** is otherwise not in their menu.
- **Show license prices to users**: lets people see what each of their licenses costs on **My licenses**. Off by default, since negotiated prices are often confidential.
- **Show group names to users**: lets people see which groups give them each license on **My licenses**. Off by default, since a group's name can say more than the license does.
- **Allow reclaiming licenses**: lets policies in Reclaim mode remove licenses; it needs collection and a consented Fortytwo Universe - Licensing - Reclaim application. Turned off, every policy only warns, and open warnings that promised a removal are told it will not happen.

Nothing is saved until you press **Save**. **Discard changes** puts the form back.

## What people see

People see their own licenses under **Self-service → My licenses**, and on their profile, once **Show My licenses to users** is turned on under **Settings**. The setting is off by default. While it is off, a person sees only a license that is about to be removed from them, so they can still press **Keep**. See [My licenses](my-licenses.md).
