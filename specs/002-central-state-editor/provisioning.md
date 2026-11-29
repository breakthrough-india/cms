# West Bengal pilot provisioning evidence

## 31 October 2026

- Owner explicitly approved a new isolated D1 database after reviewing usage-based pricing.
- Checked existing database names with Wrangler; the proposed name did not exist.
- Created `cms-pilot-west-bengal` successfully in APAC.
- No production table/data copy, schema initialization, grant changes, or Worker binding/deployment was performed.
- Resource identifier is recorded in ignored backend-local configuration, not shared specifications.
- Next: define minimum schema and test-only grants through the authoritative backend contract and reviewed migration; bind only the pilot Worker. Existing production Workers must keep their current database bindings.
- This database is for pilot isolation, not a production backup. Production recovery capture and restore rehearsal remain open before any shared-database change or live cutover.
- Rollback: disable pilot routes/Worker usage while preserving the pilot database and content. Do not delete the database as part of routine rollback.

## Schema foundation — 31 October 2026

- Prepared canonical closed JSON shapes, caller-bound signed pagination, pinned-bundle-only asset capture/security rules, contract fixtures and editor state/layout requirements.
- Repeated consistency analysis: 15 functional requirements and 7 success criteria map to 28 unique tasks; no unresolved blocker for local grant schema. Reviewer-owned checklist markers remain open; authenticated/live activation gates remain pending.
- Backend implementation isolated on local branch `pilot/west-bengal-editor`.
- Added in-memory Node SQLite tests before migration; observed expected missing-file failures, then all 52 backend tests passed after implementing the strict pilot grant schema.
- Applied only `cms-backend/pilot-migrations/001_editorial_grants.sql` to verified cms-pilot-west-bengal. Two schema queries completed successfully; no identities seeded, production database untouched, no Worker deployed/binding changed.
- Remote initialization is a narrow preparatory operation explicitly authorized by the owner; it does not complete T024 provisioning/bindings/grants or satisfy release checklist gates. No service uses the pilot table yet.
- New schema has positive immutable GitHub ID constraints, scoped roles/states, uniqueness, explicit active state and revocation timestamps; no production member or registration tables.

## Registry and authorization foundation — 31 October 2026

- Added shared registry and content validators. Registry defaults missing enabled=false, rejects duplicate states/repositories, main/state repository overlap, unknown collections, unsafe origins and extra configuration. Content enforces closed metadata, safe identities/assets, Unicode bounds, valid UTC dates, event-only fields, route identity and 256 KiB size.
- Added pilot-only authorization module with uncached editorial_grants checks and fresh GitHub identity/target repository permissions on each call. State editing is exact-state only; national review/approval is explicit and cannot edit source content without a separate state grant. Owner authority remains explicit and still requires GitHub permission. National approval checks both main write and source read access.
- All GitHub authorization calls use fixed API origin, redirect rejection and ten-second deadlines. No live handler, credential, grant or Worker deployment added. Structural content validation does not replace safe Markdown parsing, asset signature checks or strict raw JSON parsing; those remain implementation gates for the repository/approval handlers.
- Nine new schema/authorization tests observed failing missing-module imports before implementation, then passed; complete backend suite now 61/61. Cases include wrong origin, revoked grant, lost write access, unknown role/action, disabled state, invalid identity, and upstream failures without sensitive error leakage.
- Tasks T007–T009 complete locally. Next T010: bounded repository operations/HTTP integration and their concurrency/path/serialization tests. Existing services remain unchanged; pilot still has zero live grants.

## State content endpoints — 31 October 2026

- T010 implemented locally: GET state content list/single and PUT conditional create/update. Fixed source main branch resolves to exact commits/trees; pinned historical reads must remain reachable from source branch. Server-derived collection/item paths only, rejecting symlinks/submodules, truncated trees and invalid source blobs.
- Strict streamed JSON intake bounds request bytes, rejects invalid UTF-8, duplicate decoded keys and depth >32. Authorization runs before body consumption. Canonical UTF-8 Hugo JSON front matter/body serializer and conservative body restrictions prevent unsupported raw HTML/shortcodes/executable link forms. Broader Markdown support requires separate parser review.
- List uses caller/state/collection/limit-bound signed cursors, 10-minute expiry, exact source revision, max 50 items and 1 MiB JSON item payload; four concurrent blob reads. No silent tree/list truncation.
- Creates require If-None-Match:*; edits require quoted Git blob If-Match. Stale edits/create collisions do not write; GitHub write races return conflicts. Lastmod is server-derived and success reports public build pending, not live publication.
- Nine new content tests passed; backend suite now 70/70. No database writes, live user grants, Worker deployment or production binding changes during this step.
- Session discovery HTTP route and portal integration remain next, followed by national snapshot approval. Only content routes are implemented; no national approval endpoint or feature activation is claimed.

