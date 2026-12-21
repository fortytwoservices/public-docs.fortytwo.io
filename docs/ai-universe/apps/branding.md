---
description: How an app gets your brand. Colours and layout are set once for every new app in the control panel; the app's name, logo and its own changes are in the brand.json file of its repository.
icon: palette
---

# Branding an app

Your brand is set once, for the whole platform, and every new app starts from it. After that, an app's look is part of its own code, so its team can adjust it without affecting any other app.

## Set once for every app

An administrator sets the brand under **Administration** > **Branding**: name, logo, browser icon, colours for light and dark, and the layout every app is built with. The colours set every colour of the portal's design system, in light and in dark mode, and the **Live preview** shows each change straight away. The whole brand can be downloaded and uploaded as a styling package, see [Branding](../control-panel/settings.md#branding).

If a colour would make text, focus rings or markers hard to read, the page lists which pairs fail, refuses to save, and offers the nearest shade that passes WCAG 2.2 AA.

When an app is created, the platform writes the brand's colours and layout into that app's code. The app's name comes from the app itself.

:::note[Existing apps keep their look]
Changing the brand later reaches the apps created after the change. An app created earlier keeps the colours written into it, until its team changes them in its own code. The exception is an enforced design policy, see [In the app's code](#in-the-apps-code).
:::

## In the app's code

`src/App/brand.json`, in the app's repository, contains the app's name, logo, colours, fonts and navigation. The platform writes it when the app is created:

```json
{
  "name": "Acme Expenses",
  "shortName": null,
  "language": "en",
  "copyright": null,
  "logo": "wwwroot/brand/logo.svg",
  "favicon": null,
  "colors": { "primary": "214 84% 45%", "accent": "38 92% 55%" },
  "radius": null,
  "fonts": { "body": null, "heading": null },
  "shell": { "navigation": "top", "density": "comfortable", "navColor": null },
  "tokens": null
}
```

| Field | What it sets |
|-|-|
| `name` | The app's name. |
| `language` | The language of the page, `en` or `nb`. Without it, `en`. |
| `logo`, `favicon` | An image file under `src/App/wwwroot`, written as `wwwroot/<path>`, or an `https` address. The file is an `svg`, `png`, `jpg`, `jpeg`, `webp` or `ico`. |
| `colors.primary` | The main colour. |
| `colors.accent` | Optional. A second colour. |
| `radius` | Optional. The corner radius, in `px` or `rem`. |
| `fonts.body`, `fonts.heading` | Optional. The font family of body text and of headings. |
| `shell` | Optional. The navigation layout (`top`, `sidebar` or `panel`), the density (`comfortable` or `compact`) and the navigation colour. |

Changing a value here changes this app alone. A colour you want in every new app belongs in the control panel instead.

:::note[Enforced design]
When the design policy is enforced, every app reads the Branding page while it runs, and those values replace the ones in `brand.json`. A change in `brand.json` then does not change the app's look. See [When a new app gets it](../control-panel/branding.md#when-a-new-app-gets-it).
:::

Write colours as three HSL values, `214 84% 45%`, not as `hsl(...)`.

Change the values in `brand.json`, not the layout that reads them. A value the app cannot read is logged as a warning and replaced by its default. When the app cannot read the file, it shows the name *App*, no logo and the default navigation.

:::details[An app created from the earlier Node.js template]
`branding.config.ts`, at the root of the app's repository, contains the app's name, colours, logo and layout:

```ts
export const branding: Branding = {
  displayName: 'Acme Expenses',
  primaryHsl: '214 84% 45%',
  accentHsl: '38 92% 55%',
  logoPath: '/branding/logo.svg',
};
```

| Field | What it sets |
|-|-|
| `displayName` | The browser title and the name in the header. |
| `primaryHsl` | The main colour. |
| `accentHsl` | Optional. A second colour. |
| `logoPath` | Optional. Your own logo instead of the built-in mark. |
| `shell` | Optional. The navigation layout (`top`, `sidebar` or `panel`), the density and the navigation colour. |

For a logo, put the file in `client/public/branding/` and point `logoPath` at it, for example `/branding/logo.svg`. Make sure the file is there: a missing logo shows as a broken image, not as the built-in mark.

Keep to changing the values. The shape of `branding.config.ts` belongs to the platform.
:::

## The look

The control panel and every app are built on [Designsystemet](https://www.designsystemet.no), the open design system from the Norwegian Digitalisation Agency, with the Fortytwo theme. The control panel is organised around your apps: **Home**, **My apps**, **Templates** and one page per app.

A .NET web portal app is created with this look. An app created from the earlier Node.js template picks up the new look when its team updates the shared component package to version 3. After that update:

- buttons, fields, cards and the other components use the Designsystemet styles, so custom CSS written for the old classes no longer applies;
- icons come from the Lucide set;
- body text is 15 px and page titles are 40 px;
- cards have rounder corners, the header user menu shows only the avatar, the page background is grey, and the filter tiles on a list fill the whole tile.

Your brand colours, dark mode and logo carry over unchanged.

## Language

Fortytwo's code, and the code an app is built on, is in English. Text people see in your app can be in any language: write it directly in your own module code, and set the page language to match. In a .NET web portal app that is `language` in `brand.json`, which accepts `en` and `nb` only: for text in another language there is no matching value. In an app created from the earlier Node.js template it is `<html lang>` in `client/index.html`, which accepts any language. Keep identifiers and code in English.

There is no language setting to switch. The platform does not translate an app.

## Components

Build every screen from the designsystem, so a brand change reaches every part of the app at once: the Razor components of `Fortytwo.AIUniverse.DesignSystem` in a .NET web portal app, `@/shared` in an app created from the earlier Node.js template. See [Checks on every change](checks.md#the-designsystem-first).
