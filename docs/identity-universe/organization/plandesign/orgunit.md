# Org unit

Under organization, you'll find **Org units**. This view will show you a mix of [CoreOrgUnits](../../iam-core/objecttypes/coreorgunit.md), which comes from [IAM Core](../../iam-core/) and source org units which are sourced from the organization feature itself (and will _also_ be synced to IAM Core as CoreOrgUnits). A ```source org unit``` is an object that is one out of two:

- **Placeholder:** A source org unit that is created based on [CoreOrgUnits](../../iam-core/objecttypes/coreorgunit.md) that are synchronized in from other sources, such as HR. A placeholder can be enriched with additional properties, and is also needed when an authoritative source org unit points to a parent. A placeholder source org unit points to a [CoreOrgUnit](../../iam-core/objecttypes/coreorgunit.md).
- **Authoritative:** A source org that originates from the organization feature itself, and often no other source.

![Orgunit with the two types](../media/orgunit-structure.png)

In the left menu, under **Organization** -> **Settings**, you will find **Org unit attributes**.

![Settings with orgunit attributes ](../media/orgunit-settings-attributes.png)

These attributes become available when creating or editing a source org unit, and can be useful when populating things like physical addresses, postboxes, external identifiers, email address, and so on:

![alt text](../media/orgunit-new-withattributes.png)

These data will all be made available under the sourceorgunit [connector space object](connector.md):

![alt text](../media/connector-attributes.png)
