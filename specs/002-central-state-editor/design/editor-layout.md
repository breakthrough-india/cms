# Pilot editor layout and state contract

Reuse existing admin sidebar, typography, Button/Input/Badge/Table, form labels and toast/error patterns. Add State Content for permitted state actions and National Review for explicit national capabilities. State Content shows assigned enabled readable chapters only. National Review may also show known disabled chapters with national read/withdraw access, keeping existing decisions manageable without opening state editing. Server still authorizes every request. Karnataka/Kerala legacy editors are not replaced.

## List

Header: State Content, current state, collection selector, New item action when permitted. Rows: title, collection, state publication status, latest source revision, national approval status, Edit/Review action as permitted. Mobile uses stacked labelled rows. Loading has status text/skeleton and no enabled mutation; empty has collection-specific message and authorized create action. Fetch failure has inline safe message, correlation ID and Retry without clearing filters. No grants shows access-denied state, not a misleading empty collection.

## Editor

Title and state/collection identity precede labelled title/description/date/language/body fields; event dates/location only for events. Identity fields immutable on edit. Desktop form plus preview; below 768px form then preview. Sticky action area never covers focused fields. Save draft and Publish to state are distinct; state editor sees no national placement field. Before publishing, confirmation names state and explains national review is separate.

Loading disables save. Validation uses linked error summary, field-level descriptions, aria-invalid and focus on summary; preserve every field. Conflict keeps local values, offers copy and explicit reload latest with overwrite warning; no automatic retry. Network/server failure preserves inputs and supports deliberate retry. Expired session hides actions and offers sign-in plus local-copy recovery, storing no tokens/content persistently. Unsaved navigation asks before discarding.

## National review

Header identifies exact source commit/blob and source publication state. Two labelled panels: Approved national version A and Current state version B, with text and captured asset preview. No approval shows unapproved; source deletion/unpublication shows warning without silently withdrawing A. Signed preview expiry shows Refresh preview; changes in source/approval require new review. Loading/failure never enables approve. A/B differences include title/body/date/slug/media, not only text.

Explicit placement checkboxes homepage/national-list are included in preview; changing them invalidates preview. Approve confirmation names exact revision and placements. Withdraw confirmation explains state content remains published. Approved/withdrawn success reports Git commit and Pending public build. Release status becomes live/failed only with verified deployment evidence; absent tracking remains Pending/Unverified, never a fabricated success. Failed build leaves prior public release visible.

Local implementation uses separately paged Current state content and National decisions lists, so deleted/disabled sources do not hide existing approvals. A/B panels show identity, dates, source commit/blob, safe limited Markdown and media IDs/type/size/hash. Each binary is fetched on demand through the authenticated review service and rechecked in the browser; only temporary verified blob URLs are rendered, then revoked on panel cleanup. PDFs remain downloads. No media is automatically prefetched or uploaded during review.

Withdrawal notes remain in memory across conflicts and can be copied explicitly; no token or preview proof is copied. Source/decision conflicts disable further decisions until an explicit reload. Placement changes invalidate signed previews, expiry disables approval, and browser/in-app navigation confirms before discarding notes/preview. Responses arriving after a route change are ignored. Native browser confirmation dialogs provide the confirmation focus behavior; manual browser acceptance is still required under T026.

## Access-management gap raised by owner — 29 November 2026

The owner expects editor/reviewer assignment through the portal. Existing administrator management handles operational roles; pilot state_editor/national_editor/owner rows are separate and currently have no management screen or grant-management API. The v1 editorial contract deliberately excludes grant management. Do not imply that the existing Admins page already controls these pilot grants or collect all future editor usernames as a manual provisioning prerequisite.

Proposed next design: an owner-only Pilot Access view for assigning/revoking exact state-editor and national-reviewer scopes, resolving immutable GitHub IDs from usernames, showing current repository permission checks and preserving an auditable revocation history. State editors must not see or call grant-management actions. One explicitly verified initial pilot-owner binding is still required; operational-owner status must not silently become a pilot grant. Owner bootstrap, last-owner/lockout safeguards, invitation/repository-right checks and API authorization need a reviewed contract before implementation. Later editor/reviewer assignments can then be managed in the portal. This paragraph records the gap and direction, not an implemented access feature.

## Accessibility and responsiveness

320px: single column, wrapping controls and no horizontal action overflow; 768px: natural form layout; 1280px: side-by-side preview/review. All icon controls have accessible names, errors/status are announced, focus ring visible, confirmation modal traps focus and restores it, keyboard can access all actions. Async errors retain focus unless an error-summary move is necessary. Text contrast follows existing theme. No raw HTML rendering of user content. Test keyboard, session expiry, empty/error/conflict and A/B flows at all three widths before activation.
