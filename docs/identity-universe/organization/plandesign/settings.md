# Settings

Settings holds two things: an org unit collection, and the attributes an org unit carries.

## Org units shown

The **org unit collection**: leave it empty and every org unit is shown. Choose a collection, and the organization tree shows only the org units in it: on **People** here and in **My organization**. Education's class tree comes from the Education service and isn't affected. A unit whose parent is outside the collection appears at the top of the tree. The org units you maintain under **Org units** aren't affected.

![Settings: the org units shown, and the attributes an org unit carries with their patterns.](../media/settings-overview.png)

Only collections of org units can be chosen. To choose one you also need access to Collections; without it, you see the current collection by its ID and can still remove it.

While a collection is set, the organization is read through it. If the collection is deleted or can't be read, no org units load anywhere until you remove or change it here, so keep the collection, or clear the setting before you delete it. Pages already open elsewhere show a change after a reload.

## Org unit attributes

These attributes become available when creating or editing a source org unit and can be useful when populating things like physical addresses, post boxes, external identifiers, and email addresses.

Under **Org unit attributes**, list the attributes an org unit maintained here can carry. Each has a **name** of letters, digits and hyphens, an optional **display name** that labels its field instead of the name when a unit is edited, an optional **description** shown under its field when a unit is edited, an optional **pattern** (a regular expression) its value must match, and whether it is **required**. **Allow other attributes** decides whether a unit may also carry attributes that aren't listed. With it off, which is the starting point, a unit can carry only the listed attributes, and a unit that already has others can't be saved until they are removed.

The rules are checked whenever an org unit is created or changed, through Universe or through the API, so a unit that breaks them is refused. Changing the rules doesn't change units already saved: they are checked the next time they are saved. Before you save rules that would stop org units that meet them today from being saved, Settings lists those units and what each one lacks. Choosing a collection asks first too.

These data will all be made available under the sourceorgunit connector space object.

![alt text](../media/connector-attributes.png)

## History

Every change to an org unit, a relationship type, a person record or the settings is kept in the **audit log**. Open an org unit, relationship type or person and choose the **History** tab, or scroll to **History** at the bottom of **Settings**, to see each version: when it changed, who changed it and what changed, with the value before and after. You need access to the audit log to see it.

**Restore this version** loads that version into the editor as unsaved changes. Nothing is saved until you review it and select **Save**. A version that was deleted can't be loaded, and a person's national identity number is never kept in the history, so restoring a person keeps the number they have now. Readers see the history with restore turned off.
