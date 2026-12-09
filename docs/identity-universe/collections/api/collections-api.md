# Collections API

Every endpoint is described in the [Collections API reference](/identity-universe/api/collections/).

## Authentication

Refer to [Authentication with PowerShell](../../iam-core/api/authentication-powershell.md) for details on how to obtain an access token.

## Authorization

All API endpoints requires some kind of authorization.

### Users

Can only be assigned to users:

| Role | Role value | Granted access |
| - | - | - |
| Collection - Administrator | collection_criteria_definition-administrator | Full access to collections |

### Applications

Can only be assigned to applications:

| Role                                        |  Role value | Granted access |
| - | - |
| collections-criteria.criteria.read.all      | collections-criteria.criteria.read.all | Read all criteria definitions and all results. |
| collections-criteria.criteria.readwrite.all | collections-criteria.criteria.readwrite.all | Read and write all criteria definitions and read all results. |

## Endpoints

There are three route prefixes, all under `https://api.fortytwo.io`:

| Prefix | Covers |
| - | - |
| `/collections/beta` | Reading across both kinds of collection |
| `/collections-criteria/beta` | Managing [criteria collections](../plandesign/criteria.md) |
| `/collections-joinable/beta` | Managing [joinable collections](../plandesign/joinable.md) and their membership requests |

Every response is wrapped in an envelope:

```json
{ "data": { }, "isSuccess": true, "statusCode": 200, "errors": [] }
```

### All collections

Read-only, and covers criteria and joinable collections together.

