---
description: Every app has an AI assistant, the AI your people talk to. Switch it on or off, teach it about your organisation, decide what it may do, and try it before anyone else does.
icon: bot
---

# Agents

The AI assistant is the AI your people talk to in an app. It replies to questions using the app's own tools and data, through the platform's AI gateway and its safety rules. Behind it are one or more agents in Microsoft Foundry.

Open the app from **My apps** and choose the **AI assistant** tab.

![The AI assistant tab of an app](/screenshots/ai-universe/app-agent-tab.webp)

## Switch it on or off

The **AI assistant on** switch sits on the *Reply to questions* row under **What it can do**. It switches the AI in this app. Turning it off opens a confirmation: *The app runs without AI until it is turned back on.* While the assistant is being set up, the tab says so.

## Teach it about you

*What it should know about your organization. Write plain sentences.* Write them in **Instructions for the AI assistant** and save. Until the instructions describe your organisation, the assistant replies in general terms.

## What it can do

*Turn on the abilities the app uses.*

| Ability | What it means |
|-|-|
| **Reply to questions** | What the assistant is for. |
| **Tools and data** | Web search, reading files, and the data of this app. **Open** shows each tool, see [Decide what it may do](#decide-what-it-may-do). |
| **Use data from another app** | **Request a connection** opens the App connections page, where an administrator approves it. Only administrators see this row. See [App connections](../control-panel/settings.md#app-connections). |

**Security** states that the assistant follows your organisation's AI safety rules. **See the rules** (shown to administrators) opens [AI and security](../control-panel/ai.md#safety-rules).

## Try it

**Try it** lets you ask the assistant something the way your colleagues would, before you invite anyone. Questions about the app's own data work best.

The **Ask** button at the top of an app built from the platform's templates opens the same conversation. The reply is shown as the agent writes it, word by word, and gets its AI mark when it is complete.

- If the safety rules stop a reply partway, the text shown so far is removed and the app states that the request did not complete.
- If AI is paused for the whole platform while the agent is writing, the text shown so far stays, with a line stating that the reply is incomplete.
- Apps created before streaming was added show the whole reply at once, when it is complete.

### How long a question may run

A question asked in an app may run for up to 220 seconds. In **Try it** the limit is 120 seconds. When a question reaches the limit, the app states that it did not respond in time. Asking again starts a new run; it does not continue the old one.

### Run an agent from the app's server code

A .NET app runs an agent from its own server code, such as an endpoint or a background job that reads meeting transcripts, through `IAgentRuns` in `Fortytwo.AIUniverse.App.Runtime`. The run is sent through the AI gateway with the app's own identity, with no signed-in user and no model key.

```csharp
var result = await agentRuns.RunAsync("meeting-notes", transcript, cancellationToken);
if (result is AgentRunCompleted completed)
{
    Save(completed.Text);
}
```

| Result | When |
|-|-|
| `AgentRunCompleted` | The run ended. `Text` is the reply. |
| `AgentRunPaused` | AI is paused for the platform. No run started, or the run was stopped. |
| `AgentRunRejected` | The gateway rejected the run, for example at the app's call rate limit. |
| `AgentRunUnavailable` | The gateway could not be reached, could not check whether AI is paused, or failed. Running it again starts a new run. |

The input is up to 1,500,000 characters from server code, and up to 16,000 characters from a page in the browser. From server code the request is also at most about 4.5 MB: characters outside ASCII take 2 to 4 bytes each, so a long input in such characters reaches that limit first. The same safety rules, model choice and 220-second limit apply as to a question asked in the app.

## Model and agents

**Model and agents** opens two more rows:

- **Model**: the app's default model, or **Platform default**. **Change** sets it, and the other models the app may use. See [Models](../control-panel/models.md#let-an-app-use-a-new-model).
- **Agents**: every agent in the app. The one every app ships with is marked **Default**. **Open** opens an agent. Its menu has **Open in Microsoft Foundry**.

### Decide what it may do

An opened agent lists *Reply to questions*, which is always on, and every other tool the app can give it, such as reading a list or creating a record, in three groups:

| Group | Means |
|-|-|
| **On now** | The agent can use these today. |
| **You can turn these on** | Ready to use. Switch one on and the agent can use it from the next question. |
| **Needs one more detail first** | Needs something from you before it can be turned on, such as a key or a setting. |

Turning something off takes effect immediately and deletes nothing. You can turn it back on at any time.

### Brief it

**How it behaves** contains two settings:

- **How it talks**: *Its job, in your own words*. Brief it the way you would brief a new colleague:

  > You help the sales team research companies before a meeting. Be brief, and say when you are unsure.

- **How hard it works**: **Quick**, **Balanced** or **Thorough**. Thinking longer gives better replies to hard questions, takes longer and costs more. See [Cost](../governance/cost.md).

Both apply from the next question. Replies already given stay as they were.

### More than one agent

An app can have several agents with different jobs. Choose **Add an agent**, give it a name (lower case letters, numbers and dashes), choose a model from the ones your platform offers, and describe its job.

:::info[Where models come from]
Agents can only use the models an administrator has deployed under [AI and security](../control-panel/ai.md#which-models).
:::
