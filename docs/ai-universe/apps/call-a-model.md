---
description: Call an OpenAI model from an app's server code through the AI gateway, in the OpenAI Responses format, with the app's own identity and no model key.
icon: sparkles
sidebarTitle: Call a model
---

# Call a model from an app

An app's server code calls a model through the AI gateway with the inference client in `@fortytwoservices/ai-universe-galaxy-runtime`. The client sends the call with the app's own identity, so the app stores no model key. The gateway checks whether AI is paused, whether the app may use the model, and the app's call rate and token limit, and records the call's token usage for the app.

## Send a Responses call

The client's `responses` call takes a body in the [OpenAI Responses format](https://platform.openai.com/docs/api-reference/responses/create). `model` is the name of a model deployment the app may use.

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

## What a call contains

Each call contains everything the model needs: the whole conversation and the app's function tools. Nothing is stored in Microsoft Foundry between calls. The gateway rejects a call with status `400` when it:

- refers to stored state: `previous_response_id`, `conversation`, a stored `prompt`, `background: true` or an `item_reference`
- refers to an uploaded file: an `input_file` or `input_image` with a `file_id`
- contains a tool whose `type` is not `function`, such as file search, code interpreter or a remote MCP server
- contains an input item other than a message, a function call, a function call output or a reasoning item, or an input item that lists tools

Run tools in the app's own code, and send each tool's result back in the next call. To keep a reasoning model's reasoning between turns, add `include: ["reasoning.encrypted_content"]` and send the reasoning items of the reply back in the next call.

A call from an app returns at most 32,768 output tokens. A call that sets no `max_output_tokens` returns at most 8,192.

:::note[Chat Completions]
`chatCompletions` sends a call in the Chat Completions format and still works. Its replies contain a `Deprecation` header: move OpenAI calls to `responses`.
:::
