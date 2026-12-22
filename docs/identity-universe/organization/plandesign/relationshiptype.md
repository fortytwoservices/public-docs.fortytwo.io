# Relationship type

In Relationship types, you will define which categories of people it should be possible to add. You might have a mix of temporary workers, interns, consultants, and students, and these should be in different parts of the organization tree. Additional relationships can also be added to a user; HR manages the user, but not all relationships. For example, you might have a matrix organization where HR manages one dimension with the org structure, but not the other dimension with projects. In this case, we can model the project structure here and allow managers to add/remove these.

A relationship type has:

- **Name** - letters, digits, spaces, and ```_ - . , ; :```, up to 50 characters, and not used by another relationship type.
- **Boundary** - groups the people registered with this type, so the same person is only matched within it. It can't be changed once the type exists.
- **Disabled** - a disabled type can't be used for new relationships.
- **Who and where** - the Identities collection the relationship can be registered for, and the Org units collection it can be registered in.
- **Person details** - which details must be filled in for the person, each with an optional pattern (a regular expression) the value must match.
- **End date** - whether an end date is required, and how many days ahead it can be at most.
- **Who can register** - any of organization administrators, the unit's manager or deputies, and the managers or deputies of the units above.

![Relationship type for consultant](../media/relationshiptype-consultant.png)

To delete a type, disable it first.

## Boundary

The boundary decides which people a relationship type matches against. When someone is added to a unit, Universe looks for them among the people already registered **in the same boundary**: if they're there, they only get the new relationship; if not, they're created as a new person in the registry.

- **New types start in the `default` boundary**, so every type shares one pool of people and the same person is only registered once, whichever type they're added with. That's what you want almost every time.
- **Give a type its own boundary** only when its people must be kept apart from everyone else's - for example when they come from a separate population that must never be matched with your own staff. A type in its own boundary never finds people registered under another, so a person who already exists elsewhere is registered again as a new person.
- **The boundary can't be changed** once the type is created. To change it, you'd have to create a new type and register its people again.

To change the boundary of a new type, select **Change boundary**, confirm that you've read this section, and enter the new value: letters and digits, up to 20 characters.

## Configuration for common use cases

### Adding people not managed in HR

It is common that not all identities are managed in trusted sources, such as HR and School systems. In these cases, the business is responsible for managing users. With relationship types, you can define what kind of users it should be possible to create and where in the organization tree.

### Adding relationships to existing people

For example, we can create a separate org structure that is not represented in HR.

![Project org structure](../media/orgunit-structure-projects.png)

We can then limit this so that these can only be added to existing people.

![Relationship type for projects](../media/relationshiptype-projects.png)

Users can now be added to an additional organizational structure.

![Relationship added to user](../media/people-projectadded.png)

This is represented as an additional relationship in IAM Core.

![User with two relationships](../media/idexp-tworelationships.png)
