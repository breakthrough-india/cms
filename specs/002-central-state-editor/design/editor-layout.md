# Pilot editor layout and state contract

Reuse existing admin sidebar, typography, Button/Input/Badge/Table, form labels and toast/error patterns. Add State Content for permitted state actions and National Review for explicit national capabilities. State selector shows assigned enabled chapters only; server still authorizes every request. Karnataka/Kerala legacy editors are not replaced.

## List

Header: State Content, current state, collection selector, New item action when permitted. Rows: title, collection, state publication status, latest source revision, national approval status, Edit/Review action as permitted. Mobile uses stacked labelled rows. Loading has status text/skeleton and no enabled mutation; empty has collection-specific message and authorized create action. Fetch failure has inline safe message, correlation ID and Retry without clearing filters. No grants shows access-denied state, not a misleading empty collection.

## Editor

Title and state/collection identity precede labelled title/description/date/language/body fields; event dates/location only for events. Identity fields immutable on edit. Desktop form plus preview; below 768px form then preview. Sticky action area never covers focused fields. Save draft and Publish to state are distinct; state editor sees no national placement field. Before publishing, confirmation names state and explains national review is separate.

Loading disables save. Validation uses linked error summary, field-level descriptions, aria-invalid and focus on summary; preserve every field. Conflict keeps local values, offers copy and explicit reload latest with overwrite warning; no automatic retry. Network/server failure preserves inputs and supports deliberate retry. Expired session hides actions and offers sign-in plus local-copy recovery, storing no tokens/content persistently. Unsaved navigation asks before discarding.

## National review

Header identifies exact source commit/blob and source publication state. Two labelled panels: Approved national version A and Current state version B, with text and captured asset preview. No approval shows unapproved; source deletion/unpublication shows warning without silently withdrawing A. Signed preview expiry shows Refresh preview; changes in source/approval require new review. Loading/failure never enables approve. A/B differences include title/body/date/slug/media, not only text.

Explicit placement checkboxes homepage/national-list are included in preview; changing them invalidates preview. Approve confirmation names exact revision and placements. Withdraw confirmation explains state content remains published. Approved/withdrawn success reports Git commit and Pending public build. Release status becomes live/failed only with verified deployment evidence; absent tracking remains Pending/Unverified, never a fabricated success. Failed build leaves prior public release visible.

## Accessibility and responsiveness

320px: single column, wrapping controls and no horizontal action overflow; 768px: natural form layout; 1280px: side-by-side preview/review. All icon controls have accessible names, errors/status are announced, focus ring visible, confirmation modal traps focus and restores it, keyboard can access all actions. Async errors retain focus unless an error-summary move is necessary. Text contrast follows existing theme. No raw HTML rendering of user content. Test keyboard, session expiry, empty/error/conflict and A/B flows at all three widths before activation.
