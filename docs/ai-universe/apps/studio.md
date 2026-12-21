---
description: AI Universe Studio builds an app in your browser from a description. Watch it in a live preview, keep a brief of what the app must do, and start using it with full checks when it is ready.
icon: wand-sparkles
sidebarTitle: Build in Studio
---

# Build in Studio

AI Universe Studio, called Studio here, is the in-browser app builder of AI Universe. You describe the app in plain words, an AI writes it, and a live preview shows the result as it changes. When the app is ready, **Start using** creates it as a real app on the platform, runs the full checks and deploys it. Studio builds every new app from the **.NET web portal** template: ASP.NET Core, with pages rendered on the server.

:::note[Beta]
Studio is in beta. An administrator installs it once for the whole platform from **Administration** > **Coding agents**, see [Coding agents](../control-panel/studio.md). When it is not installed, apps are created from the [form](create-an-app.md) and built from the [Build](build.md) tab.
:::

## Start a draft

Every app in Studio starts as a **draft**. Only you see your drafts, and every change is saved, so you can continue on any device.

- On the control panel's **Home**, describe the app and choose **Build the app**, or pick one of the suggestions under the box. See [Home](../control-panel/home.md#what-home-shows).
- In Studio, **Drafts** opens **My drafts**. Describe the app in the box and choose **Build it**, or start from a type of app.

![My drafts in Studio](/screenshots/ai-universe/studio2-my-drafts.jpg)

A first version of an app often takes 5 to 10 minutes. The app opens in the preview before the build is finished.

### Start from a type of app

The four cards under **Start from a type of app** show a few questions about the app and turn your answers into a full description. You can skip any question.

| Card | For | Questions |
|-|-|-|
| **Dashboard** | Numbers and charts from Excel, SharePoint or SQL. | Where the numbers are, what you want to follow, and who looks at it. |
| **Form and approval** | Requests that someone has to approve. | What people request, who approves, and what the form should ask. |
| **Internal tool** | Registers, lists and simple case handling. | What you keep a list of, which statuses an item can have, and whether the list is in Excel today. |
| **AI assistant** | A chat over your own documents. | What it should help with, where the documents are, and who takes over when it cannot answer. |

![The Form and approval card with its questions](/screenshots/ai-universe/studio2-prompt-card-questions.jpg)

**Examples** fills in the answers for a typical app of that type. **Start building** opens the draft with the description in the chat box, ready to send. The type also sets how Studio builds that kind of app, and the chat shows it as *Building as* the type, with **change** to choose another.

## The workspace

![A draft in Studio, with the chat on the left and the live preview on the right](/screenshots/ai-universe/studio2-workspace-preview.jpg)

The chat is on the left. Type a change under **Ask for a change** and choose **Send**. A model menu shows which AI model builds the draft and lets you choose another. Its first item is the platform default.

On the right are four tabs: **Preview**, **History**, **Files** and **Brief**. Above them, the top bar shows the draft's name, whether it has changes that are not published, **Undo** and **Redo**, and **Start using**.

**Protected** opens a list of what protects the draft: it runs in your own Azure, every AI call goes through AI Universe, and only you can open the preview.

### What happens during a change

While a change runs, one line in the chat says what Studio is doing, for example *Reading your app*, *Changing the checklist page*, *Testing that the app works*, *Fixing what the check found* or *Reading your organization's guidance*. The chat also shows how long the change has run.

A change goes through these steps:

1. Studio reads your app and writes the files for the change.
2. Studio checks the result: it builds the app, runs its tests and tries the app in a browser.
3. If a check finds problems, Studio fixes them and checks again.
4. Studio saves the result as a new version.

When a change is done, the chat shows how long it took, how many files changed, the parts of the app that changed, and the new version number. **Go back here** returns the draft to that version. Studio can show one idea for a next step as a button. Choose it to send it as your next message. When a change is large, the chat can first show a short plan of what Studio builds. You do not have to approve it.

### Send a message during a change

You can keep typing while a change runs. The box then says *Add to this change …*.

- A message you send is added to the change that is running.
- When the change cannot take the message, it waits in line under **Waiting to send** and is sent when the change is done. Up to 10 messages can wait. Waiting messages stay in your browser, so keep the tab open. **Remove this waiting message** takes one out of the line.
- When the line is paused, the messages wait for you. This happens after you stop a change, after a change that did not finish, or after you reload the page. Choose **Send now** to continue. Attached files and selected elements are not kept after a reload.

### Stop a change

While a change runs, **Stop** is shown in the chat box. Choose it to stop the change. The chat says *You stopped this change. Anything it already changed is kept.* The messages in the waiting line pause.

A change also stops when:

