---
description: Every app has an agent, the AI your people talk to. Brief it in plain words, decide what it may do, and try it before anyone else does.
icon: bot
---

# Agents

The agent is the AI your people talk to in an app. It answers questions using the app's own tools and data, through the platform's AI gateway and its safety rules.

Open an app from **Apps**, choose **Manage**, then the **Agents** tab: *The AI in this app*.

![The Agents tab of an app](/screenshots/ai-universe/app-agent-tab.webp)

## Decide what it may do

*Reply to questions* is always on. That is what the agent is for. Everything else the app can do, such as reading a list or creating a record, is listed in three groups:

| Group | Means |
|-|-|
| **On now** | The agent can do these today. |
| **You can turn these on** | Ready to use. Switch one on and the agent can use it from the next question. |
| **Needs one more detail first** | Needs something from you before it can be turned on, such as a key or a setting. |

Turning something off takes effect immediately and deletes nothing. You can turn it back on whenever you like.

## Brief it

Under **How it behaves**, describe its job the way you would brief a new colleague on their first day:

> You help the sales team research companies before a meeting. Be brief, and say when you are unsure.

You can also set **How hard it works**: *Quick*, *Balanced* or *Thorough*. Thinking longer gives better answers to hard questions, takes longer and costs more. See [Cost](../governance/cost.md).

Changes apply from the next question. Replies already given stay as they were.

## Try it

The **Try it** panel lets you ask the agent something the way your team would, before you invite anyone. Questions about the app's own data work best.

The **Ask** button at the top of every app page opens the same conversation. The reply is shown as the agent writes it, word by word, and gets its AI mark when it is complete.

- If the safety rules stop a reply partway, the text shown so far is removed and the app says that the request did not complete.
- If AI is paused for the whole platform while the agent is writing, the text shown so far stays, with a line saying the reply is incomplete.
- Apps created before this release show the whole reply at once, when it is complete. Their own code decides when to switch.

### How long a question may run

A question asked in an app may run for up to 220 seconds. In the **Try it** panel the limit is 120 seconds. When a question reaches the limit, the app says it did not respond in time. Asking again starts a new run; it does not continue the old one.

## More than one agent

An app can have several agents with different jobs. Choose **Add an agent**, give it a name (letters, numbers and dashes), choose a model from the ones your platform offers, and describe its job.

:::info[Where models come from]
Agents can only use the models an administrator has made available on the control panel's [AI](../control-panel/ai.md) page.
:::