## Session discovery and portal API client — 31 October 2026

- Added GET /v1/session with exact-origin CORS, no-store responses, fresh explicit grants and repository checks. Returns per-chapter capabilities plus their union; production role names confer no pilot authority. Discovery is bounded to 20 enabled same-origin chapters.
- Added optional VITE_STATE_CONTENT_WORKER_URL configuration and isolated portal client; missing/invalid HTTPS origin disables network calls. No production environment or workflow secret was changed. Portal production role mappings remain unchanged; separate hasEditorialCapability checks scoped session data.
- Client validates session/list/revision/save response shapes, routes and Git revision data, sends explicit create/update preconditions, preserves structured errors and does not auto-retry conflicts. No tokens are persisted. National authorization is not inferred from state editing.
- Backend: 73 tests passed. Portal: 29 tests passed, lint/build passed. Five new client cases cover disabled endpoint, scoped sessions, proxy-altered ETag, conflict handling and invalid identity/pagination. No live grants, new Worker deployment or UI activation.
- Backend and portal implementation are on pilot/west-bengal-editor branches. Task T011 complete; next T012 includes shared editor screens and pilot-aware sign-in/session loading so new pilot roles need not be granted unrelated production operational privileges. End-to-end sign-in remains unverified.

## State-content screens and pilot sign-in UI — 31 October 2026

- Added lazy state list/editor routes, navigation based on scoped session capabilities, per-state collection selection, conditional create/edit and draft/state-publish controls. Direct manipulated state routes are denied before loading content. Editors offer copy/reload conflict recovery; session expiry disables saves and preserves in-memory fields for copying.
- Separate optional VITE_STATE_CONTENT_OAUTH_URL and explicit pilot sign-in button use the pilot session API, setting no production roles. OAuth message acceptance now checks exact popup identity and exact origin. Missing pilot OAuth configuration disables pilot sign-in rather than falling back to production admin grants.
- Important dependency: existing production OAuth only accepts production admins. A pilot-grant-aware OAuth service/configuration is still required and must be verified; no live login, OAuth deployment, grant expansion, new secret, or production change occurred here.
- Portal 36 tests pass; lint/build pass. Six state screen tests and one pilot login test cover scoped listing, cross-state denial, draft/revision save, preserved conflicts, state publish confirmation, session loss, and origin/source-bound pilot sign-in without legacy privilege fallback. Existing backend result remains 73 passing tests.
- Preview currently displays escaped plain text, clearly labelled. Full formatted/captured-media preview, field-error links, browser-back navigation recovery and manual 320/768/1280 keyboard review remain release gates; T012 is intentionally partial rather than marked complete.

## Pilot OAuth and editor recovery improvements — 29 November 2026

- Rechecked local pilot branches and saved task state before resuming. No pilot routes or grants were enabled remotely.
- Added createAuthWorker factory with production authorization as its unchanged default. A separate cloudflare-state-content-auth wrapper admits only the portal target and delegates to fresh pilot editorial session/grant/repository checks. The wrapper uses pilot D1 only; sample configuration starts with chapter disabled and no real IDs/secrets.
- Callback tests cover valid pilot login, replay, revoked/missing/legacy/wrong-state grants and denied source permissions. Backend full suite passed 76 tests; after strengthening popup message serialization, all 13 affected OAuth tests passed again. Existing production OAuth target checks retain their previous semantics.
- Switched portal routing to the data-router provider so useBlocker can protect unsaved edits on browser Back as well as in-app navigation. Added cancellation/confirmation test and production/pilot route regression tests. Added focusable field-error links and escaped limited Markdown preview; unsafe links remain text and uncaptured source media is not requested.
- Focused portal suites passed 11 editor/preview/login tests and 2 routing tests; lint and production build passed. Live OAuth application callback registration, pilot secret/configuration, real identity grants, captured media preview and manual browser/accessibility acceptance remain pending. No production Worker or portal deployment performed.
- Restored Graphify tooling inside ignored .tmp/graphify-runtime because the October executable was unavailable. Added local JSON configuration to graph exclusions. No database, credential, build artifact or local tooling environment is intended for Git publication.
- Final portal full suite passed 42 tests and lint; follow-up routing/editor regression checks also passed after separating edit URLs with an /edit suffix to avoid reserved-create-route collisions. Production build passes. Graphify AST graph refreshed successfully using the local tooling environment; optional SQL/HCL parsers remain unavailable, so those language relationships are not claimed.
