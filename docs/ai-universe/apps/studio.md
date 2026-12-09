---
description: Studio2 builds an app in your browser from a description. Watch it in a live preview, keep a brief of what the app must do, and start using it with full checks when it is ready.
icon: wand-sparkles
sidebarTitle: Build in Studio2
---

# Build in Studio2

Studio2 is the in-browser app builder of AI Universe. You describe the app in plain words, an AI agent writes it, and a live preview shows the result as it changes. When the app is ready, **Start using** creates it as a real app on the platform, runs the full checks and deploys it.

:::note[Beta]
Studio2 is an add-on in beta. An administrator installs it once for the whole platform from **Administration** > **Add-ons**, see [Install Studio2](../control-panel/settings.md#install-studio2). When it is not installed, apps are created from the [form](create-an-app.md) and built from the [Build](build.md) tab.
:::

## Start a draft

Every app in Studio2 starts as a **draft**. Only you see your drafts, and every change is saved, so you can continue on any device.

- On the control panel's **Home**, describe the app and choose **Build the app**, or pick one of the suggestions under the box. See [Home](../control-panel/home.md#what-home-shows).
- In Studio2, **Drafts** opens **My drafts**. Describe the app in the box and choose **Build it**, or start from a type of app.

![My drafts in Studio2](/screenshots/ai-universe/studio2-my-drafts.jpg)

### Start from a type of app

The four cards under **Start from a type of app** ask a few questions about the app and turn your answers into a full description. You can skip any question.

| Card | For | It asks |
|-|-|-|
| **Dashboard** | Numbers and charts from Excel, SharePoint or SQL. | Where the numbers are, what you want to follow, and who looks at it. |
| **Form and approval** | Requests that someone has to approve. | What people request, who approves, and what the form should ask. |
| **Internal tool** | Registers, lists and simple case handling. | What you keep a list of, which statuses an item can have, and whether the list is in Excel today. |
| **AI assistant** | A chat over your own documents. | What it should help with, where the documents are, and who takes over when it cannot answer. |

![The Form and approval card with its questions](/screenshots/ai-universe/studio2-prompt-card-questions.jpg)

**Examples** fills in the answers for a typical app of that type. **Start building** opens the draft with the description in the chat box, ready to send. The type also tells the agent how to build that kind of app, and the chat shows it as *Building as* the type, with **change** to choose another.

## The workspace

![A draft in Studio2, with the chat on the left and the live preview on the right](/screenshots/ai-universe/studio2-workspace-preview.jpg)

The chat is on the left. Type a change under **Ask for a change** and choose **Send**. While the agent works, you can send more messages: up to 10 wait in line and are sent in turn.

On the right are four tabs: **Preview**, **History**, **Files** and **Brief**. Above them, the top bar shows the draft's name, whether it has changes that are not published, **Undo** and **Redo**, and **Start using**. **Protected** shows that the draft runs in your own Azure, that every AI call goes through AI Universe, and that only you can open the preview.

### Live progress in the chat

While the agent works, one line in the chat says what it is doing, for example *Reading your app*, *Changing the checklist page*, *Checking the build*, *Fixing what the check found* or *Reading your organization's guidance*. When a step takes longer, the line adds why, for example *Updating the preview*.

When a change is done, the chat shows how long it took, how many files changed, the parts of the app that changed, and the new version number. **Go back here** returns the draft to that version. The agent can also suggest next steps, or propose a plan that you start with **Go** or change with **Adjust**.

### Preview

The preview runs the whole app: its pages, its server and its database. It updates when a change is done.

- **Select** lets you point at something in the preview to change it. You can edit a text or a colour straight away.
- Switch between desktop, tablet and phone width, reload the preview, or open it in a new tab.
- A preview with no activity for 15 minutes goes to sleep. Your app and your changes are saved. **Wake up preview** starts it again.

**Speed mode** in the chat shows a change in the preview as soon as it is written, without checking it for errors first. With speed mode off, each change is checked for errors before the preview shows it.

### History

![The History tab](/screenshots/ai-universe/studio2-history.jpg)

Each completed change writes a version. **What changed** lists it, and **Restore this version** goes back to it. **Discard all changes** returns the draft to where it started, or to the published version. Newer versions stay in History, so you can go forward again.

### Files

![The Files tab](/screenshots/ai-universe/studio2-files.jpg)

The files the agent wrote, read only. A dot marks the files changed in the latest version. Ask in the chat to change a file.

The top of the tab shows whether the draft is in sync with the app's GitHub repository. Before the app is named, it says *Not on GitHub yet*: the repository is created when you name the app.

### Brief

![The Brief tab](/screenshots/ai-universe/studio2-brief-empty.jpg)

The brief is *What Studio knows about this app*: a list of the requirements and rules for the app, such as who uses it, a deadline, a data field or a rule like *Only the team lead can close a poll*. The agent reads it before every change, so a requirement you gave once is kept in later changes.

- The agent adds a line when you give a requirement or a rule in the chat. It does not add layout changes.
- Edit, add or remove lines yourself, then choose **Save**. Lines you add are marked **Added by you**.
- The brief holds up to 40 lines of up to 200 characters each.

## Explain with a screenshot

**Attach pictures or files** in the chat box adds up to 10 pictures, CSV files or text files to a message. You can also paste a picture.

- **To explain**: attach a screenshot of an error or of the part you want changed, and say what is wrong. Studio2 reads the picture with your message.
- **To copy a design**: attach a picture of the design and say *make it look like this*. Studio2 then matches the design. On the first message of a draft, an attached picture is always read as the design to match.

| Limit | Size |
|-|-|
| One picture (PNG, JPEG, GIF or WebP) | 4 MB |
| All pictures in one message | 10 MB |
| One text file, such as CSV, JSON or Markdown | 100 KB |
| All text files in one message | 200 KB |

## What the agent knows

- **App data is stored in the app's database.** Data that must remain after a reload, such as bookings or orders, is stored in the app's own PostgreSQL database through the app's server, which checks who is signed in. The preview runs with a database too, so you can try the app with real records.
- **Your organisation's guidance.** Before each change the agent reads your organisation's guidance for coding agents, the same [Build rules](wisdom.md) other coding tools read. It also searches your organisation's knowledge before it changes an area of the app.
- **Suggesting knowledge.** When the agent learns a lesson that other apps can use, it suggests it to your organisation, and the chat shows *Suggested to your organization*. An administrator approves a suggestion before any agent reads it. When you start using the app, the lines of its brief are suggested as knowledge for that app.

## Start using the app

**Start using** opens *Start using this app*, which lists what happens. Nothing changes until you choose **Start**.

![The Start using dialog](/screenshots/ai-universe/studio2-start-using.jpg)

::::steps
### Name the app

The first time, Studio2 asks you to **Name your app**. The name is 2 to 40 letters, digits or spaces. Studio2 sets the draft up as a real app on the platform while you keep building: it gets its own GitHub repository, address and cloud resources. You are its owner.

### Answer the register questions

While the app is set up, the dialog shows **Register this app**. The answers go to the [AI system register](../governance/compliance.md), and Studio2 suggests answers from the conversation, marked **Suggested**.

| Question | Choices |
|-|-|
| **EU AI Act risk** | **Minimal**, **Limited**, **High** or **Not assessed yet** |
| **Data classification** | **Public**, **Internal**, **Confidential**, **Restricted** or **Not assessed yet** |
| **Personal data** | **None**, **Personal data**, **Special category** or **Not assessed yet** |
| **Who uses it** | **Our own staff**, **Partners or customers**, **Anyone, publicly** or **Not assessed yet** |
| **Human oversight note** | Optional. Who checks the app and how often. |

Choose **Save**, or **Answer later in the app's settings**. Nothing is saved until you choose **Save**.

### Full checks, release and deploy

Choose **Start**. Studio2 saves the draft to the app's repository and runs the full checks, which build and test the whole app. If a check fails, the agent fixes what it found and runs the checks again, up to three times. The app is released and deployed only after the checks pass. This takes a few minutes, and the top bar shows each step.

When the app is live, **Open the app** opens it. The app is now listed in **My apps**, and you choose who else can open it on its [Access](people.md) tab.
::::

If publishing stops, Studio2 says why, for example that the checks failed, and your changes stay in the draft. Choose **Start using** to try again.

## Change a published app

On an app's page in the control panel, **Change in Studio** opens the draft the app was published from. You need to be the app's owner, or have a developer or admin role on it. Make the change, then choose **Start using** again to publish it.

## Open the code

Once the app is named, the **Code** menu in the top bar and the **Files** tab have:

| Item | What it opens |
|-|-|
| **Open in GitHub** | The app's repository on GitHub, at the branch Studio2 works on, in a new tab. |
| **Open in VS Code** | VS Code on your computer, which offers to clone the repository. |

To work on the app in your own coding tool, see [For developers](app-settings.md#for-developers).

## Delete a draft

Delete a draft from **My apps** in the control panel, see [Delete a draft](../control-panel/home.md#delete-a-draft). Deleting removes the draft's files, its conversation and its preview. If the draft was already set up as an app, the app is not deleted.
