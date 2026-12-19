---
description: What AI costs, where it goes, and what it was used for, per day, per app, per model and per department, priced at Azure's list prices.
icon: chart-column
---

# Cost

Open **Administration** > **Cost**, or **Reports** in the account menu: *What AI costs, where it goes, and what it was used for.* **Cost**, **AI Act and compliance** and **Vulnerabilities** are tabs of the same reports, with the same layout: a row of figures, numbered sections, and a note on the sources at the bottom.

![Reports, Cost](/screenshots/ai-universe/reporting-cost.webp)

## The figures

| Figure | What it means |
|-|-|
| **Spent on AI** | Total model spend across every app, over the days shown under it. |
| **Tokens the AI read and wrote** | Tokens used in the last 24 hours. |
| **Average per day** | The spend divided by the finished days rolled up so far. |
| **Apps using AI** | Apps with any cost in the period. |

Usage is collected by the AI gateway, so it covers every app without the apps reporting anything.

## The sections

| Section | What it lists |
|-|-|
| **Per day** | A chart of the spend per day, with the dates it covers. |
| **Where it went** | Apps by cost, with the tokens each used. Each app links to its page. Spend not tied to an app is listed as **The platform itself**. |
| **Models and departments** | **LLM cost & usage** per model from the gateway logs over the last 30 days, and **Spend by department**, which groups the apps by their department. |
| **Agents** | What the agents did in the last 24 hours, and **Agent activity**, from Foundry tracing. |
| **Usage by day, app and model** | The rows the chart and the per-app totals are summed from. **Show every row** opens the table. |

The note at the bottom states that the figures are read from the platform's own Azure telemetry, and links to the Foundry project and the Azure portal.

## Prices

The amounts are in US dollars, priced from Azure's public list price of each model deployed in your Microsoft Foundry, read from Azure's Retail Prices API. Nobody types a price. The prices in use are listed, read-only, under **Administration** > **Environment and code** > **Advanced** > **Reporting and retention** > **Reporting prices** (see [Administration](../control-panel/settings.md#reporting-and-retention)). Negotiated discounts are not included, so your Azure invoice can be lower than the amounts shown.

A model with no Azure list price is priced from the platform's built-in table. When neither has a price, its usage is left out of the amounts, and the page shows *Some usage has no price yet, so the amounts are lower than the real cost.* When Azure's price list cannot be read, the prices from the last successful read are used.

:::note
The chart starts filling in the day after the platform is installed, when the first day has been rolled up. Until then, **Per day** shows *No finished day has been rolled up yet. The chart fills in from tomorrow.*
:::

When the platform's own figures cannot be read, the page shows *None of this could be read* and leaves the figures out rather than showing zero.

## Keeping cost down

- Use **Quick** or **Balanced** under **How hard it works** for agents that do not need deep reasoning. See [Agents](../apps/agents.md#brief-it).
- Set the [token limits](../control-panel/ai.md#token-limits) per app; the page shows what each limit costs at the primary model's price.
- Deploy cheaper models for simple work, see [Models](../control-panel/models.md).
- Check **Where it went** for apps that grow faster than expected.
