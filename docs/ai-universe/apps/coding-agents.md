---
description: Coding agents such as AI Universe Studio list, read and create hosted apps, and read the organisation's Wisdom and brand, with the signed-in person's own Entra token and the person's own roles.
icon: terminal
---

# Hosted apps for coding agents

A coding agent, such as AI Universe Studio or a coding tool on a developer's machine, works with the
platform's hosted apps through the hosted apps API at `https://<api host>/hosted-apps/v1`. Every
call is made for one signed-in person, with that person's own token, so the agent sees and changes
only what the person may see and change in the portal.

## Who may call

A call is accepted when its token meets all three conditions:

| Condition | What the platform checks |
|-|-|
| A person's token | A delegated Microsoft Entra token for the platform's API, issued to a signed-in person. A token an application gets as itself is rejected with `delegated-token-required`. |
| The scope `access_as_user` | The token's `scp` claim contains `access_as_user`. Without it the call is rejected with `access-as-user-scope-required`. |
| A coding agent client | The token was issued to AI Universe Studio's application or to the platform's registered client for developer machines. Any other client is rejected with `coding-agent-client-not-allowed`. |

When the platform cannot read its list of coding agent clients, the call returns 503 with
`coding-agent-clients-unknown`. This is not a rejection: retry.

## A person's access to a hosted app

The API returns a person's access to a hosted app as one of three values:

| Access | When |
|-|-|
| `owner` | The person created the hosted app, or was made its owner. |
| `admin` | The person has the app role **galaxy-admin** on the hosted app, directly or through a group. |
| `developer` | The person has the app role **galaxy-developer** on the hosted app, directly or through a group. |

A hosted app the person has none of these on is not listed, and reading it returns 404 with
`hosted-app-not-found`, the same reply as for an id that does not exist. When Microsoft Entra does not
return the person's roles, reading the hosted app returns 503 with `hosted-app-access-unknown`, and
the list counts the hosted app in `accessUnreadable`. A list with `accessUnreadable` above 0 is
incomplete.

## Routes

| Method and path | What it does |
|-|-|
| `GET /hosted-apps/v1` | Lists the hosted apps the person may develop, with the person's access to each. |
| `GET /hosted-apps/v1/{hostedAppId}` | Reads one hosted app: its name, description, address, template, repository name and last provisioning run. |
| `GET /hosted-apps/v1/templates` | Lists the templates a hosted app can be created from. |
| `POST /hosted-apps/v1` | Creates a hosted app owned by the person and starts its provisioning. |

## Create a hosted app

Creating a hosted app from a coding agent follows the same rules as **Create an app** in the portal
(see [Create an app](create-an-app.md)):

- The person has the platform role **universe-admin**, or **galaxy-creator** while the platform
  allows app creators to create apps. Otherwise the call returns 403 with
  `hosted-app-creator-role-required` or `hosted-app-creation-switched-off`.
- Guests, the person named for human oversight, the GitHub connection, the model and the web address
  are checked as in the portal. A rejected check returns `guest-access-rejected`,
  `oversight-person-rejected` or `hosted-app-creation-rejected`, with the portal's text in `detail`.

A created hosted app returns 202 with its `hostedAppId` and the `jobId` of its provisioning. When the
hosted app was created and its provisioning did not start, the reply contains
`provisioning-not-started`, the reason in `detail` and the `hostedAppId`: the hosted app exists, and
its provisioning can be started again.

## Wisdom

A coding agent reads the [Wisdom](wisdom.md) for one hosted app from the guidance API at
`https://<api host>/guidance/v1`, with the same token and the same conditions as the hosted apps
API. With `hostedAppId` in the query string, a route returns Wisdom only when the person's access
to that hosted app is `owner`, `admin` or `developer`: a hosted app that does not exist returns 404
with `hosted-app-not-found`, and a hosted app the person has no development access on returns 403
with `hosted-app-access-denied`.

Without `hostedAppId`, for a first draft before the hosted app exists, the routes return the
Fortytwo layer and the organisation rules that apply to every app, with `"hostedAppId": null`. A
suggestion without `hostedAppId` is accepted only with `tier` `organization`; with `tier`
`hosted-app` it returns 400 with `hosted-app-id-required`.

| Method and path | What it does |
|-|-|
| `GET /guidance/v1?hostedAppId=<id>` | Returns the merged Wisdom document for the hosted app, the same document an assistant connected to the app receives: the Fortytwo layer, your organisation's rules and skills, and the app's own additions. `skills` lists each skill with its name, when it applies and its text. |
| `GET /guidance/v1/knowledge?hostedAppId=<id>&query=<text>` | Searches knowledge in all three layers, as `knowledge_search` does. `query` is required and at most 200 characters. Add `full=true` to return each match's whole text. |
| `POST /guidance/v1/knowledge/suggestions?hostedAppId=<id>` | Suggests a knowledge item. It is saved as a draft under the signed-in person's name, and is not part of the Wisdom document until it is published on the **Wisdom** tab. |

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

When Wisdom cannot be read, the call returns 503 with `guidance-unknown`. The agent should then work
without it and say so, not as if your organisation had none.

## Brand

A coding agent reads your brand for one hosted app from the brand API at
`https://<api host>/brand/v1`, with the same token, the same `hostedAppId` and the same access rules
as the guidance API. Without `hostedAppId` the routes return your organisation's brand with the name
`New app`. The values are the ones an administrator sets under **Settings** > **Branding**
(see [Branding an app](branding.md)).

| Method and path | What it does |
|-|-|
| `GET /brand/v1?hostedAppId=<id>` | Returns the brand values: the hosted app's name, your short name, language and copyright, the primary and accent colors, radius, fonts, the shell layout, the design tokens, and the addresses of the logo and favicon. A value that is not set is `null`. |
| `GET /brand/v1/logo?hostedAppId=<id>` | Returns the logo, with its content type. |
| `GET /brand/v1/favicon?hostedAppId=<id>` | Returns the browser icon, with its content type. |

An image that is not uploaded returns 404 with `brand-image-not-found`. When the brand cannot be
read, the call returns 503 with `brand-unknown` or `brand-image-unknown`; the agent should keep the
template's defaults.
