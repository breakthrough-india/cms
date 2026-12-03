# Proposed portal layout for nontechnical editors

Use the portal's current type scale, white cards, gray background, compact blue/primary buttons and existing focus/error components. Do not add a second visual system. Apply labels by capability, not by GitHub repository or Worker name.

## Landing view

Desktop: a narrow “Breakthrough editor” sidebar with Home, Write for my state, Review for national site, People & access, and the existing operational modules when authorized. Main area starts with “What would you like to do?” and three task cards. A state-only user sees only the writing card; a national-only reviewer sees only the review card. The current chapter is named in the card and header. Mobile uses a labelled menu, not a horizontally scrolling row of technical modules.

| Current | Proposed user-facing label | First action |
| --- | --- | --- |
| State Content | Write for West Bengal (or “Write for my state” with several chapters) | View articles, news and events; create article |
| National Review | Review for national site | Review pending state content |
| Pilot Access | People & access | Add a state editor or reviewer |

“Pilot”, “repository”, “blob”, “SHA” and “operation” remain in an expandable Technical details/recovery section. Security confirmations still identify the exact person, state and revision in understandable text. Navigation visibility is not authorization.

## State writing

Header: “West Bengal articles” with Create article. Tabs: Articles, News, Events. Filters: All, Drafts, Waiting for website, Live on state site. Each card has title, readable modified date, status, Edit and View live page when verified. If no deployment receipt exists, show “Saved for next website update” and no live badge. After save, give one clear next-step sentence. Technical commit and revision identifiers are available under Details for support.

Article form: title and short summary first; visual body occupies the main column; on desktop, a true preview and article settings occupy a side panel. Settings include publication date and language in local readable form, then author/tags/hero only after v2 contract. “Save draft” and “Publish for West Bengal” are separate. The confirmation explains that publication becomes visible after a website update and national placement requires independent review. Keep unsaved edits on all errors.

Rich-text toolbar: paragraph/heading, bold, italic, link, ordered/bulleted list, quote, image, table, undo/redo and “Markdown source”. Image dialog requires alt text, optional plain-text caption and state-scoped file selection/upload. Tables are simple rectangular grids; no cell HTML/styles/merges in the first release. An unsupported paste is reported rather than silently dropped. Preview shows the same permitted semantics as the built page and clearly says it is not yet public.

## National review

The first screen is a queue of published state items with state, title, modified date and national status. The detail view shows “Currently on national site” and “Latest from West Bengal” side by side, with a changed-content indicator. Reviewer chooses national list or homepage placement, requests a verified preview, then confirms the exact source revision. If approval is saved but site deployment is pending, say so. Withdrawal is a separate, reasoned action. Technical hashes are available under Details.

## People and access

Lead with a list of people, role and state scope. “Add person” asks for GitHub username, role and state, then shows verified identity and permissions before confirmation. A post-save notice says no invitation was sent and provides the portal URL to share. Revocation and audit history are secondary but easy to find. Preserve proof expiry, uncertain-result recovery and last-owner rules.

## Responsive and error behavior

At 320 px, forms, cards and actions stack without horizontal overflow; preview follows the editor and the menu is labelled. At 768 px, use a two-column task grid and one-column editor. At 1280 px, use an editor/preview split. Keyboard order follows reading order; labels, errors and status changes are announced. A failed save preserves local content. A stale revision offers compare/copy/reload; it never overwrites automatically. Revoked access hides mutating actions but still lets the editor copy unsaved text.

## Status evidence boundary

Draft and source publication come from the content API. National approval comes from the approval API. Live state/national status requires a trusted deployment receipt for the exact source lock and artifact, plus optional public-route verification. The UI must never mark a page live solely from a saved Git commit or a successful approval response.