| Method | Route | Description |
| - | - | - |
| `GET` | [`/collections/beta`](/identity-universe/api/collections/collections/#get-collections-beta) | List all collections. Optional `objectType` query parameter. |
| `GET` | [`/collections/beta/search`](/identity-universe/api/collections/collections/#get-collections-beta-search) | Search by `tags` and `attributes`. Attributes are given as `key:value`. |
| `GET` | [`/collections/beta/{collectionId}`](/identity-universe/api/collections/collections/#get-collections-beta-collectionid) | A single collection |
| `GET` | [`/collections/beta/{collectionId}/results`](/identity-universe/api/collections/collections/#get-collections-beta-collectionid-results) | Its members |
| `POST` | [`/collections/beta/{collectionId}/filter-members`](/identity-universe/api/collections/collections/#post-collections-beta-collectionid-filter-members) | Given a list of object ids, return those that are members |

!!! note "The kind is not on the payload"
    A collection returned by `/collections/beta` does not say whether it is a criteria or a joinable collection. If you need to know, look it up under the prefix for that kind.

### Criteria collections

| Method | Route | Description |
| - | - | - |
| `GET` | [`/collections-criteria/beta`](/identity-universe/api/collections/collections-criteria/#get-collections-criteria-beta) | List |
| `POST` | [`/collections-criteria/beta`](/identity-universe/api/collections/collections-criteria/#post-collections-criteria-beta) | Create. Returns the new id. |
| `GET` | [`/collections-criteria/beta/{id}`](/identity-universe/api/collections/collections-criteria/#get-collections-criteria-beta-id) | Get one |
| `PUT` | [`/collections-criteria/beta/{id}`](/identity-universe/api/collections/collections-criteria/#put-collections-criteria-beta-id) | Update |
| `DELETE` | [`/collections-criteria/beta/{id}`](/identity-universe/api/collections/collections-criteria/#delete-collections-criteria-beta-id) | Delete |
| `GET` | [`/collections-criteria/beta/{id}/results`](/identity-universe/api/collections/collections-criteria/#get-collections-criteria-beta-id-results) | Members |
| `POST` | [`/collections-criteria/beta/{id}/results/filter-members`](/identity-universe/api/collections/collections-criteria/#post-collections-criteria-beta-id-results-filter-members) | Filter a candidate list down to members |
| `POST` | [`/collections-criteria/beta/preview`](/identity-universe/api/collections/collections-criteria/#post-collections-criteria-beta-preview) | Evaluate a condition without saving |
| `GET` | [`/collections-criteria/beta/tenant-schemas`](/identity-universe/api/collections/schemas/#get-collections-criteria-beta-tenant-schemas) | The attributes available to filter on |

Creating one takes `objectType`, `name` and `condition`, with `description` and `metadata` optional:

```json
{
  "objectType": "Relationship",
  "name": "Employees in Bergen",
  "description": "Everyone employed at the Bergen office",
  "condition": {
    "groupOperator": "AND",
    "conditions": [
      {
        "id": "relationshipOfficeLocation",
        "field": "relationshipOfficeLocation",
        "operator": "Equals",
        "value": "Bergen"
      }
    ]
  },
  "metadata": { "tags": ["location"], "attributes": {} }
}
```

On update, only `objectType` is required — anything you leave out keeps its current value.

The preview endpoint takes the collection under a `preview` key, and optionally `currentId` to diff against an existing collection:

```json
{
  "currentId": "a3cd66b6-b1f3-420a-a5b6-24d4dce9ee23",
  "preview": { "objectType": "Relationship", "condition": { } }
}
```

It responds with `preview`, `added` and `removed`. See [previewing](../plandesign/criteria.md#previewing).

### Joinable collections

| Method | Route | Description |
| - | - | - |
| `GET` | [`/collections-joinable/beta`](/identity-universe/api/collections/joinable-collection/#get-collections-joinable-beta) | List |
| `POST` | [`/collections-joinable/beta`](/identity-universe/api/collections/joinable-collection/#post-collections-joinable-beta) | Create |
| `GET` | [`/collections-joinable/beta/{id}`](/identity-universe/api/collections/joinable-collection/#get-collections-joinable-beta-id) | Get one |
| `PUT` | [`/collections-joinable/beta/{id}`](/identity-universe/api/collections/joinable-collection/#put-collections-joinable-beta-id) | Update |
| `DELETE` | [`/collections-joinable/beta/{id}`](/identity-universe/api/collections/joinable-collection/#delete-collections-joinable-beta-id) | Delete |
| `GET` | [`/collections-joinable/beta/{id}/results`](/identity-universe/api/collections/joinable-collection/#get-collections-joinable-beta-id-results) | Members |
| `POST` | [`/collections-joinable/beta/{id}/results/members`](/identity-universe/api/collections/joinable-collection/#post-collections-joinable-beta-id-results-members) | Add members directly, bypassing the request flow |
| `DELETE` | [`/collections-joinable/beta/{id}/results/members`](/identity-universe/api/collections/joinable-collection/#delete-collections-joinable-beta-id-results-members) | Remove members directly |
| `GET` | [`/collections-joinable/beta/member-of`](/identity-universe/api/collections/joinable-collection/#get-collections-joinable-beta-member-of) | Collections the caller is a member of |
| `GET` | [`/collections-joinable/beta/search`](/identity-universe/api/collections/joinable-collection/#get-collections-joinable-beta-search) | Search by `tags` and `attributes` |

Creating one takes `objectType`, `name` and `joinPolicy` — see [the join policy](../plandesign/joinable.md#the-join-policy).

Adding or removing members directly takes IAM Core identity ids:

```json
{ "coreIdentityIds": ["d42a1f3f-4a1b-42e5-bb04-63536796ec70"] }
```

### Membership requests

All under `/collections-joinable/beta/membership-requests`. These are the endpoints behind the request and approval experience in the web interface.

| Method | Route | Description |
| - | - | - |
| `POST` | [`/{collectionId}/submit`](/identity-universe/api/collections/membership-request/#post-collections-joinable-beta-membership-requests-collectionid-submit) | Ask to join |
| `POST` | [`/{collectionId}/submit-on-behalf`](/identity-universe/api/collections/membership-request/#post-collections-joinable-beta-membership-requests-collectionid-submit-on-behalf) | A manager asks on behalf of a direct report |
| `GET` | [`/{collectionId}`](/identity-universe/api/collections/membership-request/#get-collections-joinable-beta-membership-requests-collectionid) | Requests for a collection |
| `GET` | [`/{collectionId}/{requestId}`](/identity-universe/api/collections/membership-request/#get-collections-joinable-beta-membership-requests-collectionid-requestid) | A single request |
| `POST` | [`/{collectionId}/{requestId}/approve`](/identity-universe/api/collections/membership-request/#post-collections-joinable-beta-membership-requests-collectionid-requestid-approve) | Approve at the current gate |
| `POST` | [`/{collectionId}/{requestId}/reject`](/identity-universe/api/collections/membership-request/#post-collections-joinable-beta-membership-requests-collectionid-requestid-reject) | Reject at the current gate |
| `POST` | [`/{collectionId}/{requestId}/cancel`](/identity-universe/api/collections/membership-request/#post-collections-joinable-beta-membership-requests-collectionid-requestid-cancel) | Withdraw a request not yet decided |
| `POST` | [`/{collectionId}/{requestId}/leave`](/identity-universe/api/collections/membership-request/#post-collections-joinable-beta-membership-requests-collectionid-requestid-leave) | Leave a collection you are a member of |
| `GET` | [`/eligible`](/identity-universe/api/collections/membership-request/#get-collections-joinable-beta-membership-requests-eligible) | Collections the caller may request to join |
| `GET` | [`/eligible/{userId}`](/identity-universe/api/collections/membership-request/#get-collections-joinable-beta-membership-requests-eligible-userid) | The same, for another user |
| `GET` | [`/submitted-on-behalf`](/identity-universe/api/collections/membership-request/#get-collections-joinable-beta-membership-requests-submitted-on-behalf) | Requests the caller filed for other people |
| `GET` | [`/pending-approval`](/identity-universe/api/collections/membership-request/#get-collections-joinable-beta-membership-requests-pending-approval) | The caller's own requests awaiting a decision |
| `GET` | [`/pending-approval-review`](/identity-universe/api/collections/membership-request/#get-collections-joinable-beta-membership-requests-pending-approval-review) | Collections where the caller is the current approver |
| `GET` | [`/pending-approval-review/{collectionId}`](/identity-universe/api/collections/membership-request/#get-collections-joinable-beta-membership-requests-pending-approval-review-collectionid) | The requests in one of those collections awaiting the caller |

Submitting takes optional `notes` and a `relationshipId` naming the position the membership is for. Approve and reject take the same two; cancel and leave take just `relationshipId`. All of them expect a body, so send `{}` if you have nothing to say.

A request that cannot be acted on in its current state is refused — approving something that is not waiting at a gate, or leaving a collection you have not joined. Acting without being the current approver is refused as well. See [the request lifecycle](../plandesign/joinable.md#the-request-lifecycle).
