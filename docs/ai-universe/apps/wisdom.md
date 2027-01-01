---
description: Build rules are the instructions and know-how your teams' AI coding assistants follow while they build apps. Write them once, and every app they apply to receives them.
icon: book-open
---

# Build rules

When developers build apps with AI coding assistants, such as Claude Code, Codex, GitHub Copilot or Cursor, those assistants need to know how your organisation works. Build rules are where you write it.

You write a rule once. Every app it applies to receives it the next time a developer connects.

![Build rules in Administration](/screenshots/ai-universe/wisdom.webp)

## Three layers

| Layer | Written by | What it contains |
|-|-|-|
| **Fortytwo** | Shipped with the platform | Platform rules, which always apply, and starter rules you may change or switch off. |
| **Your organization** | Administrators, under **Administration** > **Build rules** | Rules for all apps, one department, apps with a tag, or apps you choose. |
| **This app** | The app's own team, on the app's **Build rules** tab | Extra rules and know-how for one app, outside locked topics. |

The shared rules come first: Fortytwo rules come before your organisation's rules, which come before the rules for one app. A rule for one app adds to the shared rules and never replaces them. Build rules control how the app is built, not what its AI assistant replies.

## Every rule has three parts

1. **What should the AI do?** The instruction itself, in plain words and Markdown.
2. **When should it use it?** Always, when a task matches, when someone calls for a specialist, or when it is relevant.
3. **Who does it apply to?** All apps, one department, apps with a tag, or apps you choose.

## The Build rules page

Open **Administration** > **Build rules**: *Instructions and know-how the AI tools follow when someone builds an app. Write it once and every app follows it.*

- **Write a rule** writes a rule for your organisation. **Start from an example** lists example rules to adapt.
- **Import** brings in instructions your teams already have: Claude Code skills (`SKILL.md`), agent files, Cursor rules (`.mdc`) or plain Markdown. You review each one before anything is saved.
- **More actions** has **Export**, which saves every rule as `build-rules.md`.
- The tabs **Published**, **Switched off**, **Agent** and **Draft** narrow the list. Filter by layer, or by **May conflict** for rules that may contradict each other.

Each rule's menu has **Edit**, **Copy to organization** and **Share with every app**.

## An app's Build rules tab

Open an app and choose **Build rules**. It lists:

| Section | What it lists |
|-|-|
| **Only for this app** | The app's own rules, each with who added it. **Write a rule** adds one. |
| **Inherited from your organization** | The Fortytwo and organisation rules that apply to this app, each marked with its layer, and **Switched off** where it is. **Change shared rules** opens **Administration** > **Build rules**. |

The app's **Overview** tab also has a box to add one rule for the app.

## From the coding tool

A connected assistant receives the merged rules when it connects (see [Connect your coding assistant](coding-assistant.md)). Some items arrive as a list and are fetched only when needed:

- **Skills** are named sets of steps for a kind of task. The assistant fetches one with `skills_get` when a task matches.
- **Agents** are named specialists, each with its own instructions. The assistant fetches one with `agents_get`.
- **Knowledge** is found by search, not sent up front. `knowledge_search` searches all three layers. `knowledge_add` saves a lesson for this app, under the name of the person who is signed in.

:::tip[Search with keywords]
Search knowledge by keyword, not by question. `designsystem` or `migration` finds the right entries; a full sentence often finds nothing.
:::

These agents are the assistant's specialists while it builds. The AI assistant your people talk to in the app is a different thing, set up on the app's [AI assistant](agents.md) tab.

## Examples

- *Always write user-facing text in Norwegian Bokmål.*
- *Use the designsystem components for every button, form and table.*
- *Never store personal data outside the app's own database.*
- A specialist for writing database migrations, called when a task needs one.
