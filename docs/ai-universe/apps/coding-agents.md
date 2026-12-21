---
description: Coding agents such as AI Universe Studio list, read and create hosted apps, and read the organisation's build rules and brand, with the signed-in person's own Entra token and the person's own roles.
icon: terminal
---

# Hosted apps for coding agents

A coding agent, such as AI Universe Studio or a coding tool on a developer's machine, works with the
platform's hosted apps through the hosted apps API at `https://<api host>/hosted-apps/v1`. Every
call is made for one signed-in person, with that person's own token, so the agent sees and changes
only what the person may see and change in the portal.

## Who may call

A call is accepted when its token meets both conditions:

| Condition | What the platform checks |
|-|-|
| A person's token | A delegated Microsoft Entra token for the platform's API, issued to a signed-in person. A token an application gets as itself is rejected with `delegated-token-required`. |
| The scope `access_as_user` | The token's `scp` claim contains `access_as_user`. Without it the call is rejected with `access-as-user-scope-required`. |

What a call may read or change is decided by the person's roles: on the platform, to create an app,
and on each hosted app, see [A person's access to a hosted app](#a-persons-access-to-a-hosted-app).

## External coding agents

Coding agents on developer machines, such as Claude Code, Codex and Cursor, all sign in through the
one app registration for developer machines. One setting turns them on or off together: external
coding agents. It is off on a new installation and on a deployment that upgrades to this release, so
an administrator turns it on under **Administration** > **Coding agents** before developers can use a
coding agent on their own machine (see [External coding agents](../control-panel/studio.md#external-coding-agents)).
Studio and the portal are not affected by it.

While external coding agents are off:

- the app registration for developer machines is disabled in Microsoft Entra, so Entra issues no
  token to a coding agent on a developer machine. A token issued before it was turned off works until
  it expires, within about one hour.
- `GET /hosted-apps/v1/sign-in` returns 403 with this body:

```json
{
  "error": "external-coding-agents-turned-off",
  "detail": "External coding agents are turned off on this deployment. An admin turns them on in the admin portal, under Coding agents."
}
```

A change of the setting is written to the activity log. Turning it off does not delete the app
registration; turning it on enables it again. Access to each hosted app is still decided by the
person's roles on it.

## Sign in from a developer machine

Every deployment has one app registration for coding agents on developer machines, named
`ai-universe-coding-agents-<portal name>`. It is a public client: it signs in people of the
deployment's own tenant only, with the redirect URI `http://localhost`, and it contains no secret.
It is pre-authorized for the platform API's scope `access_as_user`, so a person who signs in through
it is not asked to consent.

The installer creates it on a new installation, and an upgrade creates it on an installation that
does not have it yet. The platform's own identity creates and owns it, with the Microsoft Graph
permission the platform already has: no new permission and no admin consent are required. When
Microsoft Entra rejects a step, the upgrade continues and the **Upgrade** page lists the admin action
with the exact command to run; the next upgrade creates what is still missing. Uninstalling the
platform deletes the app registration and its service principal.

An administrator finds the three values a coding agent signs in with under **Administration** >
**Coding agents**, **External coding agents**, while the switch is on (see [Coding agents](../control-panel/studio.md#external-coding-agents)).
A coding agent reads them from `GET /hosted-apps/v1/sign-in`, which requires no token:

```json
{
  "tenantId": "<tenant id>",
  "clientId": "<client id of the app registration for developer machines>",
  "scope": "api://<platform API client id>/access_as_user"
}
```

| Status | Body | When |
|-|-|-|
| 200 | the three values above | external coding agents are on, and the app registration exists |
| 403 | `{"error":"external-coding-agents-turned-off","detail":"..."}` | external coding agents are off, see [External coding agents](#external-coding-agents) |
| 404 | `{"error":"coding-agent-sign-in-not-registered"}` | the app registration does not exist yet, for example before the first upgrade that creates it |
| 503 | `{"error":"coding-agent-sign-in-unknown"}` | Microsoft Entra did not return the app registration, or the platform could not read the setting. Retry. |

The route accepts 60 calls a minute from one client address.

The [AI Universe skill](../control-panel/studio.md#the-ai-universe-skill) contains these values and the
requests below, for a coding agent to follow.

:::note[Reach the API from an allowed network]
A developer machine reaches the hosted apps API only from a network the deployment's Application
Gateway allows. From any other network every call, the sign-in route included, is rejected with 403
before it reaches the platform. Ask the platform admin which networks are allowed.
:::

## A person's access to a hosted app

The API returns a person's access to a hosted app as one of three values:

| Access | When |
|-|-|
| `owner` | The person created the hosted app, or was made its owner. |
| `admin` | The person has **Runs it** on the app's [Access](people.md) tab, directly or through a group. |
| `developer` | The person has **Can help build it** on the app's [Access](people.md) tab, directly or through a group. |

A hosted app the person has none of these on is not listed, and reading it returns 404 with
`hosted-app-not-found`, the same reply as for an id that does not exist. When Microsoft Entra does not
return the person's roles, reading the hosted app returns 503 with `hosted-app-access-unknown`, and
the list counts the hosted app in `accessUnreadable`. A list with `accessUnreadable` above 0 is
incomplete.

## Routes

| Method and path | What it does |
|-|-|
| `GET /hosted-apps/v1/sign-in` | Returns the values a coding agent on a developer machine signs in with. It requires no token. |
| `GET /hosted-apps/v1` | Lists the hosted apps the person may develop, with the person's access to each. |
| `GET /hosted-apps/v1/{hostedAppId}` | Reads one hosted app: its name, description, address, template, repository name and last provisioning run. |
| `GET /hosted-apps/v1/templates` | Lists the templates a hosted app can be created from. |
| `GET /hosted-apps/v1/{hostedAppId}/template-version` | Returns the template the hosted app was created from, its version, and the latest published version of that template. See [Template version](#template-version). |
| `POST /hosted-apps/v1` | Creates a hosted app owned by the person and starts its provisioning. |
| `GET /hosted-apps/v1/{hostedAppId}/provisioning` | Streams the steps of the hosted app's provisioning as server-sent events. |
| `POST /hosted-apps/v1/{hostedAppId}/provisioning/retry` | Starts the provisioning of the hosted app again. |
| `POST /hosted-apps/v1/{hostedAppId}/repository-access` | Returns a GitHub token for the hosted app's repository, valid for one hour, with the access `read`, `write` or `publish`. `publish` requires `owner` or `admin`. |
| `GET /hosted-apps/v1/models` | Lists the deployed chat models and the default model. Add `hostedAppId` to the query string for a hosted app that exists; without it, the route lists every deployed chat model, for a draft or a preview, to a person with the platform role **Administrator** or **Builder**. |
| `GET /hosted-apps/v1/{hostedAppId}/compliance-statement` | Returns the hosted app's compliance statement: the AI Act risk, data classification, personal data, who uses it, the human oversight note and the person named for oversight. For `owner`, `admin` and `developer`. |
| `PUT /hosted-apps/v1/{hostedAppId}/compliance-statement` | Replaces the hosted app's compliance statement. The body has the four register fields, `oversightNote` and `oversightBy`, as in creating a hosted app. `owner` or `admin` only. |

[Build from Claude Code or Codex](build.md#from-claude-code-or-codex-without-the-portal) shows these routes in the order a coding agent uses them.

## Create a hosted app

Creating a hosted app from a coding agent follows the same rules as **Create an app** in the portal
(see [Create an app](create-an-app.md)):

- The person has the platform role **Administrator**, or **Builder** while **Builders can create
  apps** is on (see [People and roles](../control-panel/people.md)). Otherwise the call returns 403 with
  `hosted-app-creator-role-required` or `hosted-app-creation-switched-off`.
- Guests, the person named for human oversight, the GitHub connection, the model and the web address
  are checked as in the portal. A rejected check returns `guest-access-rejected`,
  `oversight-person-rejected` or `hosted-app-creation-rejected`, with the portal's text in `detail`.

A request body, with the required fields and a name:

```json
{
  "displayName": "Invoice questions",
  "systemPrompt": "Answers questions about our invoices.",
  "templateId": "dotnet-web-portal",
  "dataClassification": "internal",
  "personalData": "none",
  "intendedUsers": "internal",
  "aiActRisk": "minimal"
}
```

| Field | Required | Value |
|-|-|-|
| `systemPrompt` | yes | What the app should do, at least 1 character. |
| `dataClassification` | yes | `public`, `internal`, `confidential`, `restricted` or `unassessed` |
| `personalData` | yes | `none`, `personal`, `special_category` or `unassessed` |
| `intendedUsers` | yes | `internal`, `external`, `public` or `unassessed` |
| `aiActRisk` | yes | `minimal`, `limited`, `high` or `unassessed` |
| `displayName` | no | At most 120 characters. It names the web address and the repository. |
| `description` | no | Text. |
| `templateId` | no | A template id from `GET /hosted-apps/v1/templates`. Without it, the platform uses the `defaultTemplateId` of that list, which is `dotnet-web-portal`. On a platform version before this change the default is `web-portal`, the earlier Node.js template, so send `dotnet-web-portal`. |
| `model` | no | A chat model deployed on the platform. |
| `department` | no | At most 120 characters. |
| `oversightNote` | no | Who checks the app and how often, at most 2,000 characters. |
| `oversightBy` | no | The directory object id of the person named for human oversight. |

The hosted app is recorded under the tenant of the person's token. A body that breaks a rule returns
400 with `invalid request`: `problems` lists each field that was rejected, and `required` lists every
required field with its type and, for a field with fixed values, the values allowed.

A created hosted app returns 202 with its `hostedAppId` and the `jobId` of its provisioning. When the
hosted app was created and its provisioning did not start, the reply contains
`error` `provisioning-not-started`, a `reason`, a `detail` and the `hostedAppId`: the hosted app exists,
and its provisioning can be started again.

## Template version

`GET /hosted-apps/v1/{hostedAppId}/template-version` returns which version of its template a hosted
app was created from, and the latest version of that template published on NuGet, so a coding agent
can show that a newer template exists. It follows the same access rules as reading the hosted app.

```json
{
  "templateId": "dotnet-web-portal",
  "templateVersion": "<version the app was created from>",
  "currentVersion": "<latest published version>"
}
```

| Field | Value |
|-|-|
| `templateId` | The template the hosted app was created from. |
| `templateVersion` | The template version the hosted app was created from. A hosted app created before this release contains `1.0.0`. |
| `currentVersion` | The latest published version of the template's NuGet package, or `null` when it could not be read, and always for a template that is not a .NET template. |

The route returns 200 whether or not `currentVersion` was read. AI Universe Studio uses it to show a
[notice on a published app's draft](studio.md#a-newer-template).

## Build rules

A coding agent reads the [build rules](wisdom.md) for one hosted app from the guidance API at
`https://<api host>/guidance/v1`, with the same token and the same conditions as the hosted apps
API. With `hostedAppId` in the query string, a route returns build rules only when the person's access
to that hosted app is `owner`, `admin` or `developer`. A hosted app that does not exist, or one the
person has no development access on, returns 404 with `hosted-app-not-found`, the same reply as the
hosted apps API.

Without `hostedAppId`, for a first draft before the hosted app exists, the routes return the
Fortytwo layer and the organisation rules that apply to every app, with `"hostedAppId": null`. They
do so only for a person with the platform role **Administrator** or **Builder**; anyone else
receives 403 with `hosted-app-creator-role-required`. A
suggestion without `hostedAppId` is accepted only with `tier` `organization`; with `tier`
`hosted-app` it returns 400 with `hosted-app-id-required`.

| Method and path | What it does |
|-|-|
| `GET /guidance/v1?hostedAppId=<id>` | Returns the merged build rules document for the hosted app, the same document an assistant connected to the app receives: the Fortytwo layer, your organisation's rules and skills, and the app's own additions. `skills` lists each skill with its name, when it applies and its text. |
| `GET /guidance/v1/knowledge?hostedAppId=<id>&query=<text>` | Searches knowledge in all three layers. `query` is required and at most 200 characters. Add `full=true` to return each match's whole text. |
| `POST /guidance/v1/knowledge/suggestions?hostedAppId=<id>` | Suggests a knowledge item. It is saved as a draft under the signed-in person's name, and is not part of the build rules document until it is published on the **Build rules** tab. |

A suggestion body:

```json
{
  "knowledge": {
    "title": "Invoice dates",
    "body": "Invoices print dates as dd.MM.yyyy.",
    "summary": "The date format on invoices"
  },
  "topics": ["formatting"],
  "tier": "hosted-app"
}
```

- `tier` is `organization` for your organisation's knowledge, or `hosted-app` for this app's
  additions.
- `knowledge.body` is at most 4,000 characters, and the whole body at most 16 KB.
- A suggestion with the title of an existing item returns 200 with `status` `exists`, and nothing is
  saved. A new suggestion returns 201 with its `id` and `status` `pending`.
- Your organisation can lock a topic, so an app cannot add to it: a `hosted-app` suggestion on a
  locked topic returns 409 with `topic-locked`.
- Each person can have at most 50 suggestions waiting for review and send at most 10 an hour.
  Above either limit the call returns 429 with `suggestion-limit-reached` or
  `suggestion-rate-limited`.

When the build rules cannot be read, the call returns 503 with `guidance-unknown`. The agent should then work
without it and say so, not as if your organisation had none.

## Brand

A coding agent reads your brand for one hosted app from the brand API at
`https://<api host>/brand/v1`, with the same token, the same `hostedAppId` and the same access rules
as the guidance API. Without `hostedAppId` the routes return your organisation's brand with the name
`New app`, to a person with the platform role **Administrator** or **Builder**; anyone else receives 403 with
`hosted-app-creator-role-required`. The values are the ones an administrator sets under **Administration** > **Branding**
(see [Branding an app](branding.md)).

| Method and path | What it does |
|-|-|
| `GET /brand/v1?hostedAppId=<id>` | Returns the brand values: the hosted app's name, your short name, language and copyright, the primary and accent colors, radius, fonts, the shell layout, the design tokens, and the addresses of the logo and favicon. A value that is not set is `null`. |
| `GET /brand/v1/logo?hostedAppId=<id>` | Returns the logo, with its content type. |
| `GET /brand/v1/favicon?hostedAppId=<id>` | Returns the browser icon, with its content type. |

An image that is not uploaded returns 404 with `brand-image-not-found`. When the brand cannot be
read, the call returns 503 with `brand-unknown` or `brand-image-unknown`; the agent should keep the
template's defaults.
