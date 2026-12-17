---
description: What AI is costing you, where it goes, and what it was spent on, per day and per app.
icon: chart-column
---

# Cost

Open **Reporting** and choose **Cost** to see *what AI is costing you, where it goes, and what it was spent on*.

![Reporting, Cost](/screenshots/ai-universe/reporting-cost.webp)

## What it shows

| Figure | What it means |
|-|-|
| **Spent on AI in the last 30 days** | Total model spend across every app. |
| **Spent on AI in the last day** | Yesterday's spend, with the tokens used. |
| **Spend per day** | A chart from the daily roll-up, priced on the day. |
| **Where it went** | Apps ranked by spend over the same days. Spend that is not tied to an app is shown on its own row. |

Usage is collected by the AI gateway, so it covers every app without the apps having to report anything.

:::note
The chart starts filling in the day after the platform is installed, when the first day has been rolled up. Usage on a model without a price is left out of the totals, and the page says so.
:::

## How usage is priced

Cost is priced in US dollars, from Azure's public list price of each model deployed in your Microsoft Foundry. The platform reads the list prices from Azure every six hours, so nobody types a price. A model with no Azure list price is priced from the platform's built-in table, or not at all. Negotiated discounts are not included, so your Azure invoice can be lower.

If Azure's price list cannot be read, the page uses the prices from the last successful read.

## Keeping cost down

- Use **Quick** or **Balanced** on agents that do not need deep reasoning. See [Agents](../apps/agents.md#brief-it).
- Offer cheaper models for simple work on the [AI](../control-panel/ai.md) page.
- Check **Where it went** for apps that grow faster than expected.
