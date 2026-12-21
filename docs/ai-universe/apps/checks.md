---
description: The checks every pull request in an app's repository runs, whether a person or an AI assistant wrote the change. Build with warnings as errors, tests, complexity, the container image, secret scan, code scan and dependency scan.
icon: shield-check
---

# Checks on every change

An app's repository checks every pull request the same way, whoever wrote the change. The rules hold even when an AI assistant gets them wrong, because a change that breaks one fails its pull request.

There is no pre-commit hook, so nothing stops a local commit. Run the same checks yourself before you push:

```bash
dotnet build -warnaserror && dotnet test
```

This page describes a .NET web portal app, which Studio and coding agents create. For an app created with the form, or earlier from the Node.js template, see [An app created from the earlier Node.js template](#an-app-created-from-the-earlier-nodejs-template).

## What runs

| Workflow | Check | Fails when |
|-|-|-|
| **Quality** | Restore in locked mode | A package differs from the app's `packages.lock.json`. |
| | Build (`dotnet build -warnaserror`) | The code does not compile, an analyzer reports a warning, or a method is too complex. |
| | Tests (`dotnet test`) | A test fails. |
| | Container image | The app's image does not build, or `GET /api/health` on it does not return 200. |
| **Security** | Secret scan | The change adds something that looks like a password, key or token. |
| | Code scan | The change adds a serious security finding. |
| | Dependency scan | A NuGet package the app uses has a known vulnerability. |

Both workflows must pass before a merge. Merging does not deploy: publishing a release does, see [Publishing changes](build.md#publishing-changes).

Findings that remain in a running app show on the control panel's [Vulnerabilities](../governance/vulnerabilities.md) page.

## The rules of an app

### Every AI call goes through the platform

An app references no AI provider package, such as `OpenAI`, `Azure.AI.OpenAI` or `Anthropic`, and the app stores no provider key, so there is nothing to call a provider with. The app's server code runs an agent with `IAgentRuns`, or calls a model with `IModelCalls`, both from `Fortytwo.AIUniverse.App.Runtime`, and every such call goes through the [AI gateway](../governance/security-and-data.md#how-every-ai-call-is-governed), where safety rules apply and usage is recorded. See [Run an agent from the app's server code](agents.md#run-an-agent-from-the-apps-server-code) and [Call a model from an app](call-a-model.md).

The first question to ask of any AI-written change: does this go through the platform?

### The designsystem first

Every page is a server-rendered Razor component built from the components of `Fortytwo.AIUniverse.DesignSystem`. A page contains no inline script and no inline style: the app's content security policy blocks both, so scripts and CSS are files in `src/App/wwwroot`.

If a component you need is missing, ask Fortytwo to add it to the designsystem, so every app gets it, rather than building a one-off.

### Complexity under 10

Every method must keep its cyclomatic complexity under 10. At 10 or above, the build fails. Pull out a named method, return early, or split a long chain of conditions. Do not cut one piece of logic into fragments only to get under the limit.

### Read-only files

The build files, the lock files, the `Dockerfile`, the workflows and the MCP settings are read-only, because the platform replaces them on upgrade: a change one of them requires is a request to Fortytwo. The app's `AGENTS.md` lists them, and the folders a change belongs in: `src/App/Modules`, `src/App/Migrations`, `src/App/Components/Pages` and `tests`.

## An app created from the earlier Node.js template

A Web app or Empty app runs these checks instead:

```bash
pnpm check && pnpm lint && pnpm complexity && pnpm test
```

| Workflow | Check | Fails when |
|-|-|-|
| **Quality** | Type-check (`pnpm check`) | The code does not compile. |
| | Lint (`pnpm lint`) | A rule below is broken. |
| | Tests (`pnpm test`) | A test fails. |
| | Platform guidance pointer | `AGENTS.md`, `CLAUDE.md` or `.mcp.json` no longer sends the assistant to the platform. |
| | Container image | The app's image does not build. |
| **Security** | Secret scan, code scan, dependency scan | As for a .NET web portal app. |

The lint enforces three rules:

- **Every AI call goes through the platform.** AI provider libraries, such as `openai`, `@anthropic-ai/sdk` or `@azure/openai`, cannot be imported in an app.
- **The designsystem first.** Every button, field, badge and dialog comes from the designsystem, `@/shared`. The lint rejects the hand-made versions in the table below. Every such app has a **Designsystem** page that shows each component with its options.
- **Complexity under 15.** At 15 or above, the lint rejects a function. `pnpm complexity` lists the functions between 10 and 14, worst first. It only warns: aim for under 10.

| Not allowed | Use instead |
|-|-|
| `<button>`, `<input>`, `<select>`, `<textarea>` | `Button`, `Input` or `SearchInput`, `Select` or `Combobox`, `Textarea` |
| Status colours such as `bg-emerald-…` or `text-amber-…` | The `success`, `warning`, `danger` and `info` variants of `Badge`, `IconBadge` and `Callout` |
| `confirm()`, `alert()`, `prompt()` | `ConfirmModal`, `showToast(...)`, `Modal` |
| A hand-made spinner | The `UniverseLoader` family |

## When an assistant repeats a mistake

If an AI assistant makes the same mistake twice, the rule is not written down strongly enough. Add it to your organisation's or the app's [build rules](wisdom.md), so every assistant reads it on its next connect.
