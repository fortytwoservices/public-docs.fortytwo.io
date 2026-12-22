# Configure orgunits and relationship

In this section, we will create an additional orgunit structure and define where consultants are allowed to be created. We will finish by creating a connector to import users created here into IAM Core.

## Orgunits

When you navigate to **Organization** and **Org units**, the view shows what is currently in IAM core. We first need to define where we will allow new structures to be created and managed under Organization. In our case we would like to create a new structure directly under **Corporate**. For this, we need to mark the root Corporate as a placeholder.

Click **+ New org unit**, select **Placeholder**, and click **Choose org unit**. Type **Corporate**, click **Search**, select it, and **Choose**.

![Search the corporate org unit](media/placeholder-search.png)

Click **Create**. The org unit should now have a Placeholder tag indicating that it can be a parent of org units managed here.

![Org unit with tag](media/placeholder-mark.png)

To create a new Org unit that is not represented in HR, click **+ New org unit**.

In Name, type **External Consulting** and in **Parent org unit**, select **Corporate**. Under **People**, find and select anyone, e.g. Abbie Spencer, who you will use in later to create persons. Click **Create**.

Since HR does not provide information about who the manager is for each org unit, you can manage this here by creating each org unit as a placeholder. That is optional for this walkthrough.

## Relationship types

### Configure collections

We first must create a collection with all our Org Units from HR. In this walkthrough we have so far only created one type in Org Units, but other types might be added later, and we need to be able to identify where users are allowed to be located.

Navigate to **Collections**, and click **+Create collection**. Enter the name **Organization functionality scoping** and change **object type** to **Org Unit**. Add a **membership rule** that is `orgUnitType equals OrgUnit` and `orgUnitAncestors contains <Corporate>`. Click **Preview** to verify that it is correct.

![Collection with org unit](media/collection-orgunit.png)

Click **Create collection**.

We now need a collection that will find all IAM Core relationship objects for consultants.

Create a new collection with name **Consultants - All**, keep **Identity** as the object type and add a membership rule for `relationshipType equals Consultant`.

Also create a collection with name **Employees - All**, keep **Identity** as the object type and add a membership rule for `relationshipType equals employee`. This will be used later.

### Configure Relation types

Navigate back to **Organization** and **Relationship types**. Click **+New relationship type**.

In the page, enter the following:

- Name: **Consultant**
- Identities: **Consultants - All**
- Org units: **Organization functionality scoping**
- Person details: select **First Name** and **Last Name**
- Postition:
  - Default title: **External consultant**
  - Select **Require an end date** and **Limit how far..**
- Who can register:
  - Select all checkboxes

![New relationship type](media/relationshiptype-create.png)

Click **Create**.

## Create connector

In **Identity Hub**, click **+ Add Connector**, and select **Organization**. After import has completed, you should have **Sourceorgunit** and **identityplaceholder** as object types. The first is for the OrgUnits you created as placeholders and authoritative, and the second is for the users you added as managers for these.

If you do not see anything in the connector after a few minutes, click the dropdown next to **Reload** and select **Clear cache and reload**.

:::tip
You can find the sync rules in json in [Configure connector](../plandesign/connector.md#example-sync-rules) if you struggle to create them.
:::

Create a sync rule for **Sourceorgunit**. Create it as **Soureorgunit** -> **OrgUnit**.

Using similar steps as earlier, create attibute flows as follows:

| Source | Target |
| --- | --- |
| coreId | id - Join |
| displayName | displayName |
| **Const** OrgUnit | type |
| **Ref** Parent | parent |
| **Ref** Manager | manager |

Make sure to remove the default join rule. Don't forget to use **sourceorgunit** as the object type for parent and **identityplaceholder** for manager.

When you are satisfied, **enable** the sync rule and enable **provisioning**.

Create a sync rule for **Identityplaceholder**. Create it as **Identityplaceholder** -> **Identity**.

Using similar steps as earlier, create attibute flows as follows:

| Source | Target |
| --- | --- |
| **EXTID** ExternalId | id - Join |

**Enable** it, but do not allow it to provision.

Run **full synchronization** and verify the newly created Org Unit is visible in **Identity Hub**.
