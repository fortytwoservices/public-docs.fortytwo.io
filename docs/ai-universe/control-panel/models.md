---
description: Add AI models to your platform, declare your organisation for Claude, choose where inference is processed, set the primary model, and let an app use a new one. What each rejection from Azure means.
icon: cpu
---

# Models

Your platform starts with one model, so AI works from the first sign-in. This page is about adding more, and choosing which apps may use them.

Models are managed under **Administration** > **AI and security**, in the section **Which models**. See [AI and security](ai.md).

![Which models, with the deployed models and the organisation declaration](/screenshots/ai-universe/ai-models.webp)

## Capacity of the first model

A new install deploys the first model with 5000K tokens per minute. When your quota for that model in your region, or Azure's maximum for the model, allows less, the install uses the most it allows, and it states the capacity before it deploys. Azure bills this model per token, so a higher capacity costs nothing by itself.

An upgrade does not change the capacity of a model that is already deployed.

### Capacity for Studio

Give the model Studio uses at least 2000K tokens per minute. One change in Studio can use more than 1M tokens a minute. Below 2000K, Azure is likely to throttle Studio, and changes fail.

The control panel shows **Too small for Studio** for a model below 2000K in three places:

- **Administration** > **Coding agents**, in the **Studio** section, for the primary model when Studio is installed. See [Coding agents](studio.md).
- **Administration** > **AI and security**, in the section **Which models**, under **Deploy a model**, for the capacity you enter. See [Add a model](#add-a-model).
- The app's **Model** row, for the app's default model and the other models it may use, when Studio is installed. See [Model and agents](../apps/agents.md#model-and-agents).

An install also shows a warning when the first model gets less than 2000K.

**Choose models available from Foundry**, in the section **Which models**, shows each deployed model with its version and its capacity in thousands of tokens per minute (*K TPM*). To raise the capacity of a deployed model, raise the quota in the Azure portal under **Quotas** > **Azure AI Foundry** if needed, then run:

```bash
az cognitiveservices account deployment create \
  --resource-group <resource group> --name <Foundry account> \
  --deployment-name <model> --model-name <model> --model-version <version> \
  --model-format <format> --sku-name <SKU> --sku-capacity 2000
```

Use the model format and SKU the deployment already has, so that only the capacity changes. `az cognitiveservices account deployment show` with the same resource group, account and deployment name returns both.

## Add a model

**Choose models available from Foundry** lists the models deployed on your Foundry account. **Deploy a model**, under the list, adds one.

::::steps
### Pick a model

The list contains what Azure offers your subscription in your region, under the inference scope in force, with the newest generally available version of each. A line under the box states how many of Azure's entries are shown. A model Azure retires within a year is marked with the date.

Next to each model is the quota you have left for it in your region, such as *40 of 50 left*. **quota unknown** means the quota could not be read. That is not the same as no quota, and the deploy may still succeed.

### Set the capacity

**Capacity (K tokens/min)** is in thousands of tokens per minute. Leave it empty to give the deployment the most capacity your subscription has left for that model in the region, shown in the box.

When the model is meant for apps built in Studio and the capacity is below what Studio needs, the panel shows **Too small for Studio**. Set a higher capacity, or keep that model away from apps that use Studio.

### Deploy

Choose **Deploy**. The model is listed when Azure confirms it.
::::

## Organisation for Claude models

Azure sends three values to Anthropic with every request to a Claude model, and rejects a Claude deployment without them. Other models do not use them. Enter them under **Organisation for Claude models**, below the model list:

- **Legal entity name**
- **Industry**
- **Country**

Choose **Save**. The panel then shows *Declared as* with the three values. Until they are saved, it shows *Nothing is declared yet. A Claude model cannot be deployed until it is.*

The platform leaves these values empty rather than deriving them from your Azure region or resource names.

## Where inference is processed

**Where inference is processed**, under **Where inference runs** on the same page, has three choices:

| Choice | What it means |
|-|-|
| **Global** | Azure may process a prompt in any region it serves the model from. Most models, largest quota. |
| **EU data zone** | Processing stays inside the data zone your Foundry account's region belongs to, the EU Data Boundary for a European region. Fewer models, own quota. |
| **This region only** | Processing stays in the Foundry account's own region. Fewest models, own quota. |

Data at rest is stored the same way under all three.

The choice covers the whole platform: one Foundry account serves every app, so every app moves together. Choosing a scope opens a confirmation, *Process inference in* the chosen scope. It lists how many models the region offers under that scope and states that each deployed model is rewritten in place. **Move to** confirms. Each moved model gets all the capacity your subscription has left for it under the new scope. The choice is recorded, so the next upgrade keeps it.

Before you confirm, the panel shows:

| Message | Meaning |
|-|-|
| **Some deployed models cannot move** | The region offers no variant of these models under the chosen scope. Remove or replace them first. The choice is recorded only when every model moves. |
| **No quota left in this scope** | The scope has its own quota, and it has none left for these models in your region. Ask for more quota first. |
| **Not offered in this region** | The region offers no model under that scope. |
| **Availability could not be checked** | Azure did not return the region's model list. That does not mean the scope is unavailable; Azure checks each model when the change is applied. |

Each model that moves is deployed with all the quota the new scope has left for it. Models that use the same quota split it evenly. The message after the move lists each moved model with its new capacity. When the quota could not be read, a model keeps the capacity it had.

## The primary model, and removing one

The **primary** model is the one used by an app or agent that does not name a model of its own. **Make primary** next to a model sets it, without a redeploy. When the primary model is set in the deployment settings, the list says it is inherited, and **Make primary** overrides it.

**Remove** opens a confirmation. Removing a deployment does not delete the model from Azure's catalogue, so it can be deployed again from the same list. Any app or agent still asking for it starts failing, so move them first.

## When Azure rejects a deploy

The panel shows one of four messages:

| Message | What it means | What to do |
|-|-|-|
| **Not enough capacity in this region** | No room for that model in your region. | Deploy with less capacity, remove a model you no longer use, or raise the quota in the Azure portal under **Quotas** > **Azure AI Foundry**. |
| **The platform is not allowed to deploy models** | The platform may read your Foundry account but not change it. | Ask Fortytwo to grant the role. It cannot be fixed from this page. |
| **This model needs your organisation declared** | A Claude model, and the declaration is missing. | Fill in [Organisation for Claude models](#organisation-for-claude-models), then deploy again. |
| **Azure rejected this deployment** | Any other rejection, shown in Azure's own words. | Read Azure's message. The panel does not classify it further. |

## Let an app use a new model

Open the app, choose the **AI assistant** tab, then **Model and agents**, and **Change** next to **Model** (see [Agents](../apps/agents.md)).

- Choose the app's default model, or **Use the platform default** to follow the primary.
- Under **Other models this app may use**, tick any further models the app may ask for. A call for a model outside its list is rejected.

An agent that names no model of its own uses its app's default.

There are no model aliases: the deployment name is the name an app or agent requests.

## Claude models

A Claude model deployed from the list is used by apps and agents like any other model, and is added to an app the same way. The AI gateway sends a Claude call to the model in Anthropic's own Messages format, after the same checks as every other call: whether AI is paused, the app's permitted models, its call rate and its token limit.

The [safety rules](ai.md#safety-rules) do not apply to Claude. Microsoft Foundry applies no content filter to Claude models, and the AI gateway adds none, so a Claude question or reply is not checked for harmful content. Deploy a Claude model only for apps whose content you accept without that check.

A Claude call may describe only the app's own tools. The gateway rejects a call that requests one of Claude's built-in server tools or a connection to an MCP server, so every tool an agent runs is one the platform governs (see [Agents](../apps/agents.md)).

:::note[Another provider]
To use a provider outside Microsoft Foundry's catalogue, add it as a **connection** in the Foundry project. The **Foundry project** card on [AI and security](ai.md#where-inference-runs) counts the connections, models, agents and tools the project contains.
:::
