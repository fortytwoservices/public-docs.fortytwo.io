# Organization

Many organizations need to manage access for people who do not arrive through their HR system, such as external contractors, temporary workers, students, etc. and some organization do not have an HR system at all. The **Organization** section provides functionality to add and maintain these records, place them in the organizational structure, and manage their relationships. It is part of Identity Universe and works with IAM Core: Organization manages its source records, while IAM Core remains the shared data foundation used by the rest of the platform.

## The records

| Record | What it represents |
| - | - |
| **Source org unit** | An organizational unit, with its place in the hierarchy and optional manager, deputies and additional data. |
| **Source person** | The [person record](./person.md), with properties like firstname, lastname and contact information. The source person object is usually synchronization in [IAM Core](../iam-core/) as a [Core identity](../iam-core/objecttypes/coreidentity.md). |
| **Source relationship** | A [source person's](./person.md) [relationship](./relationship.md) to an [org unit](../iam-core/objecttypes/coreorgunit.md), including its relationship type and start and end dates. A source person can have more than one relationship. |
| **Relationship type** | The rules for a kind of [relationship](./relationship.md): for which [org units](../iam-core/objecttypes/coreorgunit.md) it can be used, which identities are in scope, who may act, what person fields are required, and how dates are validated, etc.. |

The distinction between a [person](./person.md) record and a [relationship](./relationship.md) matters. The [relationship](./relationship.md) hold information about how a [person](./person.md) is connected to an [org unit](../iam-core/objecttypes/coreorgunit.md).

## How it fits with IAM Core

Organization sends its [source org units](./orgunit.md), [source persons](./person.md) and [relationships](./relationship.md) to an IAM Core connector every 10 minutes. The connector and its [sync rules](../iam-core/sync/syncrules.md) determine how those records are matched and represented as [Core objects](../iam-core/objecttypes/common.md). A record in Organization does not by itself define the final Core data; that is the job of the IAM Core configuration.

[Relationship types](./relationshiptype.md) use IAM Core collections to limit the identities and org units that can participate in a workflow. This lets the organization define its workflow rules while relying on the shared identity and organizational data in IAM Core.

## A typical workflow

1. An administrator configures the relationship types and their scope, permitted actors, required person fields and date rules. The corresponding identity and org-unit collections are configured in IAM Core.
2. An authorized user opens an org unit available to them and chooses one of its applicable relationship types.
3. The user searches for an identity in scope. If it is not already available as a source person, the user can create a source-person record, subject to the relationship type's validation rules.
4. The user creates a relationship between the source-person record and org unit, providing the required details and dates. The relationship type validates the information and the caller's permission is checked.
5. Tenant synchronization sends the source records to the configured IAM Core connector. IAM Core's sync rules then determine the resulting Core identities, relationships and org units.

Users can also view their own relationships and choose a primary relationship. Managers and deputies can access the org units they manage, subject to their assigned permissions.

## Access and personal data

Access depends on the caller's assigned permissions, the org-unit scope and the actors allowed by the relationship type. Being able to see an org unit does not automatically grant permission to perform every action in it.

In org-unit workflow responses, the national identity number (NIN) is not returned; a `ninIsSet` value indicates whether one is stored. Treat NIN as sensitive personal data and follow your organization's handling requirements.

## Working with Organization

Organization exposes the organization workflows through its public API. An internal API supports source-data integration and tenant synchronization. For the shared identity model and synchronization configuration, see [IAM Core](./index.md) and [sync rules](../iam-core/sync/syncrules.md).
