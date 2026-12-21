---
description: One deployment per organisation, entirely inside your own Azure subscription. Here is what it is made of and how a question reaches a model.
icon: network
---

# How it works

AI Universe is installed once per organisation, in a subscription you own. It is not a shared cloud service: every part of it, including the models, runs in your tenant.

## The parts

| Part | What it does |
|-|-|
| **Control panel** | Where admins and app owners create apps, choose models, manage people and follow cost. Sign-in is with your own Entra ID. |
| **Apps** | The AI apps your teams use. Each app has its own code repository, its own cloud resources, its own people and its own agent. In the platform's technical pages an app is also called a *galaxy*. |
| **Kernel** | The engine behind the control panel. It creates apps, runs upgrades and calls Entra ID and Azure for the platform. |
| **AI gateway** | Every call to a model goes through it. It holds the only credential for the models, applies the safety rules to every model except Claude and records usage for cost reporting. |
| **Microsoft Foundry** | Hosts the models and agents, in your subscription. |

```mermaid
flowchart LR
    people(["Your people"]) --> apps["Apps"]
    admins(["Admins"]) --> panel["Control panel"]
    panel --> kernel["Kernel"]
    apps --> gateway["AI gateway<br/>safety rules, usage"]
    gateway --> foundry["Microsoft Foundry<br/>models and agents"]
    kernel --> entra["Entra ID"]
    kernel --> azure["Azure"]
    subgraph tenant["Your Azure tenant"]
        apps
        panel
        kernel
        gateway
        foundry
        entra
        azure
    end
```

## What reaches Fortytwo

Only two things cross the boundary of your tenant:

- **Releases.** New versions are copied from Fortytwo's release registry into your deployment's own registry when you upgrade.
- **The licence check.**

Your data, prompts, replies and logs stay in your subscription. Fortytwo cannot sign in to your deployment.

## How an app reaches its users

Each app gets its own address under a domain you choose at install, such as `hr-assistant.ai.yourcompany.com`. All traffic enters through one Application Gateway with a web application firewall. Nothing else in the deployment is reachable from the internet.

People sign in with their normal work account. An app only lets in the people and groups you give access to on that app's [People](apps/people.md) page.

## How a question reaches a model

1. Someone asks an app's agent a question.
2. The app sends it to the AI gateway, never straight to a model. Apps hold no model keys.
3. The gateway checks which app is asking, whether that app may use the model, and the app's call rate and token limit. For every model except Claude, it checks the question against your [safety rules](control-panel/ai.md#safety-rules). It records usage and passes the question to the model. Claude questions and replies are not checked against the safety rules (see [Claude models](control-panel/models.md#claude-models)).
4. The reply comes back through the same rules and is shown to the person as the model writes it. If the rules stop the reply partway, the app removes what it has shown.
5. If the agent needs to look something up, it calls one of the app's own tools. The platform only lets it use the tools you allowed on the [Agents](apps/agents.md) page.

## Reading a reply as it is written

An app asks for the streamed reply by sending `Accept: text/event-stream` with the question. Without that header it receives the whole reply as one JSON response, as before. In an app created from the earlier Node.js template, the galaxy runtime's `streamAgent()` returns the reply this way, and the `readAgentRun` reader in the galaxy kit package reads either form. Each piece of text arrives as it is written, followed by the complete reply with its record id.

## The model APIs of the AI gateway

The AI gateway serves two OpenAI model APIs at the same address:

| API | Path | State |
|-|-|-|
| **Responses** | `POST /responses` | The API to use for OpenAI models. |
| **Chat Completions** | `POST /chat/completions` | Deprecated. It still works, and every reply contains a `Deprecation` header. |

A Responses call passes the same checks as every other model call. Each call contains its whole conversation and its function tools, and nothing is stored in Microsoft Foundry between calls. The gateway rejects a call that refers to something stored (a previous response, a conversation, a stored prompt, a background run or an uploaded file), a call with an input item other than a message, a function call, a function call output or a reasoning item, and a call with a tool that is not a function tool, so every tool runs in the app's own code. To keep a reasoning model's reasoning between turns, request `reasoning.encrypted_content` and send the reasoning items back in the next call.

A .NET web portal app calls no model API itself: its server code runs one of the app's agents, see [Run an agent from the app's server code](apps/agents.md#run-an-agent-from-the-apps-server-code). An app created from the earlier Node.js template calls the Responses API through its inference client (see [Call a model](apps/call-a-model.md)). Move OpenAI calls from `/chat/completions` to `/responses`.
