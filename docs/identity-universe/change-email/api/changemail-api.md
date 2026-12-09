# ChangeMail API

Every endpoint is described in the [Change email API reference](/identity-universe/api/change-email/).

The APIs for Change email are shared with the managed service [bytt.email](../../../managed-identity-services/Bytt.Email/index.md). The latter stores its configuration in Entra and Change email stores its configuration in Identity Universe. For this reason, some APIs are intended for one or the other service and cannot be used by the other.

As a generic marker, if the API includes the attribute **groupMemberships** then it is intended for the managed service and cannot be used with the identity universe variation. In these cases, there is also a method with a signature ending with **/{coreIdentityId}** that should be used instead.

## Get an access token

Next, you need to get yourself an access token to access our API. This can be done very easily like this, using PowerShell:

```powershell
Install-Module EntraIDAccessToken -Force -Scope CurrentUser
Add-EntraIDInteractiveUserAccessTokenProfile -Scope "https://api.fortytwo.io/.default" -ClientId "68bf2f1d-b9e1-4477-8b90-81314861f05f"

Write-Host "Has required role: " (Get-EntraIDAccessToken | Get-EntraIDAccessTokenHasRoles -Roles "changeemail-administrator")
```

## Using the API

### Preview sign-in name and aliases

```Powershell
$upn = 'samuel.turner@fabrikamonline.com'
$baseUri = 'https://api.fortytwo.io'
$headers = Get-EntraIDAccessTokenHeader
$searchText = [Uri]::EscapeDataString($upn)

$response = Invoke-RestMethod `
    -Uri "$baseUri/iamcore/beta/sync/coreobjects/identities/search?text=$searchText" `
    -Method Get -Headers $headers -ErrorAction Stop

$identities = if ($response.PSObject.Properties['data']) {
    $response.data
} else {
    $response
}

$identityMatches = @($identities | Where-Object {
    $_.entraUserPrincipalName.value -ieq $upn
})

if ($identityMatches.Count -ne 1 -or -not $identityMatches[0].id) {
    throw "Expected one IAM Core identity with an ID for '$upn'; found $($identityMatches.Count) exact UPN matches."
}

$coreIdentityId = [Uri]::EscapeDataString([string]($identityMatches[0].id))

Invoke-RestMethod `
    -Uri "$baseUri/changeemail/emailaddresses/generate/$coreIdentityId" `
    -Method Get -Headers $headers -ErrorAction Stop |
    ConvertTo-Json -Depth 10
```

**Example result:**

```JSON
{
  "signInNames": [
    "s.turner@fabrikamonline.com"
  ],
  "aliases": [
    "samuel.turner@fabrikam.online",
    "samuel.turner@fabrikamonline.eu"
  ],
  "signInNameDetails": {
    "allGeneratedEmailAddressesBeforeUniquenessChecks": [
      {
        "value": "s.turner@fabrikamonline.com",
        "placeholders": [
          {
            "value": "samuel",
            "particle": false
          },
          {
            "value": "turner",
            "particle": false
          }
        ],
        "pattern": "{firstname1,1}.{lastname-1}@fabrikamonline.com",
        "priority": 40
      }
    ],
    "filteredEmailAddressesBeforeHistoryChecks": [
      "s.turner@fabrikamonline.com"
    ],
    "allPatternsFoundInCollections": [
      {
        "pattern": "{firstnamewd1}.{lastname-1}@fabrikamonline.com",
        "priority": 10,
        "use": "SignInNameOnly"
      },
      {
        "pattern": "{firstname1}.{lastname-1}@fabrikamonline.com",
        "priority": 20,
        "use": "SignInNameOnly"
      },
      {
        "pattern": "{firstname1}.{firstname2}.{lastname-1}@fabrikamonline.com",
        "priority": 30,
        "use": "SignInNameOnly"
      },
      {
        "pattern": "{firstname1,1}.{lastname-1}@fabrikamonline.com",
        "priority": 40,
        "use": "SignInNameOnly"
      },
      {
        "pattern": "{firstname1}.{firstname2,1}.{lastname-1}@fabrikamonline.com",
        "priority": 50,
        "use": "SignInNameOnly"
      }
    ],
    "memberOfCollections": []
  },
  "aliasDetails": {
    "allGeneratedEmailAddressesBeforeUniquenessChecks": [
      {
        "value": "samuel.turner@fabrikam.online",
        "placeholders": [
          {
            "value": "samuel",
            "particle": false
          },
          {
            "value": "turner",
            "particle": false
          }
        ],
        "pattern": "{firstnamewd1}.{lastname-1}@fabrikam.online",
        "priority": 60
      },
      {
        "value": "samuel.turner@fabrikamonline.eu",
        "placeholders": [
          {
            "value": "samuel",
            "particle": false
          },
          {
            "value": "turner",
            "particle": false
          }
        ],
        "pattern": "{firstnamewd1}.{lastname-1}@fabrikamonline.eu",
        "priority": 70
      }
    ],
    "filteredEmailAddressesBeforeHistoryChecks": [
      "samuel.turner@fabrikam.online",
      "samuel.turner@fabrikamonline.eu"
    ],
    "allPatternsFoundInCollections": [],
    "memberOfCollections": []
  }
}
```
