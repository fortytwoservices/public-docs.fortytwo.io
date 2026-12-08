## Base URL

All endpoints are relative to `{baseUrl}`.

## Authentication

Every request needs an Entra ID access token in the `Authorization: Bearer` header, for the scope `{tokenScope}`. The token can belong to a user or to an application. Endpoints that list permissions accept a token that carries any one of them. [Permissions](/identity-universe/get-started/permissions/) lists the roles and how to assign them.

### User authentication

A user's token carries the [user roles](/identity-universe/get-started/permissions/#user-roles) assigned to them, or to a group they are a member of, on the **Fortytwo Universe** enterprise application in your Entra ID.

The [Fortytwo.Universe](https://www.powershellgallery.com/packages/Fortytwo.Universe) PowerShell module signs you in and gets the token, ready to paste into **Access token** in Try it:

```powershell
Install-Module Fortytwo.Universe
Get-UniverseToken | Set-Clipboard
```

`Get-UniverseToken` starts an interactive sign-in. If you are already signed in, it returns the token straight away.

### Application authentication

An application carries the [application roles](/identity-universe/get-started/permissions/#application-roles) granted to it in your Entra ID.

Create an access token profile for the application, connect with it and get the token:

```powershell
Install-Module Fortytwo.Universe
Add-EntraIDClientSecretAccessTokenProfile -Name Universe `
    -Scope "{tokenScope}" `
    -TenantId "<tenant id>" `
    -ClientId "<client id>" `
    -ClientSecret (Read-Host -AsSecureString)
Connect-Universe -AccessTokenProfile Universe
Get-UniverseToken | Set-Clipboard
```

`Add-EntraIDClientSecretAccessTokenProfile` is part of the [EntraIDAccessToken](https://www.powershellgallery.com/packages/EntraIDAccessToken) module, which can create access token profiles in other ways too. They are documented [on GitHub](https://github.com/fortytwoservices/powershell-module-entraidaccesstoken).

:::details[Other ways to create an access token profile]

- `Add-EntraIDAgentUserTokenProfile`
- `Add-EntraIDAutomationAccountMSIAccessTokenProfile`
- `Add-EntraIDAzureArcManagedMSITokenProfile`
- `Add-EntraIDAzureDevOpsFederatedCredentialAccessTokenProfile`
- `Add-EntraIDAzurePowerShellSessionTokenProfile`
- `Add-EntraIDAzureVMMSIAccessTokenProfile`
- `Add-EntraIDClientCertificateAccessTokenProfile`
- `Add-EntraIDExternalAccessTokenProfile`
- `Add-EntraIDFederatedCredentialTokenProfile`
- `Add-EntraIDFederatedTokenFileAccessTokenProfile`
- `Add-EntraIDFunctionAppMSIAccessTokenProfile`
- `Add-EntraIDGitHubFederatedCredentialAccessTokenProfile`
- `Add-EntraIDInteractiveUserAccessTokenProfile`
- `Add-EntraIDROPCAccessTokenProfile`

:::

## APIs
