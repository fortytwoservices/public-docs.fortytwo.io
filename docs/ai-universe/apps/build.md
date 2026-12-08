---
description: Two ways to change an app, both working on the same code. In your browser with Studio, or in the coding tool you already use.
icon: hammer
---

# Build

Open an app and choose the **Build** tab: *Two ways to change this app, both working on the same code.*

![The Build tab of an app](/screenshots/ai-universe/app-build-tab.webp)

:::::cards{cols=2}
::::card{title="In your browser" icon="globe"}
Tell **Studio** what to change, in plain words, and watch it appear beside you. Publish when it is ready. Nothing to install.
::::
::::card{title="In your own coding tool" icon="terminal"}
Get the code and work in Claude Code, Codex, VS Code or Cursor.
::::
:::::

## In your browser with Studio

Choose **Set up Studio** the first time. It is a one-off that takes about two minutes, and every launch after that is instant.

## In your own coding tool

::::steps
### Run the setup script

Choose your operating system, then **Download setup script** or copy the one-line command. The script:

- checks for the tools it needs and offers to install any that are missing
- signs you in to GitHub through your browser, so git can clone and push
- asks for a folder and clones the app's repository into it

It is safe to run twice.

### Open it in your tool

Choose your coding tool and copy the command that opens the app in it.

### Brief your coding assistant

**Copy starter prompt** briefs your AI coding assistant on this app and on what the platform already handles, such as sign-in and the AI gateway. Your organisation's [Wisdom](wisdom.md) is loaded as well.
::::

## Publishing changes

A new app runs the platform's starter version. To ship your own code, **publish a release** in the app's repository on GitHub. GitHub Actions builds it and deploys it to your Azure subscription. The app's **Home** tab shows under *What is running* which release is live.

## Calling a model from your app's code

Your app's server code can call the AI models the app may use: Claude in Claude's own Messages format, and every other chat model in the OpenAI chat completions format. Each call goes through the platform's AI gateway with the app's own identity, so the code contains no key.

```ts
import { createGalaxyInferenceClient } from '@fortytwoservices/ai-universe-galaxy-runtime';

const models = createGalaxyInferenceClient();
const reply = await models.anthropicMessages({
  model: 'claude-sonnet',
  max_tokens: 1024,
  messages: [{ role: 'user', content: 'Summarise this ticket.' }],
});
```

`model` is the name of the model as it is listed on the control panel's [Models](../control-panel/models.md) page. Use `anthropicMessages` for a Claude model and `chatCompletions` for any other model. Add `stream: true` to the body to receive the reply as it is written.

The gateway applies the same rules as to every other AI call of the app:

| The gateway returns | When |
| --- | --- |
| 403 | the model is not the app's **Model** or one of the models it is allowed to use (see [App settings](app-settings.md)) |
| 429 | the app has used up its **Rate limit** |
| 503 | an administrator has paused AI on the platform |
| 400 | the body contains no model, or asks for more than one completion |

A call that sets no output limit is limited to 8,192 tokens, and no call writes more than 32,768. The usage is counted on the app's cost like every other AI call. Claude calls are not content-filtered; see [How it works](../how-it-works.md).
