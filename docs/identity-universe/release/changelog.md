# Changelog

## 2026-12-15

- [Group link](../collections/plandesign/group-link-overview.md) now has a new feature for [limiting the number of group membership removals that is processed during a synchronization job](../collections/plandesign/limits.md).
- [Workflows](../events/index.md) can now start when a [group link](../collections/plandesign/group-link-overview.md) is created, removed, paused, resumed or has its removal limits changed, and on the newest [Licensing](../licensing/index.md) events.
- [Workflows](../events/index.md) can now start when a synchronization in IAM Core or of a [group link](../collections/plandesign/group-link-overview.md) ends or reports a problem: failed, timed out, blocked by its [removal limits](../collections/plandesign/limits.md), finished, changed members, or logged an error or warning.

## 2026-12-14

- Approvers of a [joinable collection](../collections/plandesign/joinable.md#members) can now see its members and remove them, also members an administrator added. The audit log records that an approver removed them.
- Before deciding on a request, an approver of a [joinable collection](../collections/plandesign/joinable.md#approval-gates) can now see who the request is for: the org unit of the position it was made through and that unit's manager, and the person's account name, user principal name, email and date of birth.
- A [sync job](../iam-core/sync/index.md#failures) that fails now says why, both in Identity Hub and in the audit log, and its events name the connector.
- Identity Hub now lists soft-deleted identities, org units and relationships with the time they were deleted. An administrator can also soft delete an object by hand, and permanently delete one that is already soft deleted.

## 2026-12-09

- The [student password](../education/student-password/index.md) feature can now offer different password complexities per collection of org units, set by an administrator under **Administration** > **Password complexity**. Teachers see only the complexities their class offers. Four new complexities are available: ```Word6Numbers```, ```TwoWords```, ```ThreeWords``` and ```FourWords```.
- Fortytwo Universe is now available in twelve more European languages, 22 in total.
- **Fix:** When a connector object's [join](../iam-core/sync/syncrules.md#ambiguous-joins) matches more than one core object, the synchronization no longer creates yet another core object for it. It reports a warning instead.

## 2026-12-08

- New [CoreIdentity](../iam-core/objecttypes/coreidentity.md) attributes available: ```entraAccountEnabled```
- New [CoreRelationship](../iam-core/objecttypes/corerelationship.md) attributes available: ```leaveStartDate```, ```leaveEndDate```, ```leaveType```, ```leaveLength```, ```leavePercentage```
- New [sync rule expressions](../iam-core/sync/syncrule-expressions.md#daysbetween) available: ```daysbetween```
- Some updates to user roles and app permission naming:
    - The user role "Collections - Administrator" previously had the value ```collection_criteria_definition-administrator``` in the bearer token. This is now the value ```collections-administrator```.
    - The app role ```collections-criteria.criteria.read.all``` is now ```collections.collection.read.all```, with the same app role id as before
    - The app role ```collections-criteria.criteria.readwrite.all``` is now ```collections.collection.readwrite.all```, with the same app role id as before
    - The already deprecated user role ```iam-core-user``` has been disabled
- The [email](../events/actions/email.md) workflow step can now send through an email connection to your own SendGrid account or any SMTP server, as an alternative to Microsoft 365.
- Improved user experience when signing into the portal without any roles assigned.
- The portal now previews generated addresses and account names from [collections](../change-email/plandesign/patterns.md) only. Entra ID groups are no longer supported in the preview.
- The API documentation now describes every endpoint, and lets you sign in with Entra ID and try requests. The public APIs can now be called from any origin, such as a browser application. See the [API reference](/identity-universe/api/).

## 2026-12-03

- [Criteria collections](../collections/plandesign/criteria.md#operators) have a new operator, ```IsNotNull```, for attributes that have a value.
- The criteria builder now offers every attribute of a core object, and comparisons such as greater than and less than on decimal attributes. See [which attributes can be filtered](../collections/plandesign/criteria.md#which-attributes-can-be-filtered).
- The [audit log](../auditlog/index.md) now shows what was changed in [Education](../education/index.md), and by whom: internet policies, their assignments, role assignments, student password requests and the Education settings. Internet policies and the Education settings have a history of their own.
- A person's [history](../auditlog/index.md#from-the-identity-explorer) now includes their licenses, reclaim cases and the messages workflows sent them.

## 2026-11-30

- [Licensing](../licensing/index.md) is now available: see who holds which license, whether they use it and what it costs, and let policies warn idle holders and reclaim what nobody uses. It needs consent to the two new [Licensing applications](../get-started/index.md#admin-consent) and the new roles ```Licensing - administrator``` and ```Licensing - reader```.
- People can see their own licenses, and keep one that is about to be removed, on [My licenses](../licensing/my-licenses.md).
- The [audit log](../auditlog/index.md) now shows who removed a member from a [joinable collection](../collections/plandesign/joinable.md) and how: by themselves, on someone's behalf, by an approver, by an administrator, or because the member left the collection's scope.
- Every change in [Organization](../organization/index.md) is now recorded in the [audit log](../auditlog/index.md), with who made it and what changed: relationship types, org units, persons, relationships and the settings.
- [Workflows](../events/index.md) now show how many messages were sent and how many failed, per channel, day and workflow.
- The [SMS](../events/actions/sms.md) workflow step now also supports PSWinCom.
- Identity Hub now shows when a connector object joined to a core object was soft deleted at the source.

## 2026-11-27

- Members who leave a [joinable collection's](../collections/plandesign/joinable.md#members) scope are now removed from it automatically.
- **Fix:** A disabled [sync rule](../iam-core/sync/syncrules.md#disabling-and-deleting) is now respected in every kind of synchronization.
- **Fix:** Fixes an issue where a [reference](../iam-core/sync/syncrules.md#references) could resolve to two connector objects when one of them was deleted at the source. The active one is now used.

## 2026-11-26

- Source organizational unit attributes now supports displayName, in order not to only display the technical name of the attribute (which is limited to a-z, 0-9 and dash).
- The [organization connector](../organization/index.md) now populates the connector space with ```relationshipTypeName```, ```relationshipType``` and ```relationshipTypeEnabled```. This simplifies the [synchronization rules](../iam-core/sync/syncrules.md) required to populate the [CoreRelationship](../iam-core/objecttypes/corerelationship.md) object.

## 2026-11-24

- Workflows can now send a [Teams message](../events/actions/teams.md), an [email](../events/actions/email.md) through your own Microsoft 365, a [Slack message](../events/actions/slack.md) and an [SMS](../events/actions/sms.md) through your own SMS provider, to the people an event is about or to recipients you choose. Messages can use values from the event, such as the requester's name and email address.
- Every workflow step can now have [conditions](../events/conditions.md), so it runs only when they hold. A workflow's runs show what each step did, and why a step was skipped or failed.
- A workflow can start when a Teams message, an email, a Slack message or an SMS cannot be delivered, for example to tell an operations channel.
- New [CoreIdentity](../iam-core/objecttypes/coreidentity.md) attributes available: ```entraLastPasswordChangeDateTime```, ```entraLastSuccessfulSignInDateTime```

## 2026-11-20

- It is now possible to configure attributes for source organizational units, including the option to require certain attributes and to provide a regex value available.
- The education features now issue events for student internet policy, usable by the [events feature](../events/).
- The [CoreOrgUnit](../iam-core/objecttypes/coreorgunit.md) now has additional attributes available.
- The API now supports searching for [CoreIdentities](../iam-core/objecttypes/coreidentity.md) by their Entra ObjectID.

## 2026-11-17

- Fixes an issue where the new admin endpoint for creating source person always returned an error when core identity was provided, due to an error in the 'existing source person check'.
- The [CoreOrgUnit](../iam-core/objecttypes/coreorgunit.md) now has a multi valued costCenters attribute available.
- Joinable collections of org units are now lists maintained by an administrator: members are added in bulk and nobody requests to join.

## 2026-11-16

- New endpoints available for creating sourceperson and sourcerelationship as admin or app role.

## 2026-11-12

- The [CoreOrgUnit](../iam-core/objecttypes/coreorgunit.md) now has a ```shortName``` attribute available.
- The profile page now lists all of a person's relationships. The ones that can be the [primary relationship](../iam-core/primary-releationship.md) come first, and the rest are under **Other relationships**.

## 2026-11-10

- Sync rules and collections now have a **History** tab, where you can see what each version changed and restore an earlier version. Restoring loads it into the editor, so you review it and save it as usual.
- [Webhook](../events/actions/webhook.md) authentication with a federated identity is replaced by **Entra ID**, and a webhook can be tested before the workflow is saved. Workflows that used the federated identity need their authentication set again.
- A [group link](../collections/plandesign/group-link-overview.md) can now also synchronize a collection of relationships to an Entra ID group.
- Readers of [Change email](../change-email/deployuse/useraccess.md) can now view its administration without changing it.

## 2026-11-05

- The [audit log](../auditlog/index.md) is now available in Fortytwo Universe, with the history of each object and a page for each synchronization run that shows what it changed.
- A [joinable collection's join policy](../collections/plandesign/joinable.md#the-join-policy) can now require a business reason for every join request.

## 2026-11-04

- Add title and displayName visibility and default value fields for relationship type, as well as an option to disallow creation of a new person.
- The [IAM Core](../iam-core/) now issues more events to the audit log, including sync rule changes
- The read model is now updated automatically when a full sync job is run, reducing the time between sync and collection membership changes from hours to minutes
- [Sync rules](../iam-core/sync/syncrules.md#references) now support multi valued references and nested multi valued object attributes, and Identity Hub can edit them.

## 2026-11-03

- [Change email](../change-email/index.md) collection [patterns](../change-email/plandesign/patterns.md) can now be edited in Fortytwo Universe and previewed for a person in the Universe ID, and the account name priority is honoured.

## 2026-10-20

- Allow dash in relationship type names + remove question mark and exclamation.

## 2026-10-01

- The new role ```Education - Reader``` is now available.
- For the [CoreOrgUnit](../iam-core/objecttypes/coreorgunit.md) object, the externalId attribute can now be used for joining

## 2026-09-30

- A new way of expressing multi valued selection for [sync rule](../iam-core/sync/syncrules.md) is now available. A value can be selected using array indexing, such as ```prop[0]/employeeId```.

## 2026-08-18

- The [student internet policy feature](../education/internet-policy/) is now available.

## Start of change log

- We are now starting to track the changes in our system with a publicly available change log. This will allow customers to have visibility into changes we have made to our systems.
