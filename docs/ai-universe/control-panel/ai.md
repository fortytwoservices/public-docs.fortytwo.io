---
description: Choose which AI models your agents may use, set the safety rules questions and replies pass through, and pause all AI with one switch.
icon: brain
---

# AI and models

The **AI** tab decides which AI your agents may use, and the rules every question and reply passes through.

![The AI tab](/screenshots/ai-universe/ai.webp)

## Models

*The AI your agents may use* lists the models deployed in your Microsoft Foundry. Each model has its own price and speed, and every app can use the models added here.

Until at least one model is added, agents have nothing to run on. To add one, turn on **Technical details** in the account menu (see [First sign-in](../get-started/first-sign-in.md#the-account-menu)) or ask whoever runs the platform.

**Gateway settings** holds the technical side of the AI gateway: the models it serves, token limits and how long records are kept.

To add a model, choose where inference is processed, or set the primary model, see [Models](models.md).

## Safety rules

Every question and reply to a model other than Claude is checked for four kinds of harmful content: hate, violence, sexual content and self-harm. Claude questions and replies are not checked (see [Claude models](models.md#claude-models)). Choose how strict the check is:

| Level | What it blocks |
|-|-|
| **Strict** | Anything mildly harmful and up. Fewest surprises, most false alarms. |
| **Balanced** | Clearly harmful content. What most organisations run. |
| **Relaxed** | Only the severe cases. For teams whose work involves difficult material. |

To set the four kinds to different levels, choose **Set each kind separately**.

The page also counts the replies blocked in the last thirty days. Each one is a question the rules stopped, not a fault.

## Pause all AI

**Pause all AI** is the platform's off switch. While AI is paused:

- agents stop responding in every app
- app tools stop running
- the AI gateway rejects every new model call

A reply an app is already receiving straight from the AI gateway when you pause AI runs to its end. Every call after that is rejected. If the platform cannot update the gateway's pause setting, an app calling the gateway directly can still get replies for up to one minute after you pause.

Nothing is deleted and nothing is changed. You are asked to confirm first.

![Confirming Pause all AI](/screenshots/ai-universe/ai-pause-all-dialog.webp)

While paused, the page shows *AI is paused*. **Turn AI back on** restores everything as it was.

![The AI tab while AI is paused](/screenshots/ai-universe/ai-paused.webp)

:::warning[It applies to every app]
Pausing is meant for incidents, for example if you suspect misuse. It stops AI in every app at once. To stop one app's agent, change that app's [Agents](../apps/agents.md) settings instead.
:::
