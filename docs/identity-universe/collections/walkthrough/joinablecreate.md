# Create joinable collections

## Open collections

At Fabrikam, all joinable collections under the Collaboration category are open to all employees without further approval.

- In **Collections**, click **Joinable** and **+ Create joinable collection**.

![Create a new joinable collection step 1](./media/joinable-create1.png)

- Under **Collection Name**, type **Collaboration - Architecture community**. Keep **Identity** as the object type.
- In **Who can request to join**, select **Employees - All**.
- Open **Tags and attributes** and **Access catalogue**. Enter in the filter **Sites & collaboration** and in Value **Communities & collaboration**. Click **Add** to add the filter.
- Click **Create collection**.

![Create a new joinable collection step 2](./media/joinable-create2.png)

Create the following joinable collections. Since you created a filter for the previous collection, these values are shown to make it easier to have the same spelling for all categories. Create all these under **Sites & collaboration**.

| Collection name | Filter value |
| - | - |
| Collaboration - Finance | Teams & Sharepoint |
| Collaboration - Project Alpha Team | Project & temporary workspaces |
| Collaboration - Customer collaboration | External collaboration |
| Collaboration - Supplier collaboration site | External collaboration |
| Collaboration - Partner collaboration site | External collaboration |
| Collaboration - Extranet site | External collaboration |

When done, it should look like this:

![List of created collections](./media/joinable-list1.png)

## Manager approval collection

At Fabrikam, access to systems and applications requires manager approval. We will create one collection to show this.

- Create a collection named **Requested access - Case management**. Select **Employees - All** as the collection and under **Tags and attributes**, type **Applications & Systems** as the filter and **Customer** as the value.
- Under approval, enable **Require approval to join** and under **Approval gates** add one gate with the **Approval type** set to **Manager**.

![Manager approver gate](./media/joinable-1approver.png)

## Manager and information owner approval

For data and reporting access, both the manager and the information owner must approve. We will create one collection to show this.

- Create a collection named **Requested access - Finance reporting**. Select **Employees - All** as the collection and under **Tags and attributes**, type **Data/reporting** as the filter and **Finance** as the value.
- Under approval, enable **Require a reason to join** and **Require approval to join**. Add one gate with **Manager** and one with **Identity** and select **Olivia Perry**. Enable **Approvers manage members**.

![Manager approver gate and information owner approver gate](./media/joinable-2approvers.png)

- As the administrator, add **Abbie Spencer** as a member. Note that you can bypass approval gates in this case.
