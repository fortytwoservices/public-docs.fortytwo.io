---
description: Workflows in Fortytwo Universe start when an event occurs, and send webhooks, Teams messages, Slack messages, emails and SMS with values from the event and from the objects connected to it.
---

# Events

There are plenty of events being issued by the different Fortytwo Universe services, where you can create workflows that starts when the events occur:

![alt text](media/image-7.png)

## Workflow steps

The following workflow steps are available:

| | |
| - | - |
| [Webhook](./actions/webhook.md) | Starts a LogicApp, Function app, Lambda, etc. |
| [Teams message](./actions/teams.md) | Sends a message in Microsoft Teams to a person, a channel or both, through the Fortytwo Universe app |
| [Slack message](./actions/slack.md) | Sends a message in Slack to a channel, to people or both, in a workspace you have connected |
| [Email](./actions/email.md) | Sends an email from a mailbox in your own Microsoft 365, to typed addresses or to the people the event is about |
| [SMS](./actions/sms.md) | Sends an SMS through the account you have at Twilio, LINK Mobility, Sveve or PSWinCom, to typed numbers or to the people the event is about |

Every step can have [conditions](./conditions.md), so it runs only when a value from the event is empty, is not empty, or is one of the values you list.

Fortytwo Universe do not provide a full generic workflow builder, as we instead recommend invoking LogicApps through a Webhook.

## Values connected to the member

A workflow that starts on collection membership, **When a member joins**, **When a member leaves**, **When a member joins or leaves** or **When a request to join changes**, can use more than the member itself. It can also use the values of the objects connected to the member in IAM Core: the member's relationship, its org unit, its manager and the org unit's manager. You can put them in a message, test them in a [condition](./conditions.md), and send a [Teams message](./actions/teams.md) to the people among them.

This works for collections of identities and collections of relationships (see [object types](../collections/index.md)).

### Which objects

Every value is named by a prefix for the object, followed by the name of the value, for example `{{MemberManagerEmail}}`.

| Prefix | Collection of identities | Collection of relationships | Values of |
|-|-|-|-|
| `Member` | The identity itself | The relationship itself | A person, or a relationship |
| `MemberIdentity` | Not offered, it is `Member` | The identity that holds the relationship | A person |
| `MemberRelationship` | The identity's [primary relationship](../iam-core/primary-releationship.md) | Not offered, it is `Member` | A relationship |
| `MemberOrgUnit` | The org unit of the primary relationship | The org unit of the relationship | An org unit |
| `MemberManager` | The manager of the primary relationship | The manager of the relationship | A person |
| `MemberOrgUnitManager` | The manager of the primary relationship's org unit | The manager of the relationship's org unit | A person |

When a workflow listens to collections of both kinds, only the prefixes they have in common are offered: `MemberOrgUnit`, `MemberManager` and `MemberOrgUnitManager`.

### Which values

| Kind | Values |
|-|-|
| Person | `DisplayName`, `FirstName`, `LastName`, `Email`, `UserPrincipalName`, `EntraObjectId`, `Mobile`, `PrivateMobile` and `Id`, the person's Universe ID |
| Relationship | `Id`, `DisplayName`, `Title`, `Type`, `SubType`, `EmployeeId`, `PositionCode`, `Category`, `OfficeLocation`, `EmploymentPercentage`, `CostCenters`, `StartDate`, `EndDate` |
| Org unit | `Id`, `DisplayName`, `ShortName`, `Type`, `SubType`, `Email`, `ExternalId`, `CostCenters`, `BusinessPhone`, `Address`, `PostalCode`, `City`, `Country`, `CountryCode`, `LegalIdentifier` |

The `Member` prefix has no `Id`, because the event already carries the member's id as `MemberId`. On a relationship it has no `DisplayName` either: a collection built from a rule already names the member in `MemberDisplayName`, which holds the relationship's title.

- `StartDate` and `EndDate` are written as `2026-08-31`.
- `EmploymentPercentage` is a number with a full stop as decimal separator, such as `80` or `62.5`.
- `CostCenters` is a list. A message writes it as `4100, 4200`, and a condition tests each item.

`MemberIdentityId`, `MemberManagerId` and `MemberOrgUnitManagerId` hold Universe IDs, so a Teams message can be sent to the person they name.

### When something is missing

- **A link that is not there**, such as an identity without a primary relationship, a relationship without an org unit or an org unit without a manager, gives empty values. A message gets empty text in their place, a recipient taken from them is left out and named in the workflow run's outcome, and a condition sees them as empty.
- **Deleted objects are still read.** A member who left because their relationship ended, or who left the organization, can still be named, with their org unit and manager. An object that is gone for good, because an administrator disconnected it, cannot be read: an action that needs it fails, and the workflow run's outcome names it.
- **A relationship that moved** to another org unit gives the values of the org unit it is in now, not the one it was in when the event happened.

The values are read from IAM Core when the action runs, and only those the action uses.

### Examples

**Tell the manager when someone leaves a job.** Choose **When a member leaves** and a collection of relationships, for example everyone with a position in Sales. Add **Send email** to `{{MemberManagerEmail}}`, with a message such as:

```text
{{MemberIdentityDisplayName}} no longer holds the position {{MemberTitle}} in {{MemberOrgUnitDisplayName}}. It ended {{MemberEndDate}}.
```

The manager is read even when the relationship has ended. Give the action the condition `MemberManagerEmail` **is not empty**, so nothing is sent for a relationship without a manager.

**Act only for one org unit.** On a collection of identities, give a step the condition `MemberOrgUnitDisplayName` **is one of** `Finance`, `Payroll`. The step runs only for members whose primary relationship is in one of those org units.
