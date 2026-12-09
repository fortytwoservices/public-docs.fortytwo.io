# Overview

Our company has an HR system that is not on the list with preconfigured connectors. We will therefore build our own using PowerShell and the published API. We will then connect the Entra Connector to read all existing users. We will create sync rules to get all these objects into the Universe.

Run the steps in the following order:

- [They have an HR system we must build a custom connector for](../../iam-core/walkthrough/createconnectorhr.md). It contains employees and the organization structure.
- [They have an Entra tenant with licenses](../../iam-core/walkthrough/createconnectorentra.md).
- [We will synchronize HR and Entra into Identity Universe for employees](../../iam-core/walkthrough/createsyncrule.md).
