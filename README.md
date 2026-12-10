# Amr Ahmed's portfolio

Static Astro portfolio with Tailwind CSS and TypeScript.

## Open source contributions

The Contributions section requests public merged PRs from GitHub on every page
load (including back/forward cache restores), with no refresh button or API token.
It excludes repositories owned by `amrshaban2005` and
`RezaSi/go-interview-practice`, and groups qualifying PRs by repository.

New merged PRs and repositories appear without a rebuild once GitHub search
indexes them. Open and closed-but-unmerged PRs are excluded. Every contribution
displays its GitHub PR title directly, with no generated or manually written
summary overrides. Title edits on GitHub appear on the next successful page load.

Each card also loads up to 45 words of introductory README prose followed
by an ellipsis on every page load. When no README prose is available, the
description is blank. Descriptions are not hardcoded or replaced with repository
metadata or placeholders. Owner names are omitted
from cards; repository and PR links still point to their full GitHub paths.

The grid shows four equal-height project cards per page, up to three columns on desktop, with Previous/Next
navigation. Each card shows its README excerpt and merged PR count. View contributions opens
a keyboard-accessible native dialog with every merged PR title and link.
The count and date sit under each card title; README excerpts appear only on cards.
Escape, the close button, or a
backdrop click closes the dialog and restores focus to its project button.

The prerendered snapshot in `src/data/contributions.json` makes the section
available before JavaScript loads. The last successful browser response is also
saved locally as a fallback; it never skips the fresh request. If GitHub is
unavailable or rate-limits the visitor, the section retains saved data and shows
a status message. The unauthenticated GitHub API uses the visitor's rate limit.

Validate contribution filtering and fetching with `npm test`.
