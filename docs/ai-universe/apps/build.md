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

When your platform has [Studio2](studio.md), the **Build** tab is not shown: choose **Change in Studio** at the top of the app's page instead.

On a platform with the earlier Studio add-on, choose **Set up Studio** the first time. It is a one-off that takes about two minutes, and every launch after that is instant.

A new app built in Studio starts with your organisation's [Branding](../control-panel/branding.md).

### The preview

The preview beside the chat shows the app as it runs. When the app is not running, the preview shows a page in the app's branding instead:

| Page | When |
|-|-|
| *Starting your app* | The app is starting. |
| *The app did not build* | The build failed. **Show details** lists the errors. |
| *The app stopped with an error* | The app stopped during start-up. |

**Fix it** puts a prompt with the errors in the chat box. Studio sends nothing until you choose **Send**, so you can edit the prompt first. Firefox does not show the **Fix it** button.

If Studio could not set up your app, select **Try again** in the chat to run the setup again. Your draft and your changes are kept.

## In your own coding tool

::::steps
### Run the setup script

Choose your operating system, then **Download setup script** or copy the one-line command. The script:

- checks for the tools it needs and offers to install any that are missing
- signs you in to GitHub through your browser, so git can clone and push
- asks for a folder and clones the app's repository into it
- signs you in to Azure, then offers to set up Claude Code to use the platform's models for this app (see [Connect your coding assistant](coding-assistant.md#use-the-platforms-models-in-claude-code))

It is safe to run twice.

### Open it in your tool

Choose your coding tool and copy the command that opens the app in it.

### Brief your coding assistant

**Copy starter prompt** briefs your AI coding assistant on this app and on what the platform already handles, such as sign-in and the AI gateway. Your organisation's [Wisdom](wisdom.md) is loaded as well.
::::

## Publishing changes

A new app runs the platform's starter version. To ship your own code, **publish a release** in the app's repository on GitHub. GitHub Actions builds it and deploys it to your Azure subscription. The app's **Home** tab shows under *What is running* which release is live.

## Calling a model from your app's code

Your app's server code can call the AI models the app may use, through the platform's AI gateway and with the app's own identity, so the code contains no key. See [Call a model from an app](call-a-model.md).
