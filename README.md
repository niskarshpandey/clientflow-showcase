# ClientFlow · From first inquiry to client delivery

**[Open the interactive product tour](https://clientflow-v1-tour.pages.dev/)** · Free to explore in your browser. No login required.

ClientFlow is a CRM for small agencies and service teams. It connects the person following up on a lead with the people delivering the work. This public showcase uses a fictional design studio and a small, interactive assignment exercise.

![Content Studio with an editable caption and Instagram preview](tour/content-studio.png)

## Try a team handoff

Open the [handoff exercise](https://clientflow-v1-tour.pages.dev/#try). For an offline copy, download [the showcase ZIP](https://github.com/niskarshpandey/clientflow-showcase/archive/refs/heads/main.zip), extract it and open **tour/index.html** in a browser.

1. As the manager, assign the storyboard to Jay.
2. Switch to Asha to see what an unassigned teammate sees.
3. Switch to Jay, complete the task and return to the manager view.

The exercise runs in memory and resets on reload. The six screenshots show the actual application with fictional records. The tour has no connection to a CRM account.

## One agency workflow

| Everyday problem | How ClientFlow helps |
| --- | --- |
| A promising inquiry disappears in a chat thread | Keep ownership, interactions, explainable lead scores and follow-up dates together. Convert a won lead to a client. |
| Someone starts work without a clear owner | Assign employees to projects and individual tasks, manage team roles, and track deadlines through the calendar and notifications. |
| A manager spends the morning reconciling updates | Review daily priorities, dashboard summaries, reports, exports and activity history within the active workspace. |
| A proposal starts from a blank page | Ask supported questions in English, Hindi or Hinglish. Review editable drafts built from authorized records and local rules. |
| Content approval gets lost between tools | Use brand profiles, caption and reel templates, previews, internal approvals and a local content calendar in Social Media Hub. |
| The client asks what changed on a page | Paste an authorized HTML snapshot into SEO Hub, review suggested fixes, compare saved checks and print or export a report. |

### Explore the screens

| Team assignment | Proposal draft |
| --- | --- |
| [![Assign a project teammate](tour/project-team.png)](tour/project-team.png) | [![Review a proposal draft](tour/drafts.png)](tour/drafts.png) |
| [Campaign overview](tour/overview.png) | [Desktop SEO recommendations](tour/seo.png) |

<img src="tour/seo-mobile.png" width="238" alt="Mobile audit history with expandable recommendations and print controls">

## Architecture and verification

The full application uses React, TypeScript, Node.js, Express, Prisma and PostgreSQL. The browser presents a workspace. The API checks the current user's role and access to each record before reading or saving business data. The public tour is a separate HTML, CSS and JavaScript site.

The V1.0 application release passed **173 automated tests** in local verification and CI, including 122 backend tests and 51 Playwright suite tests. Coverage includes workspace isolation, employee access changes, assignment conflicts, account recovery, responsive layouts and marketing workflows. These are application test results, not a production security certification.

### Scope

Copilot uses deterministic rules and templates. No external generative model is connected. Scheduling is for internal planning. There is no live social publishing or analytics feed. SEO checks use supplied HTML and do not crawl sites, measure page speed or predict rankings. This repository contains only the public tour and documentation.

## Developer and inquiries

Built by [Niskarsh Mani Pandey](https://github.com/niskarshpandey) with AI-assisted development and automated testing. For a guided walkthrough or a custom workflow discussion, use the public contact options on my GitHub profile. A team size and a description of one handoff are enough. Please leave out customer details and credentials.

© 2026 Niskarsh Mani Pandey. All rights reserved. You may view this showcase and run the included tour locally for evaluation. Contact the author for redistribution, reuse or commercial licensing.
