---
description: Every app is scanned for known vulnerabilities once a day. One table lists every app, with what needs fixing, who fixes it and what is already on its way.
icon: bug
---

# Vulnerabilities

Open **Administration** > **Vulnerabilities**: *Known vulnerabilities in the packages the apps use, and whether their runtime still receives security updates.* It is a tab of the reports, next to **Cost** and **AI Act and compliance**, with the same layout.

Every app is scanned once a day. **Scan now**, at the top of the page, scans straight away.

![Reports, Vulnerabilities](/screenshots/ai-universe/reporting-security.webp)

## The figures

| Figure | What it shows |
|-|-|
| **Apps checked** | How many apps were scanned, and when. |
| **Open tasks** | Vulnerabilities that need someone to act, in how many apps, and how many are ready to merge: a Dependabot pull request with the fix is open in the app's repository. |
| **Critical** and **High** | The number of findings at each severity. |
| **Exploited** | Findings on CISA's list of vulnerabilities known to be exploited. Fix these first. |

## Apps

*Most urgent first. Select an app to see what to do, who does it, and the advisories behind it.*

The table lists every app in one row, apps with open tasks first:

| Column | What it shows |
|-|-|
| **App** | The app, and its status: **Action required**, **Waiting on a vendor fix**, **No known vulnerabilities** or **Could not be checked**. |
| **Owner** | Who is responsible for the app. |
| **What to do** | The tasks for the app. |
| **Severity** | The highest severity among its findings. |
| **Findings** | The number of findings, and the packages they are in. |
| **Progress** | How far the fix has come. |

Select a row to expand it. For each task it shows **Who**, **Severity** and **Progress**, the steps, and the advisories behind it. An app with no task expands to its status and its advisories.

Most fixes are a library update. Dependabot opens the pull request in the app's repository, and the app's team merges it and deploys.

## Fixes on their way

Under the table, up to three more sections list fixes nobody needs to start:

| Section | What it lists |
|-|-|
| **Waiting on vendors** | The fix arrives with a release from the vendor. Where a fixed version already exists, an app can force it sooner, as shown under the package. |
| **Fixed in the next platform update** | The fix is released and allowed by the platform libraries. An app gets it when its lockfile moves: merge Dependabot's security pull request in its repository, then deploy. |
| **Build and test tools** | Findings in tools that are not part of the running app. Merge Dependabot's weekly pull request for development dependencies when convenient. |

## Sources

The note at the bottom lists the sources: OSV.dev (GitHub and npm advisories, including malicious packages), CISA's list of exploited vulnerabilities, endoflife.date and nodejs.org. Each app's `pnpm-lock.yaml` and the Node.js version in its Dockerfile and running image are checked. Other software in the container image is not.

When a scan cannot finish, the page shows *The last scan could not finish* and the last complete result.