- It reaches the limit of AI calls or of AI use for one change. The chat says which limit it reached.
- The same checks fail again and again with no progress. The chat shows *Stopped: the same steps repeated with no progress*. Every changed file is kept as a version. **Continue** resumes the change. **Try another way** puts *Try another way:* in the chat box for you to finish.
- Something fails. The chat shows what went wrong, and the waiting line pauses so you can look at it first.

### One question from Studio

Studio shows one short question in the chat before it writes any file, and waits for your answer. It does this in two cases:

- Your request only names a kind of app, such as a booking system, and says nothing about who uses it or what they do in it.
- The change would drop a table or a column, or delete stored data, and you have not asked for that.

Answer in the chat box like any other message. When you are in another tab, Studio can play a sound or show a desktop notification when it waits for you or a change is done. Open **Notifications** to switch each one on or off. They only show while Studio is not the tab in front.

### A change that is not finished

When a change ends with problems left, the chat shows a warning under it. The title is one of these:

| Title | Meaning |
|-|-|
| **Not finished: 1 problem is left** (or the number left) | The checks still find problems. The app may not work until they are fixed. The problems are listed. |
| **The app is not running yet** | The code builds, but the app returns an error when it runs. The preview shows the error. |
| **Tests failing** | The app is built and shown in the preview, but its automated tests do not pass yet. |
| **This change hasn't been verified** | Your changes are saved, but the checks did not finish. |

**Fix it** sends a message that asks for a fix of the listed problems, or a new check when none are listed. **Undo change** goes back to the version before the change. You can also keep describing what you want in the chat box.

### Preview

The preview runs the whole app: its pages, its server and its database. It updates when a change is done. While a change is still building, **Still building** shows next to the preview, and the preview shows each part as soon as it passes its checks.

