---
description: Connect Claude Code, Codex, VS Code or Cursor to the platform, so your coding assistant gets the app's Wisdom. A Web app connects with pnpm, a .NET web portal app with a .NET tool. Signed in with your own account, with no key in the repository.
icon: plug
---

# Connect your coding assistant

When you work on an app in your own coding tool, your assistant connects to the platform over MCP. On connect, it receives the app's [Wisdom](wisdom.md): Fortytwo's rules, your organisation's, then the app's own. Nothing of that lives in the repository, so it stays current without anyone editing code.

Every app's repository is already set up for this. There is nothing to configure and no key to paste. How you connect depends on the starter the app was created from:

- a **Web app** or an **Empty app** connects with `pnpm mcp`, see [Connect a Web app or Empty app](#connect-a-web-app-or-empty-app)
- a **.NET web portal** app connects with the .NET tool `aiu-mcp`, see [Connect a .NET web portal app](#connect-a-net-web-portal-app)

## Connect a Web app or Empty app

::::steps
### Sign in to Azure

```bash
az login
```

The connection uses your own Azure sign-in. The [Azure CLI](https://learn.microsoft.com/cli/azure/install-azure-cli) is required, and there is no key to use instead.

### Have a role on the app

You need a role on the app's [People](people.md) tab. Your role decides which Wisdom you receive.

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

## When it does not connect

The process writes the reason to its error output, so a refusal such as *you hold no role on this app* shows up as an error, not as tools that quietly fail to appear. Almost always it is one of two things:

- you are not signed in: run `az login`
- you have no role on the app: ask someone who **Runs it** to add you on the [People](people.md) tab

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
