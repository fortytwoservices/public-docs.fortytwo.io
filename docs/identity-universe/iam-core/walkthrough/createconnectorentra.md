# Create Connector for Entra

There is an Entra tenant. We will connect to it and read users from it so they can sign in to the portal.

## Steps

::::steps

### Make sure you have some test users

Make sure the [test user you created](../../get-started/walkthrough/populatedirectory.md) are available in Entra.

### Create an Entra ID connector

Create an Entra ID connector following the steps in [Entra ID inbound](../connectors/entraidinbound.md). You only need to follow the steps in **Create connector**. You can skip the step for creating a sync rule; we will do that in the next step of this guide.

After you have created the connector, click **Settings**. In **User filter**, enter `startswith(employeeId,'E')` to only import our test users.

![User filter](./media/importentra-filter.png)

Click **Sync now** on the connector to read data from your Entra tenant.

![Result of running import Entra](./media/importentra-result.png)

::::

At the end of this, you should have two connectors with data. The next step is to create sync rules and bring the data in.
