---
description: Your AI register, a tamper-evident change log, and an evidence pack for auditors under the EU AI Act.
icon: scale
---

# Compliance

Open **Administration** > **AI Act and compliance**: *The AI register, the change log, and the evidence an auditor requests under the EU AI Act.* It is a tab of the reports, next to **Cost** and **Vulnerabilities**, with the same layout.

![Reports, AI Act and compliance](/screenshots/ai-universe/reporting-compliance.webp)

## The figures

| Figure | What it shows |
|-|-|
| **Change log** | **Intact** with the number of entries, each sealed against the one before, or **Tampering detected** with the entry where the seal breaks. |
| **AI register** | How many apps are fully assessed, out of all apps. |
| **Safety rules** | **On** or **Partly off**, with whether prompt shields and response filtering are on. |
| **Responses stored** | How many months a fingerprint of every response is kept, with **Change in Settings**. |

## AI register

*Each app's assessment under the EU AI Act. An app with missing parts is completed from its settings.*

The table lists every app in one row: **App**, **Missing** (the register parts not answered yet), **Risk**, and **Complete** for an app with missing parts or **Done** for one that is fully assessed. **Complete** opens the app's [Settings](../apps/app-settings.md) tab. A notice above the table counts the apps with missing parts; each takes about a minute.

### Inactive apps

When apps had no AI activity for the number of days set under **Inactive apps** (see [Reporting and retention](../control-panel/settings.md#reporting-and-retention)), a section lists them, with when each was last used and **Open the app**. Activity here means AI use through the platform: an app people use without its AI is still listed.

## Human oversight

Each app's register entry can name one person from your organisation's directory (Microsoft Entra ID) as its human oversight: the person accountable for what the app does. The creator of an app picks this person in the [Create an app](../apps/create-an-app.md) dialog, where it starts as the creator when their sign-in is in the directory, and can add a note on how they review the app. An entry without this person is listed with **Who oversees the responses** under **Missing**.

| What | How it works |
|-|-|
| **Who can be named** | One person, never a group. Naming nobody is also allowed. |
| **Finding someone** | Type at least three characters. A person matches when their name, email or sign-in name begins with what you typed. At most ten matches are shown. |
| **When it is saved** | The person is checked against the directory, and their name and email are stored with the entry. A person the directory does not contain is rejected. |
| **When the directory cannot be read** | Nothing is saved. Try again shortly. |
| **The note** | *How they review it* is optional free text, such as how often they check the app. |

Changing the register answers later under the app's settings keeps the named person.

## Evidence for an auditor

**Evidence pack** puts the register, the change log and its seal check, the guardrail settings, blocked content, model usage and retention into one file, as of the moment you download it.

- **Download printable report** opens the evidence as a page you can print, or save as PDF from the print dialog.
- **Download as JSON** saves the same evidence in full, for tools.

**Register details, change history, content safety and stored responses** opens four more lists:

| List | What it contains |
|-|-|
| **AI system register** | What each app handles, for EU AI Act and data-protection records. |
| **Configuration changes** | What changed on this platform, and who changed it. |
| **Blocked by content safety** | What the filter blocked, by category, in the last 30 days. |
| **Check a response** | Paste a response someone attributes to your AI. When the platform produced it, the list shows when, in which app and by which model. |

## Response records

A fingerprint of every AI response is kept for the number of months set under **Compliance records**, in [Reporting and retention](../control-panel/settings.md#reporting-and-retention).

:::info[What the pack does not contain]
The platform does not store each model call itself. Those are in your AI gateway and Foundry logs, in your own subscription, linked from the [Cost](cost.md) report.
:::
