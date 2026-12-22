# Org unit

Under organization, you'll find **Org units**. This view will show you a mix of [CoreOrgUnits](../../iam-core/objecttypes/coreorgunit.md), which comes from [IAM Core](../../iam-core/) and source org units which are sourced from the organization feature itself (and will _also_ be synced to IAM Core as CoreOrgUnits). A ```source org unit``` is an object that is one out of two:

- **Placeholder:** A source org unit that is created based on [CoreOrgUnits](../../iam-core/objecttypes/coreorgunit.md) that are synchronized in from other sources, such as HR. A placeholder can be enriched with additional properties, and is also needed when an authoritative source org unit points to a parent. A placeholder source org unit points to a [CoreOrgUnit](../../iam-core/objecttypes/coreorgunit.md).
- **Authoritative:** A source org that originates from the organization feature itself, and often no other source.

![Orgunit with the two types](../media/orgunit-structure.png)

Select **+ New org unit** to add one, or select a unit to change it. A unit has:

- **Type** - Placeholder or Authoritative.
- **Name** and **Parent** org unit. Leave the parent empty for a top-level unit. A unit can't be placed under itself or under one of its own sub-units.
- **Manager** - the person who leads the unit - and Deputies, the people who act for the manager.
- **Attributes** - values stored on the unit for the systems that read it. Those defined under [Settings](settings.md#org-unit-attributes) each get their own field, with its description, marked when it is required, and checked against its pattern. Other attributes are key and value pairs, offered only while Settings allow them; each key can be used once. When the rules have changed since a unit was saved, its editor says so, highlights what to fix, and can remove the attributes that are no longer allowed in one step.
- **External ID** - the unit's ID in another system, such as MIM, used to match it during a migration. Optional.
Add sub-unit at the bottom of a unit starts a new unit with this one as its parent.

## Deleting and restoring

A unit can only be deleted once it has no sub-units, so move or delete those first. A deleted unit moves to the Deleted tab, where you can Restore it to where it was, or Delete permanently. Deleting permanently can't be undone.
