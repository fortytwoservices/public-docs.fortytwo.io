---
description: Your name, logo, colours and fonts. The platform copies them into every new app built in Studio.
icon: palette
---

# Branding

**Administration** > **Branding** contains your organisation's look. **Open the design system reference** on that page shows it, and every new app built in Studio starts with it. For the page itself, see [Administration, Branding](settings.md#branding).

To fill in the page from your website or a description of your brand, see [Start from a website](settings.md#start-from-a-website).

## What you set

| Setting | Where a new app uses it |
|-|-|
| **Name** | The header and the browser tab. |
| **Short name** | The browser tab title. |
| **Copyright** | A line in the footer. |
| **Logo** | The header. |
| **Browser icon** | The browser tab icon. |
| **Main colour** | The app's main colour, including the main action button. The button text is set to black or white, whichever is readable on that colour. |
| **Highlight**, **Second colour**, **Third colour** and **Grey** | The other colours of the app, in light and in dark mode. |
| **Corner radius** | The roundness of corners. |
| **Body font** and **Heading font** | The text. The app loads the font files. |
| **Navigation and spacing of new apps** | **Top bar**, **Side menu** or **Coloured panel**, and **Roomy** or **Tight** spacing. |

## When a new app gets it

The platform copies the branding into the app once, when its first draft is created in Studio. The app stores it in its own repository:

- `src/App/brand.json` contains the settings;
- `src/App/wwwroot/brand/` contains the logo and the favicon.

A publish adds one of these files only when the app does not contain it yet. It never overwrites an existing file, whether it was edited by hand or through Studio.

A later change on the Branding page does not change apps that already exist.

:::note[Enforced design]
When the design policy is enforced, every app reads the Branding page while it runs, and those values replace the ones in `brand.json`. A change on the Branding page then reaches every app at once.
:::

## Changing one app's branding

`brand.json` is an ordinary file in the app's repository. A developer can edit it, or ask Studio to change it, for example *make the primary colour dark green*. When the design is enforced, the values from the Branding page replace the edited ones.

## What a new app looks like

A new app starts with:

- a header with your logo and display name;
- the navigation, with the current page marked; on a phone it opens as a drawer;
- an **Ask** button;
- a theme control with *Light*, *Dark* and *System*;
- the account menu, with the name of the signed-in user;
- a home page that lists the app's modules as cards, each with a description.