- **Select** lets you point at something in the preview to change it. You can edit a text or a colour straight away, and the edit is saved as a new version. When Studio cannot place the edit in the code, it sends the edit to the chat as a change request. Press Escape to stop selecting.
- Switch between desktop, tablet and phone width, reload the preview, or open it in a new tab.
- When the preview shows an error after a change, **Fix it** asks for a fix.
- Some parts of the preview can show made-up **Sample data**, because the preview cannot reach the services your app reads. The published app shows the real data.
- In the preview you have every role the app uses, for example administrator and manager, so you can try every function. In the published app, each person has only the roles you give them.
- A preview with no activity for a set time goes to sleep, also when its browser tab is in the background. The default is 15 minutes. Your app and your changes are saved, but test data you entered in the preview is removed. **Wake up preview** starts it again.
- When all preview places are in use, Studio says so. Try again in a few minutes. An administrator sets the number of places, see [Preview capacity](../control-panel/studio.md#preview-capacity).

### History

![The History tab](/screenshots/ai-universe/studio2-history.jpg)

Each completed change writes a version. **What changed** lists it, and **Restore this version** goes back to it. **Discard all changes** asks you to confirm, then returns the draft to the template it started from, or to the published version. Newer versions stay in History, so you can go forward again. When a version stores data differently, the preview starts again with empty test data.

### Files

![The Files tab](/screenshots/ai-universe/studio2-files.jpg)

The files Studio wrote, read only. A dot marks the files changed in the latest version. Ask in the chat to change a file. **Download as zip** saves the draft's files.

The top of the tab shows whether the draft is in sync with the app's GitHub repository. Before the app is named, it says *Not on GitHub yet*: the repository is created when you name the app.

### Brief

![The Brief tab](/screenshots/ai-universe/studio2-brief-empty.jpg)

The brief is *What Studio knows about this app*: a list of the requirements and rules for the app, such as who uses it, the data it stores, or a rule like *Only the team lead can close a poll*. Studio reads it before every change, so a requirement you gave once is kept in later changes.

- Studio adds a line when you give a lasting requirement or rule in the chat. The chat shows *Noted:* with the line.
- Edit, add or remove lines yourself, then choose **Save**. Lines you add are marked **Added by you**.
- Studio removes a line you wrote only when you ask for it in the chat.
- The brief holds up to 40 lines of up to 200 characters each, and up to 4,000 characters in all.

## Explain with a screenshot

**Attach pictures or files** in the chat box adds up to 10 pictures, CSV files or text files to a message. You can also paste or drop them into the box.

- **To explain**: attach a screenshot of an error or of the part you want changed, and say what is wrong. Studio reads the picture with your message.
- **To copy a design**: attach a picture of the design and say *make it look like this*. Studio then matches the design, and the box says *Studio will match this design.* On the first message of a draft, an attached picture is always read as the design to match.

| Limit | Size |
|-|-|
| One picture (PNG, JPEG, GIF or WebP) | 4 MB |
| All pictures in one message | 10 MB |
| One text file, such as CSV, JSON or Markdown | 100 KB |
| All text files in one message | 200 KB |

Other file types, such as Excel or Word, are not accepted. Save them as CSV or plain text first.

## Your organization's guidance

- **App data is stored in the app's database.** Data that must remain after a reload, such as bookings or orders, is stored in the app's own PostgreSQL database through the app's server, which checks who is signed in. The preview runs with a database too, so you can try the app with real records.
- **Your organization's guidance.** Before each change Studio reads your organization's guidance for coding agents, the same [Build rules](wisdom.md) other coding tools read. It also searches your organization's knowledge before it changes an area of the app. If the guidance cannot be read, the chat says so and the change goes on without it.
- **Suggested knowledge.** When a change produces a lesson that other apps can reuse, such as a convention or a pitfall and its fix, Studio suggests it to your organization, and the chat shows *Suggested to your organization*. Studio does not suggest anything about this app's own content. An administrator approves a suggestion before any build reads it.

## Start using the app

**Start using** opens *Start using this app*, which lists what happens. Nothing changes until you choose **Start**.

![The Start using dialog](/screenshots/ai-universe/studio2-start-using.jpg)

If the draft has no passed tests yet, the dialog says so and **Start anyway** builds and tests it again. The app is released only if the tests pass. **Start** is not available while a change is running.

::::steps
### Name the app

The first time, Studio asks you to **Name your app**. The name is 2 to 40 letters, digits or spaces, and starts with a letter or digit. The name sets the app's address. Studio sets the draft up as a real app on the platform while you keep building: it gets its own GitHub repository, address, sign-in and cloud resources. You are its owner. The setup takes about 10 minutes. If you choose **Start** before it is done, publishing starts when the setup is finished.

### Answer the register questions

While the app is set up, the dialog shows **Register this app**. The answers go to the [AI system register](../governance/compliance.md), and Studio suggests answers from your messages, marked **Suggested**.

| Question | Choices |
|-|-|
| **EU AI Act risk** | **Minimal**, **Limited**, **High** or **Not assessed yet** |
| **Data classification** | **Public**, **Internal**, **Confidential**, **Restricted** or **Not assessed yet** |
| **Personal data** | **None**, **Personal data**, **Special category (health, beliefs and the like)** or **Not assessed yet** |
| **Who uses it** | **Our own staff**, **Partners or customers**, **Anyone, publicly** or **Not assessed yet** |
| **Human oversight note** | Optional. Who checks the app and how often. |

Choose **Save**, or **Answer later in the app's settings**. Nothing is saved until you choose **Save**.

### Full checks, release and deploy

Choose **Start**. Studio saves the draft to the app's repository and goes through five steps: **Set up the app**, **Save your changes**, **Build and test the app**, **Release the new version** and **Make the app live**. The top bar shows each step, and you can close the dialog.

The first publish takes about 15 minutes. Publishing a later change takes about 5 to 10 minutes. If a check fails, Studio fixes what it found and runs the checks again, up to three times. The app is released and deployed only after the checks pass. If you send a change before the tests pass, that publish stops.

When the app is live, **Open the app** opens it. The app is now listed in **My apps**. At first only you can open it. You choose who else can open it on its [Access](people.md) tab. A later publish does not change access.
::::

If publishing stops, the chat and the dialog say at which step, for example *The tests did not pass, so nothing was released.* Your changes stay in the draft, and the previous version stays live. Choose **Start using** to try again.

## Change a published app

On an app's page in the control panel, or in the **...** menu of its card in **My apps**, **Open in Studio** opens the app in Studio. It is shown for an app you have a Studio draft of, so for an app built in Studio. You also need to be the app's owner, have **Runs it** or **Can help build it** on its [Access](people.md) tab, or be an administrator. Make the change, then choose **Start using** again to publish it. The current version stays live until the new one replaces it.

### A newer template

When a newer version of the template the app was created from is published, the chat of the app's draft shows: *Your app is built on an older version of its template. To move it to the newest version, ask the person who looks after apps on your team.* The notice is shown only for an app that is published.

## Open the code

Once the app is named, the **Code** menu in the top bar and the **Files** tab have:

| Item | What it opens |
|-|-|
| **Open in GitHub** | The app's repository on GitHub, at the branch Studio works on, in a new tab. |
| **Open in VS Code** | VS Code on your computer, which offers to clone the repository. |

To work on the app in your own coding tool, see [For developers](app-settings.md#for-developers).

## Delete a draft

In Studio, **Delete draft** on **My drafts** asks *Delete this draft?* and removes the draft's files, its conversation and its preview. You can also delete a draft from **My apps** in the control panel, see [Delete a draft](../control-panel/home.md#delete-a-draft). If the draft was already named as an app, the app is not deleted.
