# Connector

Information you create and maintain in the Organization feature will appear as any other data that comes from an external system through a connector.

## Create connector

1. Navigate to the Identity Universe portal. Go to **Identity Hub** and select **+ Add Connector**.
2. Select the **Organization** connector template from the list. Click **Next**.

![Create organziation connector](../media//connector-create.png)

Note that you can only add one instance of this connector type.

## Object types

The connector has the following object types. These will show up when you have created an object of that type in the organization feature.

| Object Type | Description |
| - | - |
| sourceorgunit | All authoritative and placeholder OrgUnits. |
| sourceperson | All people created and maintained in organization. |
| sourcerelationship | All relationships for the people created and maintained in organization. |
| orgunitplaceholder | OrgUnits maintained elsewhere but with people maintained in organization. |
| identityplaceholder | People maintained elsewhere but used in an authoritative or placeholder OrgUnit as a manager or deputy. |

## Example Sync Rules

### sourceorgunit

```json
[
  {
    "$type": "string",
    "value": {
      "$type": "attribute",
      "attribute": "displayName"
    },
    "joinPriority": null,
    "targetAttributeName": "displayName",
    "nullFlow": false
  },
  {
    "$type": "string",
    "value": {
      "$type": "constant",
      "value": "OrgUnit"
    },
    "joinPriority": null,
    "targetAttributeName": "type",
    "nullFlow": false
  },
  {
    "$type": "reference",
    "value": {
      "$type": "asreference",
      "objectType": "sourceorgunit",
      "referencedAttribute": null,
      "input": {
        "$type": "attribute",
        "attribute": "parent"
      }
    },
    "targetAttributeName": "parent",
    "nullFlow": false
  },
  {
    "$type": "reference",
    "value": {
      "$type": "asreference",
      "objectType": "identityplaceholder",
      "referencedAttribute": null,
      "input": {
        "$type": "attribute",
        "attribute": "manager"
      }
    },
    "targetAttributeName": "manager",
    "nullFlow": false
  },
  {
    "$type": "string",
    "value": {
      "$type": "attribute",
      "attribute": "coreId"
    },
    "joinPriority": 2,
    "targetAttributeName": "id",
    "nullFlow": false
  }
]
```

### sourceperson

```json
[
  {
    "$type": "string",
    "value": {
      "$type": "externalid"
    },
    "joinPriority": 2,
    "targetAttributeName": "anchor1",
    "nullFlow": false
  },
  {
    "$type": "string",
    "value": {
      "$type": "attribute",
      "attribute": "coreIdentity"
    },
    "joinPriority": 1,
    "targetAttributeName": "id",
    "nullFlow": false
  },
  {
    "$type": "string",
    "value": {
      "$type": "attribute",
      "attribute": "firstName"
    },
    "joinPriority": null,
    "targetAttributeName": "firstName",
    "nullFlow": false
  },
  {
    "$type": "string",
    "value": {
      "$type": "attribute",
      "attribute": "lastName"
    },
    "joinPriority": null,
    "targetAttributeName": "lastName",
    "nullFlow": false
  },
  {
    "$type": "string",
    "value": {
      "$type": "attribute",
      "attribute": "nin"
    },
    "joinPriority": null,
    "targetAttributeName": "nin",
    "nullFlow": false
  },
  {
    "$type": "string",
    "value": {
      "$type": "attribute",
      "attribute": "mobile"
    },
    "joinPriority": null,
    "targetAttributeName": "mobile",
    "nullFlow": false
  },
  {
    "$type": "string",
    "value": {
      "$type": "join",
      "inputs": [
        {
          "$type": "attribute",
          "attribute": "firstName"
        },
        {
          "$type": "constant",
          "value": "  "
        },
        {
          "$type": "attribute",
          "attribute": "lastName"
        }
      ]
    },
    "joinPriority": null,
    "targetAttributeName": "displayName",
    "nullFlow": false
  }
]
```

### sourcerelationship

```json
[
  {
    "$type": "string",
    "value": {
      "$type": "externalid"
    },
    "joinPriority": 1,
    "targetAttributeName": "anchor1",
    "nullFlow": false
  },
  {
    "$type": "string",
    "value": {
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
    },
    "joinPriority": null,
    "targetAttributeName": "displayName",
    "nullFlow": false
  },
  {
    "$type": "string",
    "value": {
      "$type": "attribute",
      "attribute": "title"
    },
    "joinPriority": null,
    "targetAttributeName": "title",
    "nullFlow": false
  },
  {
    "$type": "datetime",
    "value": {
      "$type": "todatetime",
      "input": {
        "$type": "attribute",
        "attribute": "startDate"
      },
      "format": null
    },
    "targetAttributeName": "startDate",
    "nullFlow": false
  },
  {
    "$type": "datetime",
    "value": {
      "$type": "todatetime",
      "input": {
        "$type": "attribute",
        "attribute": "endDate"
      },
      "format": null
    },
    "targetAttributeName": "endDate",
    "nullFlow": false
  },
  {
    "$type": "reference",
    "value": {
      "$type": "asreference",
      "objectType": "sourceperson",
      "referencedAttribute": null,
      "input": {
        "$type": "attribute",
        "attribute": "sourcePersonId"
      }
    },
    "targetAttributeName": "identity",
    "nullFlow": false
  },
  {
    "$type": "reference",
    "value": {
      "$type": "asreference",
      "objectType": "orgunitplaceholder",
      "referencedAttribute": null,
      "input": {
        "$type": "attribute",
        "attribute": "orgUnitId"
      }
    },
    "targetAttributeName": "orgUnit",
    "nullFlow": false
  },
  {
    "$type": "string",
    "value": {
      "$type": "attribute",
      "attribute": "relationshipTypeName"
    },
    "joinPriority": null,
    "targetAttributeName": "type",
    "nullFlow": false
  }
]
```

### orgunitplaceholder

```json
[
  {
    "$type": "string",
    "value": {
      "$type": "externalid"
    },
    "joinPriority": 1,
    "targetAttributeName": "id",
    "nullFlow": false
  }
]
```

### identityplaceholder

```json
[
  {
    "$type": "string",
    "value": {
      "$type": "externalid"
    },
    "joinPriority": 1,
    "targetAttributeName": "id",
    "nullFlow": false
  }
]
```
