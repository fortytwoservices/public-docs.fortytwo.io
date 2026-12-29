---
description: Call a REST API in another system from an app's server code, with a key in Key Vault, an API assignment in Entra, or another app's API.
icon: cable
sidebarTitle: Connect an API
---

# Connect an app to an API

:::::cards{cols=3}
::::card{title="A key in Key Vault" icon="key-round" href="#option-1-a-key-in-key-vault"}
For an API that takes an API key or its own sign-in. You revoke access in that system.
::::
::::card{title="An API assignment" icon="shield-check" href="#option-2-an-api-assignment"}
For an API that accepts Microsoft Entra tokens. You control access in Entra, and the app stores no key.
::::
::::card{title="Another app's API" icon="plug" href="#option-3-another-apps-api"}
For an API that another app on the platform exposes. You control access in Entra.
::::
:::::

:::tip[Which one?]
Ask the API's owner or vendor whether the API accepts an access token from your Entra tenant. If it does, use an API assignment: the app stores no key, and Entra records every token it issues to the app.
:::

## Option 1: a key in Key Vault

The app sends a key or password that the other system issued. The key is stored in the app's own Azure Key Vault and read by the app's code when it runs.

::::steps
### Store the key

1. Open the app and choose the **Secrets** tab. It is shown to administrators and to people with **Runs it** on the app.
2. Enter a name, for example `crm-api-key`. A name has 1 to 63 characters: lowercase letters, digits and `-`, starting and ending with a letter or digit.
3. Enter the value, or choose a `.pem`, `.crt`, `.cer`, `.key` or `.p8` file for a certificate or private key, and save.

The value is written to the app's Key Vault and is never shown again. Save the same name again to replace it.

### Read the key in the app

The **Secrets** tab shows the call that reads a secret in the app's code. In a .NET web portal app it is `IAppSecrets.GetSecretAsync(name)`, from the package `FortytwoAIUniverse.App.Runtime`. Inject `IAppSecrets` and an `HttpClient` into the endpoint or class that calls the API:

```csharp
var key = await secrets.GetSecretAsync("crm-api-key", cancellationToken);
if (!key.IsPresent)
{
    throw new InvalidOperationException($"crm-api-key was not read: {key.State}, {key.Reason}");
}

using var request = new HttpRequestMessage(HttpMethod.Get, "https://api.example.com/v1/customers");
request.Headers.Authorization = new AuthenticationHeaderValue("Bearer", key.Value);
using var response = await http.SendAsync(request, cancellationToken);
```

- The result's `State` is `Present` with the value in `Value`, `Absent` when no secret has that name, or `Unknown` with a `Reason` when the Key Vault could not be read. Treat `Unknown` as a failure, never as a missing secret.
- In an app created from the earlier Node.js template, the call is `getSecret(name)` from `@fortytwoservices/ai-universe-galaxy-runtime`. It returns `null` when no secret has that name.
- The app keeps a value for up to 5 minutes, so a replaced key is used within 5 minutes.
- In a .NET web portal app, get the `HttpClient` from `IHttpClientFactory`. From the runtime release that includes the change, these clients store no cookies, so a cookie from one person's reply is not sent with the next person's request. An `HttpClient` the app creates itself stores cookies unless its handler has `UseCookies = false`.
- Send the key the way the vendor's documentation specifies: as a bearer token, in a header such as `x-api-key`, or in the API's own OAuth client-credentials request.

To stop the app's access, revoke the key in the other system.
::::

## Option 2: an API assignment

The API is protected by Microsoft Entra. The app gets a token for its own identity and sends it to the API. Entra issues the token only for the permissions the app is assigned and consented to. The app stores no key.

::::steps
### Register the API in Entra

The API needs an enterprise app in your tenant that has app roles or scopes.

- **Your own API.** Create an app registration for it, set its Application ID URI, and add app roles, scopes or both. Microsoft Entra creates the enterprise app in your tenant with the registration. See Microsoft's [How to configure an application to expose a web API](https://learn.microsoft.com/entra/identity-platform/quickstart-configure-app-expose-web-apis) and [Add app roles and get them from a token](https://learn.microsoft.com/entra/identity-platform/howto-add-app-roles-in-apps).
- **A vendor's API.** The vendor publishes an Entra app that a tenant admin consents to. The vendor's enterprise app then exists in your tenant. Follow the vendor's documentation for Microsoft Entra ID; it names the roles and scopes the API checks.

