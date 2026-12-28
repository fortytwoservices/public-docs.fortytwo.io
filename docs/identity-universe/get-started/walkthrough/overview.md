# Overview

In the walkthrough, we will set up the configuration for a fictitious company. We hope this gives you an idea of how everything fits together and what a working system would look like. We will walk through all the steps; this is a step-by-step guide to building your own test environment and learning how it works. Each section of the documentation ends with a walkthrough and will show in the product what you have learned. We will sometimes jump between sections to properly build up a working environment.

In this setup, you can optionally install an on-prem Active Directory and Entra Connect Sync. We will show both scenarios: managing users on-prem and in Entra. In case you already have a sandbox or test environment you want to use, we have prefixed the employeeID attribute value with an **"E"** to make it easier to distinguish them.

Before you begin, make sure you have granted Identity Universe access to your [tenant](../../get-started/index.md) and have granted your admin account all [necessary permissions](../../get-started/permissions/index.md).

We need some pre-existing users in Entra or AD to show how we import and join an existing environment. [Create sample users with the provided scripts](populatedirectory.md).

More about our fictitious company, Fabrikam, and the order we will configure the environment:

[IAM Core](../../iam-core/index.md)

- [They have an HR system we must build a custom connector for](../../iam-core/walkthrough/createconnectorhr.md). It contains employees and the organization structure.
- [They have an Entra tenant with licenses](../../iam-core/walkthrough/createconnectorentra.md).
- [We will synchronize HR and Entra into Identity Universe for employees](../../iam-core/walkthrough/createsyncrule.md).

[Organization](../../organization/index.md)

- [Consultants must be managed directly in Identity Universe](../../organization/walkthrough/index.md) since there is no source system for them.

[Collections](../../collections/index.md)

- They envision users will self-serve basic tasks. [The first is to request access to groups](../../collections/walkthrough/index.md).

[Change email](../../change-email/index.md)

- [Configure policies for how userPrincipalName/email and accountName are created](../../change-email/walkthrough/configure-patterns.md).
- [Allow users to self-serve changing sign-in name and email](../../change-email/walkthrough/verify.md).

[IAM Core](../../iam-core/index.md)

- Configure outbound synchronization to create new users in Entra.
