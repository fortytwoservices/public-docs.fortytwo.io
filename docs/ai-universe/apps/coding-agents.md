---
description: Coding agents such as AI Universe Studio list, read and create hosted apps through the hosted apps API, with the signed-in person's own Entra token and the person's own roles.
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
