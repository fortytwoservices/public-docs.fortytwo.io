# Roadmap

## Validation webhook for source person and source relationship

We plan on providing a feature that allows you as the customer to build a webhook that validates input from users creating source person and relationships under the [relationship type](../organization/relationshiptype.md.md) feature. This means that you can do things like looking up the national identity number in your country's person registry and deny creation of persons with invalid NINs, or similar.

## Time-limited access for joinable collections

Today identities and relationships can join [joinable collections](../collections/index.md). We want to be able to provide settings on collections that allow you to set expiration dates on joins, for them to automatically be kicked out of the joinable collection when it expires.

## Access reviews for joinable collections

It is possible today to see collections that identities have joined and remove them, but we are planning to build a review functionality that allows administrators to define review rules for joinable collections. We are also looking into whether the managers themselves can be allowed to schedule reviews.

## SCIM to applications

We are building are generic SCIM connector for applications that supports it.

## Separation of Duties

No details yet. Looking for customer requirements before designing the solution.

## Log export to SIEM

We are looking into the best ways of providing near real time integration with SIEMs. Today we provide all event data through API.

## Model Context Protocol (MCP)

We are planning to provide the API over the Model Context Protocol (MCP).