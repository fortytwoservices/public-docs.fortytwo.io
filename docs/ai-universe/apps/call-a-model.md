---
description: Call Claude and other models from an app's server code through the AI gateway, with the app's own identity and no model key.
icon: sparkles
sidebarTitle: Call a model
---

# Call a model from an app

An app's server code calls a model through the AI gateway with `IModelCalls` from `Fortytwo.AIUniverse.App.Runtime`. The call is sent with the app's own identity, so the app stores no model key. The gateway checks whether AI is paused, whether the app may use the model, and the app's call rate and token limit, and records the call's token usage for the app.

| Model | Call | Format of the body |
|-|-|-|
| Claude | `ClaudeMessagesAsync` | Anthropic's Messages format |
| OpenAI | `OpenAiResponsesAsync` | The [OpenAI Responses format](https://platform.openai.com/docs/api-reference/responses/create) |

`model` is the name of a model deployment the app may use, as it is listed under **Administration** > **AI and security** > **Which models** (see [Models](../control-panel/models.md)).

Inject `IModelCalls` into the endpoint or class that makes the call. The body is the provider's own request body, as a `JsonObject`.

To have the app's agent reply, with its instructions and tools, use `IAgentRuns` instead, see [Run an agent from the app's server code](agents.md#run-an-agent-from-the-apps-server-code).

:::note[Platform and package version]
`IModelCalls` requires a version of the package `FortytwoAIUniverse.App.Runtime` that contains it. An app created from the earlier Node.js template uses its own client, see [An app created from the earlier Node.js template](#an-app-created-from-the-earlier-nodejs-template).
:::

## Call a Claude model

```csharp
using System.Text.Json.Nodes;
using Fortytwo.AIUniverse.App.Runtime;

internal sealed class TicketSummaries(IModelCalls models)
{
    public async Task<string?> SummariseAsync(string ticket, CancellationToken cancellationToken)
    {
        var body = new JsonObject
        {
            ["model"] = "claude-sonnet",
            ["max_tokens"] = 1024,
            ["messages"] = new JsonArray(new JsonObject { ["role"] = "user", ["content"] = ticket }),
        };
        return await models.ClaudeMessagesAsync(body, cancellationToken) switch
        {
            ModelCallCompleted completed => completed.Text,
            ModelCallPaused => null,
            ModelCallFailure failure => throw new InvalidOperationException($"model call returned {failure.Status}: {failure.Reason}"),
            _ => null,
        };
    }
}
```

Claude calls are not checked against the safety rules. See [Claude models](../control-panel/models.md#claude-models).

## Call an OpenAI model

```csharp
var body = new JsonObject { ["model"] = "gpt-5", ["input"] = "Summarise this ticket in two sentences." };
var result = await models.OpenAiResponsesAsync(body, cancellationToken);
var text = result is ModelCallCompleted completed ? completed.Text : null;
```

## Read the reply as it is written

Each call has a second form that takes a callback. The model's reply is then a stream, and the callback receives each event as it arrives:

```csharp
var result = await models.ClaudeMessagesAsync(body, async (item, ct) =>
{
    await response.WriteAsync($"event: {item.Event}\ndata: {item.Data}\n\n", ct);
}, cancellationToken);
```

`item.Event` is the event's name, such as `content_block_delta`, and `item.Data` is the event's JSON text. The client sets `stream` in the body itself: leave it out.

## What a call returns

| Result | When |
|-|-|
| `ModelCallCompleted` | The model replied. `Response` is the reply as the model returned it, and `Text` is its text, or `null` when the reply contains none, such as a reply with only a tool call. |
| `ModelCallStreamed` | The stream was read to its end. `EventCount` is the number of events the callback received. |
| `ModelCallPaused` | An administrator has paused AI on the platform. |
| `ModelCallRejected` | The gateway or the model rejected the call, for example a model the app may not use (403), the app's rate limit (429) or a body the gateway does not accept (400). |
| `ModelCallRouteAbsent` | The platform version does not serve this model API yet. |
| `ModelCallUnavailable` | The gateway could not be reached, did not reply in time, or failed. When a stream stops partway, the events already received stay received. |

Every result except the first two is a `ModelCallFailure`, with the HTTP `Status`, a `Reason` and, for some, a `Code`. A cancelled token throws `OperationCanceledException`.

## What a call contains

Each call contains everything the model needs: the whole conversation and the app's function tools. Nothing is stored in Microsoft Foundry between calls. The gateway rejects a call with status `400` when it:

- refers to stored state: `previous_response_id`, `conversation`, a stored `prompt`, `background: true` or an `item_reference`
- refers to an uploaded file: an `input_file` or `input_image` with a `file_id`
- contains a tool whose `type` is not `function`, such as file search, code interpreter or a remote MCP server
- contains an input item other than a message, a function call, a function call output or a reasoning item, or an input item that lists tools

Run tools in the app's own code, and send each tool's result back in the next call. To keep a reasoning model's reasoning between turns, add `include: ["reasoning.encrypted_content"]` and send the reasoning items of the reply back in the next call.

## What the gateway returns

The gateway applies the same rules to every model call of the app:

| The gateway returns | When |
|-|-|
| 403 | the model is not the app's **Model** (set on its **AI assistant** tab, under **Model and agents**) or one of the models it is allowed to use |
| 429 | the app has used up its **Rate limit** |
| 503 | an administrator has paused AI on the platform |
| 400 | the body contains no model, asks for more than one completion, or refers to stored state as described above |

A call from an app returns at most 32,768 output tokens. A call that sets no output limit returns at most 8,192. The usage is counted on the app's cost like every other AI call.

## An app created from the earlier Node.js template

An app created from the earlier Node.js template calls a model with the inference client in `@fortytwoservices/ai-universe-galaxy-runtime`. The same gateway rules apply.

| Model | Client call | Format |
|-|-|-|
| Claude | `anthropicMessages` | Anthropic's Messages format |
| OpenAI | `responses` | The OpenAI Responses format |
| Any other chat model | `chatCompletions` | The OpenAI Chat Completions format |


Add `stream: true` to the body to receive the reply as it is written.

### Call a Claude model with the Node.js client

```ts
import { createGalaxyInferenceClient } from '@fortytwoservices/ai-universe-galaxy-runtime';

const models = createGalaxyInferenceClient();
const reply = await models.anthropicMessages({
  model: 'claude-sonnet',
  max_tokens: 1024,
  messages: [{ role: 'user', content: 'Summarise this ticket.' }],
});
```

Claude calls are not checked against the safety rules. See [Claude models](../control-panel/models.md#claude-models).

### Call an OpenAI model with the Node.js client

The client's `responses` call takes a body in the [OpenAI Responses format](https://platform.openai.com/docs/api-reference/responses/create).

```ts
import { createGalaxyInferenceClient } from '@fortytwoservices/ai-universe-galaxy-runtime';

const models = createGalaxyInferenceClient();

const result = await models.responses({
  model: 'gpt-5',
  input: [{ role: 'user', content: 'Summarise this ticket in two sentences.' }],
  stream: true,
});

if (result.status === 'ok') {
  // result.response is the gateway's reply, unchanged: a stream of Responses events here
} else {
  // result.httpStatus and result.body contain the rejection, when the gateway returned one
}
```

- `result.response` is the reply as the model returns it: a stream of events with `stream: true`, otherwise one JSON body.
- A rejected call returns `status: 'unavailable'` with the HTTP status and the body of the rejection.
- On a platform version that does not serve the Responses API yet, the call returns `unavailable` with status `404`. Send the call to `chatCompletions` in the Chat Completions format instead.

:::note[Chat Completions]
`chatCompletions` sends a call in the Chat Completions format and still works. Its replies contain a `Deprecation` header: move OpenAI calls to `responses`.
:::
