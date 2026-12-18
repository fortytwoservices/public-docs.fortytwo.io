---
description: AI and security lists where inference runs, which models the platform calls, and the checks every call passes. Pause all AI with one switch, and set the safety rules and the token limits per app.
icon: brain
---

# AI and security

Open **Administration** > **AI and security**. The page lists *where AI inference runs, which models the platform calls, and the rules every call passes through on the way*.

![AI and security, with the pause switch and the inference path](/screenshots/ai-universe/ai.webp)

From top to bottom the page shows:

| Part | What it contains |
|-|-|
| The pause switch | Whether AI is on, and **Pause all AI**. See [Pause all AI](#pause-all-ai). |
| The inference path | How a call from an app reaches a model, in four steps. See [The inference path](#the-inference-path). |
| **Where inference runs** | The area a prompt is processed in, and the Foundry project. |
| **Which models** | The model deployments, and the organisation declaration for Claude models. |
| **How every call is checked** | The AI gateway status, the safety rules and the token limits. |
| **Records** | How long the record of each tool call is kept. |

## Pause all AI

The card at the top shows **On** with *AI is on*, or **Paused** with *AI is paused*. **Pause all AI** is the platform's off switch. While AI is paused:

- agents stop responding through the platform in every app
- app tools stop running
- the AI gateway rejects every new model call

A reply an app is already receiving straight from the AI gateway when you pause AI runs to its end. Every call after that is rejected. When the platform cannot update the gateway's pause setting, an app that calls the gateway directly can still get replies for up to one minute after you pause, and the card shows a warning with **Check again**.

**Pause all AI** opens a confirmation, *Pause AI for everyone?*. Nothing is deleted and nothing is changed.

![Confirming Pause all AI](/screenshots/ai-universe/ai-pause-all-dialog.webp)

While AI is paused, **Turn AI back on** restores everything as it was.

![AI and security while AI is paused](/screenshots/ai-universe/ai-paused.webp)

:::warning[It applies to every app]
Pausing is meant for incidents, for example when you suspect misuse. It stops AI in every app at once. To stop the AI in one app, switch off **AI assistant on** on that app's [AI assistant](../apps/agents.md) tab instead.
:::

## The inference path

Under the pause switch, *How a call from an app reaches a model* lists four steps. Each step links to the list or the section it counts.

| Step | Value | Caption |
|-|-|-|
| **Called by** | The number of apps. | The number of Foundry agents, and platform add-ons. |
| **Through the AI gateway** | **Open**, **Paused** or **Not set up**. | The gateway's address, and whether its guardrails are in sync. |
| **Processed in** | **Global**, **EU data zone**, **Region** with its name, **Mixed areas** or **Not set**. | The Foundry account and its Azure region. |
| **By the models** | The number of deployed models. | The primary model, or **No primary model**. |

A step that could not be read shows **Not read**. That is not the same as zero. **Paused** is marked red. **Mixed areas**, a gateway whose guardrails drifted or could not be read, and zero models are marked amber.

## Where inference runs

*The apps and their data stay in your Azure. A prompt is processed by Foundry inside the area chosen here, which applies to every app at once.*

**Where inference is processed** has three choices:

| Choice | What it means |
|-|-|
| **Global** | Prompts may be processed in any Azure region. Most models, largest quota. |
| **EU data zone** | Prompts stay in this region's data zone, the EU in Europe. Fewer models, own quota. |
| **This region only** | Prompts stay in the Foundry account's own region. Fewest models, own quota. |

Choosing another one opens a confirmation, then moves every deployed model onto it and records the choice, so the next upgrade keeps it. See [Models](models.md#where-inference-is-processed) for what the confirmation lists and when a model cannot move.

**Foundry project** lists what the connected Foundry project contains: **Models**, **Connections**, **Agents** and **Tools**, and the project endpoint with a copy button.

## Which models

*The models deployed here are the ones the platform can call. The primary model is used when an app names none. Each app's owner narrows its own list on the app's settings page.*

**Choose models available from Foundry** lists the deployed models, marks the primary one, and has **Make primary**, **Remove** and **Deploy a model**. Under it, **Organisation for Claude models** contains the legal entity, industry and country that a Claude deployment requires. See [Models](models.md).

## How every call is checked

*Every call passes the AI gateway. It applies the safety rules and the token limits per app before a prompt reaches a model.*

### Gateway status

The first card shows **Gateway connected** with the gateway's address, or **Gateway not set up yet**: *The gateway address and key are set during installation.* Under it, one row shows whether the gateway runs the values saved on this page:

| Row | Meaning |
|-|-|
| **Gateway guardrails in sync** | The gateway runs the saved safety rules and token limits. |
| **Gateway guardrails drifted** | The gateway runs other values, for example after a value was changed on the gateway itself. The row lists each value that differs. **Re-apply now** writes the saved values over them. |
| **No gateway guardrail policy** | The deployment has no gateway policy for these values. The values are still saved. |
| **Gateway guardrails could not be read** | The check failed. That is not the same as being in sync. **Re-apply now** writes the saved values. |

### Safety rules

*Every prompt and response is checked for hate, violence, sexual content and self-harm.* Under **How strict should it be?**, choose one level for all four kinds:

| Level | What it blocks |
|-|-|
| **Strict** | Anything mildly harmful and up. Fewest surprises, most false alarms. |
| **Balanced** | Clearly harmful content. What most organisations run. |
| **Mild** | Only the severe cases. For teams whose work involves difficult material. |

**Set each kind separately** sets a block level per kind, from 1 (strictest) to 7 (most permissive). **Back to one simple setting** returns to the three levels.

| Switch | What it does |
|-|-|
| **Block attempts to trick the AI** | Blocks messages written to make the agent ignore its instructions. On is the normal setting. |
| **Check the AI's replies, not just what people ask** | The filter always reads the question. With this on, it also reads the reply. A reply that is shown as it is written is checked while it is written: when the filter stops it, the text shown so far is removed. |

A change is saved at once and applies to every app from the next question. **Usage cap** shows the token quota in force, which you change under [Token limits](#token-limits).

Under the switches, the page shows the number of replies blocked by the safety rules in the last 30 days. When the deployment does not record blocked replies, the page states that; the rules are still in force.

The safety rules do not apply to Claude models. See [Claude models](models.md#claude-models).

### Token limits

**Throughput and spend** sets how many tokens each app may use. Each limit has a slider, a box for the exact number, and the amount in words, such as *500 thousand per minute*.

| Limit | What it does |
|-|-|
| **Token rate limit** | Tokens per minute, per app. Over it, a call is rejected with status 429 and the caller retries. |
| **Token quota** | The spend ceiling, per app, per period: **Per hour**, **Per day**, **Per week**, **Per month** or **Per year**. Over it, a call is rejected with status 403 until the period ends. |

Under each limit, a line shows what that many tokens cost per app at the primary model's Azure list price. The cost is a range: the low end prices every token as prompt, the high end prices every token as reply. For the rate limit, the line counts one hour at the full rate. When the prices could not be read, or Azure lists no price for the primary model, the line says that no cost is shown.

Choose **Save changes** to write both limits to the gateway. To limit the requests of one app, see its **Rate limit** under [App settings](../apps/app-settings.md).

## Records

**Tool-invocation audit retention** sets how long the record of each tool an agent ran is kept.

| Setting | What it does |
|-|-|
| **Retention window (days)** | From 1 to 3650. Records older than this are deleted by a daily sweep. |
| **Legal hold** | Stops the daily sweep, so nothing is deleted. Turn it on when records must be kept for an investigation or a legal matter. Every change is written to the activity log. |

Choose **Save** to apply.