Add an **app role** when the app calls with no user signed in, for example from a scheduled job. Add a **scope** when the app calls for its signed-in user.

### The API checks the token

The API must reject a token that is not meant for it. On each request it checks:

- the signature and issuer, against your tenant;
- `aud`, which must be the API's Application ID URI or client id;
- `roles` for a call with no user, or `scp` for a call for a user, which must contain the permission the route requires.

See Microsoft's [Configure protected web API apps](https://learn.microsoft.com/entra/identity-platform/scenario-protected-web-api-app-configuration) and the [access token claims reference](https://learn.microsoft.com/entra/identity-platform/access-token-claims-reference). A vendor's API makes these checks itself.

If the API takes a key and cannot check Entra tokens, place a gateway in front of it that does, for example your own Azure API Management with a `validate-jwt` policy. The gateway stores the key and the app calls the gateway. See [Protect API in API Management using OAuth 2.0 and Microsoft Entra ID](https://learn.microsoft.com/azure/api-management/api-management-howto-protect-backend-with-aad).

### Assign the permissions to the app

1. Open the app's **Settings** tab, open **Advanced**, choose **Change** next to **API assignments**, and choose **Add an assignment**.
2. Search for the API's enterprise app by name, choose **Show permissions**, select the roles or scopes the app needs and choose **Assign**.
3. A tenant admin chooses **Grant consent in Entra** and grants admin consent. See Microsoft's [Grant tenant-wide admin consent to an application](https://learn.microsoft.com/entra/identity/enterprise-apps/grant-admin-consent).

The assignment shows **Granted** once Entra has the consent. [API assignments](../control-panel/api-assignments.md) describes each step and each consent state.

### Call the API from the app

In a .NET web portal app, inject `IEntraTokens` from the package `FortytwoAIUniverse.App.Runtime`:

```csharp
// As the app itself, with its app roles.
var app = await tokens.ForAppAsync(["api://<api client id>/.default"], cancellationToken);

// For the signed-in user, with its scopes, inside an endpoint.
var user = await tokens.ForUserAsync(httpContext, ["api://<api client id>/Orders.Read"], cancellationToken);

using var request = new HttpRequestMessage(HttpMethod.Get, "https://api.example.com/v1/orders");
request.Headers.Authorization = new AuthenticationHeaderValue("Bearer", app.Token);
using var response = await http.SendAsync(request, cancellationToken);
```

In an app created from the earlier Node.js template, the same two calls are `getAccessToken` from `@fortytwoservices/ai-universe-galaxy-runtime`:

```ts
const app = await getAccessToken({ scopes: ['api://<api client id>/.default'] });
const user = await getAccessToken({ scopes: ['api://<api client id>/Orders.Read'], as: req });
```

Use the Application ID URI the API registration contains; a vendor's documentation lists it. [Call the API from the app](../control-panel/api-assignments.md#call-the-api-from-the-app) lists the errors `IEntraTokens` and `getAccessToken` throw.
::::

### Control access in Entra

The API's enterprise app in the Entra admin center controls which apps get a token for it:

| To | In Entra |
|-|-|
| issue tokens only to the apps assigned to the API | set **Assignment required?** to **Yes** on the API's enterprise app. See [Restrict a Microsoft Entra app to a set of users](https://learn.microsoft.com/entra/identity-platform/howto-restrict-your-app-to-a-set-of-users). |
| stop every token for the API at once | set **Enabled for users to sign-in?** to **No**. See [Disable user sign-in for application](https://learn.microsoft.com/entra/identity/enterprise-apps/disable-user-sign-in-portal). |
| block the calling app by location or risk | a Conditional Access policy for workload identities, which requires Workload Identities Premium. See [Conditional Access for workload identities](https://learn.microsoft.com/entra/identity/conditional-access/workload-identity). |
| see each token issued to the app | the service principal sign-in logs. |
| take a permission away from one app | **Remove** in the app's **API assignments** row under **Settings** > **Advanced**. |

## Option 3: another app's API

One app exposes an API, and another app on the same platform calls it. For example, a CRM app reads organisations from a master data app. Both apps have their own registration in Entra, so this is option 2 with both ends on the platform.

:::::steps
### The called app exposes a role or scope

In the called app, open **Settings**, then **Advanced** > **API permissions**, and add a role or scope, for example the app role `Organisations.Read`. See [An app's API](app-api.md).

### The called app serves the route

The called app serves the route under `/api/v1/`, and each route requires a role or scope.

::::tabs
:::tab[.NET]

```csharp
public override void MapEndpoints(IEndpointRouteBuilder routes)
{
    routes.MapGet("/api/v1/organisations", ListOrganisationsAsync).RequireApiRole("Organisations.Read");
}
```

- `RequireApiRole("<value>")` accepts a token with no user whose `roles` claim contains the value.
- `RequireApiScope("<value>")` accepts a token for a signed-in user whose `scp` claim contains the value, and who has access to the called app.
- Inside a handler, `context.GetAppUser().CallingAppId` is the client id of the calling app. A token with no user has no name or email.

:::
:::tab[Node.js]

The module returns an `apiRouter`:

```ts
import { Router } from 'express';
import { requireAppRole, type ModuleApi } from '@fortytwoservices/ai-universe-galaxy-runtime';

const apiRouter = Router();
apiRouter.get('/organisations', requireAppRole('Organisations.Read'), (_req, res) => {
  res.json(listOrganisations());
});

export const masterDataApi: ModuleApi = { apiRouter };
```

Add `masterDataApi` to `MODULE_APIS` in `server/modules/registry.ts`.

- `requireAppRole('<value>')` accepts a token with no user whose `roles` claim contains the value.
- `requireScope('<value>')` accepts a token for a signed-in user whose `scp` claim contains the value, and who has access to the called app.

:::
::::

A token for another audience, or without the value, is rejected with `403`.

### Assign the role to the calling app

In the calling app, open **Settings**, then **Advanced** > **API assignments**, and assign the role. The connection is then drawn under **Administration** > [App connections](../control-panel/settings.md#app-connections). The called app is listed with a **Galaxy** badge. When the role shows **Not granted**, a tenant admin grants consent with **Grant consent in Entra**.

### Call through the platform gateway

The calling app sends the request to the platform gateway, not to the called app's own address. A direct call to the other app's address is dropped by the network and times out.

::::tabs
:::tab[.NET]

Inject `IEntraTokens` and an `HttpClient`:

```csharp
var token = await tokens.ForAppAsync(["api://<called app client id>/.default"], cancellationToken);
var gateway = Environment.GetEnvironmentVariable("BACKEND_GATEWAY_URL");

using var request = new HttpRequestMessage(HttpMethod.Get, $"{gateway}/galaxy-api/<called app name>/api/v1/organisations");
request.Headers.Authorization = new AuthenticationHeaderValue("Bearer", token.Token);
using var response = await http.SendAsync(request, cancellationToken);
```

:::
:::tab[Node.js]

```ts
import { getAccessToken } from '@fortytwoservices/ai-universe-galaxy-runtime';

const { token } = await getAccessToken({ scopes: ['api://<called app client id>/.default'] });
const res = await fetch(
  `${process.env.BACKEND_GATEWAY_URL}/galaxy-api/<called app name>/api/v1/organisations`,
  { headers: { authorization: `Bearer ${token}` } },
);
```

:::
::::

- `<called app name>` is the first part of the called app's address: `masterdata` for `masterdata.apps.example.com`.
- `<called app client id>` is the client id in the called app's **API permissions** row under **Settings** > **Advanced**, in its identifier URI.
- The gateway rejects a token from another tenant or for another app with `401`, and a caller outside the called app's network rules with `403`. It then forwards the request to the called app, which checks the role or scope.
:::::


:::note
The `/galaxy-api` gateway address requires the platform release that includes it. On an earlier release, a call from one app to another app's API times out.

`RequireApiRole` and `RequireApiScope` require the release of `FortytwoAIUniverse.App.Runtime` that includes them. On an earlier release, a .NET web portal app can call another app's API, but cannot accept such a call.
:::
