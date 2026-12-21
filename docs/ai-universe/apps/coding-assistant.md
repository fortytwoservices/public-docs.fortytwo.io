---
description: Connect Claude Code, Codex, VS Code or Cursor to the platform, so your coding assistant receives the app's build rules. A .NET web portal app connects with a .NET tool, an app created from the earlier Node.js template with pnpm. Signed in with your own account, with no key in the repository.
icon: plug
---

# Connect your coding assistant

When you work on an app in your own coding tool, your assistant connects to the platform over MCP. On connect, it receives the app's [build rules](wisdom.md): Fortytwo's rules, your organisation's, then the app's own. Nothing of that lives in the repository, so it stays current without anyone editing code.

Every app's repository is already set up for this. There is nothing to configure and no key to paste. How you connect depends on the template the app was created from:

- a **.NET web portal** app, which Studio and coding agents create, connects with the .NET tool `aiu-mcp`, see [Connect a .NET web portal app](#connect-a-net-web-portal-app)
- a **Web app** or an **Empty app**, created with the form or earlier from the Node.js template, connects with `pnpm mcp`, see [Connect a Web app or Empty app](#connect-a-web-app-or-empty-app)

## Connect a .NET web portal app

::::steps
### Install the .NET SDK

The app's `global.json` names the SDK version. Install that version from [dotnet.microsoft.com](https://dotnet.microsoft.com/download).

### Restore the tool

In the cloned repository, run once:

```bash
dotnet tool restore
```

This restores `aiu-mcp` from nuget.org. The repository's MCP settings start it with `dotnet tool run aiu-mcp`, which does not install it, so a new clone needs this step before the first connection.

### Start a new session in the repository folder

Claude Code reads `.mcp.json`, Codex `.codex/config.toml`, VS Code `.vscode/mcp.json` and Cursor `.cursor/mcp.json` when a session starts. If you cloned the app from a session that was already running, start a new session in the cloned folder so your tool loads the server.

### Sign in

The tool reads the platform address and the app's id from `.fortytwo/platform.json` and signs in as you. With the Azure CLI, run `az login --tenant <tenant id>` first and the sign-in is silent. Without the Azure CLI, the tool prints a sign-in code: open the address it shows in a browser and enter the code.
::::

On connect, the platform sends a short brief. The repository's `AGENTS.md` tells your assistant to call `guidance_get` before it writes or changes code, and to follow what it returns. It then uses `skills_get`, `agents_get` and `knowledge_search` as the brief describes, and `knowledge_add` to save a lesson when you agree.

To check the connection from a terminal:

```bash
dotnet tool run aiu-mcp check
```

If the tools are missing in your assistant, run `dotnet tool restore` and the check above, and start a new session.

## Connect a Web app or Empty app

A Web app or Empty app is an app created from the earlier Node.js template.

::::steps
### Sign in to Azure

```bash
az login
```

The connection uses your own Azure sign-in. The [Azure CLI](https://learn.microsoft.com/cli/azure/install-azure-cli) is required, and there is no key to use instead.

### Have a role on the app

You need a role on the app's [Access](people.md) tab. Your role selects which build rules you receive.

### Open the repository in your tool

Claude Code, Codex and Cursor read `.mcp.json`. VS Code reads `.vscode/mcp.json`. Both start the same small local process, `pnpm mcp`, which signs in with your Azure sign-in and forwards each request to the platform with a short-lived token.
::::

To check the connection from a terminal:

```bash
pnpm mcp:check
```

## What your assistant can do

In a Web app or an Empty app:

| Tool | Who gets it | What it does |
|-|-|-|
| `skills_list`, `skills_get` | Everyone with a role on the app | List and fetch skills: named sets of steps for a kind of task. |
| `agents_list`, `agents_get` | Everyone with a role on the app | List and fetch specialists, each with its own instructions. |
| `knowledge_search`, `knowledge_add` | Everyone with a role on the app | Search what your organisation and team have written down, and save a lesson for this app. |
| `galaxy_status` | **Can help build it** and **Runs it** | The app's state and the version that is running. |
| `galaxy_releases` | **Can help build it** and **Runs it** | Recent releases, and whether each one went live. |
| `galaxy_deploy_status` | **Can help build it** and **Runs it** | The latest deploy run, and whether the new version is running. |
| `galaxy_logs` | **Can help build it** and **Runs it** | Recent logs, with tokens, passwords and keys hidden. |

The four `galaxy_*` tools answer "did my last release go live, and if not, why?" without opening GitHub or the Azure portal. They only read: nothing here starts a deploy or a rollback, and nothing here calls an AI model.

There is no code generator and no scaffolding command. If a tool offers to run one, it is guessing.

## Use the platform's models in Claude Code

Claude Code can call the platform's Claude deployments instead of a provider account of your own. Each call goes through the platform's API gateway: it is checked against the AI pause, the models the app may call, the app's call rate and its token limit, and the gateway's log records the app and your Entra object ID for every call. There is no key to issue, store or rotate.

You can use it when you are the app's owner, or have **Runs it** or **Can help build it** on its [Access](people.md) tab. A role removed on the Access tab stops your calls within five minutes.

::::steps
### Run the setup script

The **Build** tab of an app created from the earlier Node.js template has the setup script. The [setup script](build.md) on the app's **Build** tab asks *Set up Claude Code to use this platform's models?* after you sign in to Azure. Answer yes, or run the script with `--yes` (`-Yes` on Windows). The step is offered when the app may call at least one Claude deployment.

### Start Claude Code in the repository

The first time Claude Code starts in the folder, it asks whether you trust it. The settings apply only after you accept.
::::

The script writes these settings to `.claude/settings.local.json` in the repository. The file is in `.gitignore`, so it is never committed. To set it up by hand, write the same keys with your own values:

```json
{
  "apiKeyHelper": "az account get-access-token --tenant <tenant ID> --scope api://<platform client ID>/access_as_user --query accessToken --output tsv",
  "env": {
    "ANTHROPIC_BASE_URL": "<gateway URL>/anthropic",
    "ANTHROPIC_CUSTOM_HEADERS": "x-fortytwo-galaxy-id: <app ID>",
    "ANTHROPIC_MODEL": "<Claude deployment name>",
    "ANTHROPIC_DEFAULT_OPUS_MODEL": "<Claude deployment name>",
    "ANTHROPIC_DEFAULT_SONNET_MODEL": "<Claude deployment name>",
    "ANTHROPIC_DEFAULT_HAIKU_MODEL": "<Claude deployment name>"
  }
}
```

The setup script contains the tenant ID, the gateway URL and the app ID. The platform client ID is the `BACKEND_APP_CLIENT_ID` value in the app's `.env`. The deployment name is a Claude deployment the app may call, from its settings page.

Claude Code then signs in with the Azure CLI and sends each call for this app only. To work on another app, run that app's setup script in its own repository.

:::details[Calls are rejected]
- **401**: the Azure sign-in has expired or is for another tenant. Run `az login --tenant <tenant ID>`.
- **403, no role on this platform**: you were given a role recently. Run `az logout`, then `az login`, to get a token that contains it.
- **403, not the owner, a galaxy-admin or a galaxy-developer**: ask someone who **Runs it** to add you on the [Access](people.md) tab.
- **403, the model is not one the app may call**: choose another deployment, or ask an administrator to allow it on the app's settings page.
- **Claude Code still uses your own account**: `ANTHROPIC_API_KEY`, `ANTHROPIC_AUTH_TOKEN`, `CLAUDE_CODE_USE_BEDROCK`, `CLAUDE_CODE_USE_VERTEX` and `CLAUDE_CODE_USE_FOUNDRY` take precedence over these settings, in your shell, in `~/.claude/settings.json` or in the repository's `.claude/settings.json`. The setup script lists each one it finds. Remove them.
:::

:::details[Your network must be allowed]
The API gateway accepts calls only from the address ranges in the deployment's network access rule. Calls from a network outside those ranges are rejected before they reach a model. Ask the platform's administrator to add your network.
:::

Only Claude Code's command line is supported. The Claude Code extension for VS Code, and tools that take only a fixed key, are not.

## When it does not connect

The process writes the reason to its error output, so a refusal such as *you hold no role on this app* shows up as an error, not as tools that quietly fail to appear. Almost always it is one of two things:

- you are not signed in: run `az login`
- you have no role on the app: ask someone who **Runs it** to add you on the [Access](people.md) tab

:::details[VS Code asks for a client ID]
If you are not signed in, VS Code sees the refusal, assumes the server wants OAuth, and asks whether to *proceed by manually providing a client registration (client ID)*. Answer **no**: no client ID will help. Run `az login`, check your role, then restart the server from **MCP: List Servers** in the Command Palette.
:::

:::details["Dynamic Client Registration rejected"]
Some clients report:

```text
Dynamic Client Registration rejected (HTTP 404): { "message": "Resource not found" }
```

The message names the wrong thing. There is no client to register, on purpose: the platform does not offer that sign-in flow. The cause is the same as above. Sign in with `az login`, and check that you have a role on the app.
:::
