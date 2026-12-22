# Configure user sync

With the org structure configured, we will configure user synchronization. For the object to show up, we must have at least one user. As the admin, navigate to **Organization**, **People**, and **External Consulting**. Click Add person and add **Daniel Mitchell** as a new person. Pick any future end date for the person.

Wait until you see the person in the connector space for the organization connector. In the connector space you should now also have the object types **Sourceperson**, **Sorcerelationship**, and **Orgunitplaceholder**.

:::tip
You can find the sync rules in json in [Configure connector](../plandesign/connector.md#example-sync-rules) if you struggle to create them.
:::

Create a sync rule for **Soureperson**. Create it as **Soureperson** -> **Identity**.

Using similar steps as earlier, create attibute flows as follows:

| Source | Target |
| --- | --- |
| **EXITID** ExternalId | anchor1 - Join 2 |
| coreIdentity | id - Join 1 |
| fistName | firstName |
| lastName | lastName |
| **JOIN** firstname + " " + lastname | displayName |
| nin | nin |
| mobile | mobile |

When you are satisfied, **enable** the sync rule and enable **provisioning**.

Create a sync rule for **Sourerelationship**. Create it as **Sourerelationship** -> **Relationship**.

| Source | Target |
| --- | --- |
| **EXTID** ExternalId | anchor1 - Join |
| see JSON below | displayName |
| title | title |
| **DATE** ToDateTime(startDate) | startDate |
| **DATE** ToDateTime(endDate) | endDate |
| **REF** Ref(sourcePersonId) | identity |
| **REF** Ref(orgUnitId) | orgUnit |
| realationshipTypeName | type |

Don't forget to add the object types to reference attributes. Should be **sourceperson** and **orgunitplaceholder**.

```json title="Attribute flow for displayName, SourceRelationship -> Relationship"
{
  "$type": "join",
  "inputs": [
    {
      "$type": "trim",
      "input": {
        "$type": "join",
        "inputs": [
          {
            "$type": "trim",
            "input": {
              "$type": "followreferenceforstring",
              "referencingattribute": "sourcePersonId",
              "referredattribute": "id",
              "subrule": {
                "$type": "join",
                "inputs": [
                  {
                    "$type": "trim",
                    "input": {
                      "$type": "attribute",
                      "attribute": "firstName"
                    }
                  },
                  {
                    "$type": "constant",
                    "value": " "
                  },
                  {
                    "$type": "trim",
                    "input": {
                      "$type": "attribute",
                      "attribute": "lastName"
                    }
                  }
                ]
              }
            }
          },
          {
            "$type": "constant",
            "value": " - "
          },
          {
            "$type": "trim",
            "input": {
              "$type": "followreferenceforstring",
              "referencingattribute": "orgUnitId",
              "referredattribute": "coreId",
              "subrule": {
                "$type": "trim",
                "input": {
                  "$type": "attribute",
                  "attribute": "displayName"
                }
              }
            }
          }
        ]
      }
    }
  ]
}
```

When you are satisfied, **enable** the sync rule and enable **provisioning**.

Note that we currently have only one user type, External consultant, so we can hard-code the value. If we added additional types later, this would have to change to a switch statement.

Create a sync rule for **Orgunitplaceholder**. Create it as **Orgunitplaceholder** -> **Org Unit**.

Using similar steps as earlier, create attibute flows as follows:

| Source | Target |
| --- | --- |
| **EXTID** ExternalId | id - Join |

**Enable** it, but do not allow it to provision.

Run **full synchronization** and verify the newly created User is visible in **Identity Hub**.

Verify that the Org unit is External Consulting and that the manager has been automatically populated from the Org unit.
