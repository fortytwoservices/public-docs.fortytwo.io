# Relationship type

In Relationship types, you will define which categories of people it should be possible to add. You might have a mix of temporary workers, consultants, and students, and these should be in different parts of the organization tree. Additional relationships can also be added to a user; HR manages the user, but not all relationships. For example, you might have a matrix organization where HR manages one dimension with the org structure, but not the other dimension with projects. In this case, we can model the project structure here and allow managers to add/remove these.

## Adding people not managed in HR

It is common that not all identities are managed in trusted sources, such as HR and School systems. In these cases, the business is responsible for managing users. With relationship types, you can define what kind of users it should be possible to create and where in the organization tree.

Since these users are not managed by a trusted source, you want to limit how long these can be active and extended, for example, 1 year into the future. You can also set a default title that can be changed.

![Relationship type for consultant](../media/relationshiptype-consultant.png)

## Adding relationships to existing people

For example, we can create a separate org structure that is not represented in HR.

![Project org structure](../media/orgunit-structure-projects.png)

We can then limit this so that these can only be added to existing people.

![Relationship type for projects](../media/relationshiptype-projects.png)

Users can now be added to an additional organizational structure.

![Relationship added to user](../media/people-projectadded.png)

This is represented as an additional relationship in IAM Core.

![User with two relationships](../media/idexp-tworelationships.png)
