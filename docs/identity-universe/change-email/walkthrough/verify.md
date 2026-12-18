# Verify

Let us start by changing a person's name. In your [HR CSV file](../../iam-core/walkthrough/createconnectorhr.md#employeescsv), change Emily Sutton's last name to Owens. Run an [import on the connector](../../iam-core/walkthrough/createconnectorhr.md#run-importhr). Run a **full sync**.

## As an admin

Go to **Change email** and **Generation preview**. Select **Choose person** and type **Emily** in the search box. Select the user and click **Choose**.

![Searching for Emily](./media/verify-searchperson.png)

Click **Generate** to see the new email and aliases the user can get.

![See email addresses for Emily](./media/verify-generate.png)

## As the user

Reset Emily's password and sign in as the user.

Under **My email addresses**, verify you have the option to change your sign-in name/mail and add additional email addresses as aliases.

![End user with possibility to change name](./media/verify-enduser.png)

If you want to, feel free to change the sign-name for the user.
