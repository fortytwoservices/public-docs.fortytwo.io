# Overview

Change mail allows two things: letting users change their sign-in name and generating unique sign-in names for new users. We are doing this step to enable the creation of Entra accounts for the consultants we created in the [organization walkthrough](../../organization/walkthrough/index.md).

At Fabrikam, we generate different sign-in names/mail addresses for employees and external consultants. All external people will get an additional **ext** to their name to indicate that they are not employees.

Before you start, make sure you created the [two collections for employees and consultants](../../organization/walkthrough/configure-orgunits.md#configure-collections) as described in the organization walkthrough.

Also, from the deploy and use section, complete the following steps:

- [Configure write permissions in Entra](../deployuse/entra.md)
- [Grant users access](../deployuse/useraccess.md)
- [Install Active Directory Agent](../deployuse/activedirectory.md) (only if you created an on-prem AD for this setup)

In the walkthrough, we will configure our custom rules and review the end-user experience. We will test the configuration for new users when we set up outbound provisioning.
