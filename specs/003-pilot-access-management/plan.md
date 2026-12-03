# Implementation Plan: Pilot Access Management

**Working branch**: `pilot/west-bengal-editor` | **Date**: 2026-11-29 | **Spec**: [spec.md](spec.md)
Spec Kit selects the feature directory; its reported feature identifier does not imply a new Git branch.

## Summary

Add owner-only access management to the existing pilot Worker and central portal. Keep existing `editorial_grants` authoritative for content authorization. Add a separate access API, atomic revision/audit storage and targeted first-owner bootstrap. No production administrator behavior or public publishing changes.

West Bengal-only access acceptance: the live pilot content Worker currently serves sandbox version `12eb4eef-ea48-4909-88a2-1435cce0503d` with `PILOT_ACCESS_ENABLED=true`, `PILOT_ACCESS_MUTATIONS_ENABLED=false` and notifications off. Stage an otherwise identical version with only mutation flag true, inspect all binding names/registry/secret presence and deploy that exact version after a dry run. The owner uses the portal's resolve/preview/confirm flow for a state_editor grant; no direct SQL mutation. Read back active role/state, audit revision and denied main/other-state capabilities under the target identity. Restore the mutation-off version after the assignment/revocation checks, retaining access history; rollback of the entire pilot remains the earlier disabled version recorded by parent002. GitHub repository permissions remain an independent prerequisite and are not granted by this Worker switch. This is a configuration-only acceptance window under existing FR-001/002/008/012 and T023/T024, not a new contract or feature.

Sign-in repair: D1 contains the owner's `anand-raj` West Bengal grant at revision 8, while OAuth Worker version `7da9808b-7cad-45f3-8663-636530054746` still has `enabled=false` and production `mainRepository`. OAuth authorizes the portal target using session capabilities derived from its own registry, which blocks the state-only account before portal login. Stage an OAuth version changing only `EDITORIAL_REGISTRY` to the active content Worker registry; retain the same portal target, origin, D1 and OAuth secret bindings. Run local OAuth/session tests, inspect the staged version and dry-run exact deployment. Verify the public OAuth entry point and require the target's interactive sign-in for end-to-end acceptance. Revert to the old OAuth version if new login fails; that version disables state-only sign-in. Keep notifications off and explain that no invitation is sent.

## Technical Context

**Language/Version**: existing JavaScript ES modules and React/JSX; bootstrap CLI/test runtime Node24+ for node:sqlite. Worker and portal deployment runtimes unchanged.
**Primary dependencies**: existing Worker/D1, GitHub REST and portal router/components; no new runtime library.
**Storage**: existing isolated pilot D1, additive migration after 001; no R2 requirement.
**Testing**: Node, actual SQLite transactions, local D1 binding integration, portal Vitest and manual accessibility acceptance.
**Target Platform / Project Type**: Cloudflare Worker API and static admin SPA.
**Performance Goals**: healthy owner assignment within two minutes; upstream10s/overall60s deadlines.
**Constraints / Scale**: 100 people, ten changes/day, 1,000 grant tuples, indexed pagination20/50, ten resolve/mutation requests per actor/minute.

## Cost Impact and Guardrails

Convergence follow-ups C9/C10/C11 (2026-11-30): use a compatible maintained shadcn update to remove the affected scaffolding dependency chain while retaining its imported stylesheet; no forced transitive major override or new runtime service. Exclude backend .tmp bundles/maps through .gitignore before staging. Reconcile current documentation/migration003 status while retaining dated historical results. Re-run dependency audit and portal regressions plus final source hygiene checks; these local fixes do not close external review/provider/manual gates.

Reuse existing Worker/D1. Ten changes/day implies approximately300 audit rows/month plus resolution/list calls and indexed SQL. No public build, R2 traffic or extra database per change. These are usage assumptions, not pricing guarantees. Measure actual bytes/read-write counts/latency before activation. Review at10,000 audit rows (no automatic deletion), 80% quota or2x baseline latency. Repository maintainer owns weekly pilot and30-day review until a named operator is recorded. Exit by disabling management while retaining grants/history and established private recovery exports. Cost cannot weaken security or audit retention.

## Constitution Check

Pre-research and post-design: static public content unaffected; established theme/WCAG requirements; immutable IDs, strict schema, private minimal audit/retention; backend-owned versioned contract before consumers; independently testable acceptance; existing infrastructure. User authorized local implementation while review markers remain open. This local sequencing allowance is owned by the repository maintainer and expires before consumer merge/deployment; it does not weaken authorization or constitute reviewer approval. Reviewer security/UX approval and live provider acceptance remain outstanding; parent activation gates remain mandatory.

## Project Structure

C7 manual-review support: a separate admin-portal/local-preview Vite entry serves the real Pilot Access page and portal shell with synthetic in-memory identity/options/grants/audit operations only. Bind127.0.0.1, reject build mode, block API fetches, and never import this entry/config into the production application. Keep production AuthProvider and API modules unchanged. This supports responsive/keyboard checks, not OAuth, live permission, provider mutation or screen-reader certification. Verify production build excludes the fixture marker and preview config refuses build.

This directory: spec, research, data model, contract pointer, quickstart, checklists and tasks. Authoritative contract: `cms-backend/specs/003-pilot-access-management/contracts/access-v1.md`.

Source ownership (API/UI, planner and executor implemented locally; no live execution):

```text
cms-backend/pilot-migrations/002_editorial_access_management.sql
cms-backend/cloudflare-state-content-worker/{access-authorization,access-repository,access-routes}.js
cms-backend/cloudflare-state-content-worker/test/access-*.test.js
cms-backend/scripts/bootstrap-pilot-owner.mjs
cms-backend/scripts/apply-pilot-owner.mjs
cms-backend/pilot-migrations/003_owner_bootstrap.sql
admin-portal/src/lib/pilot-access-api.js
admin-portal/src/pages/PilotAccessPage.jsx
admin-portal/src/test/pilot-access.test.jsx
cms-automation/docs/plans/pilot-access-management.md
```

Reuse strict JSON, CORS, session and UI primitives. Factor shared GitHub validation only with regression coverage. Access authorization must work without an enabled state, separately from the state-scoped content authorizer.

Route delivery includes read/resolve/assign/revoke/audit/own-operation together, with endpoint tests before code (T006/T010), shared owner authorization/GitHub requests and domain-separated HMAC tokens. Default-off PILOT_ACCESS_ENABLED gates routes and global session capability; PILOT_ACCESS_MUTATIONS_ENABLED independently freezes grant writes. Portal client accepts the additive global capability before backend emission is enabled. The subsequent UI increment adds lazy owner-only navigation and authenticated options. Atomic read batches bind pagination to one global revision; stored immutable receipt enables response-loss recovery before current target/proof checks.

## Delivery and Recovery

Notification compatibility follow-up2026-11-30: use the authoritative backend migration manifest001-004 for planner and fixtures. Include notificationCount0 in the private plan/inspection and bootstrap guard; no relaxation of exact-schema verification. Reject/regenerate older plans. Notifications remain paused until initial-owner/bootstrap and independent release acceptance; receipt cleanup never touches access history. This is a parent002 notification feature dependency, not a new access API operation.

Bootstrap increment T013/T014: read-only plan CLI plus separately testable SQL batch descriptors, no remote apply path. Private target allowlist and production denylist pin resource identity, while fixed Cloudflare inspection SQL verifies schema/empty state. Compare schema metadata against the exact local migrations using disposable Node SQLite; unexpected DDL or business tables require reconciliation, not automatic repair. Verify operator and candidate human GitHub IDs/main-admin rights, including an explicitly expected candidate ID. Canonical fingerprint covers target, schema/migration digests, identities, operation and ten-minute expiry. Exclusive-create ignored local output has no credentials. Guarded batch descriptors are tested only against disposable SQLite/local D1, with rollback/race/repeat-initialization fixtures. No provider calls using live credentials are needed to implement this increment.

T022 now has a local executor candidate and integration evidence. It renews target/authority checks and handles uncertain outcomes through receipts without automatic write retries. This is not independent review or live bootstrap completion; T001/T002/T020 and parent recovery/release gates remain prerequisites.

T022 implementation choice: do not equate REST batch shape with the documented Worker binding rollback contract. Migration003 puts one-time initialization behind a singleton INSERT trigger, including server-clock expiry and exact-schema/empty-state assertions. Planner and executor share strict validation/provider checks. Dry-run/status are read-only; apply sends one fixed parameterized INSERT and then inspects its original receipt. Preserve revoked state and treat absent receipt after submission as uncertain. Use local D1 to test the actual statement/trigger rather than mocking atomicity; provider HTTP is simulated over the real local DB for executor acceptance. No new service or public route. Local pause/reapply/status rehearsal contributes evidence to T018 but cannot replace parent provider/static-build recovery acceptance.

UI increment T009/T012/T015: lazy /pilot-access route and navigation use the separate server-derived global capability. Page refreshes session before reading private lists. Authenticated options supply state labels and write-pause status; no duplicated state registry. Assignment/revocation use a visible identity/reason review before explicit confirmation, invalidated by input changes, refresh, expiry or conflicts. Owner removal requires another numeric owner ID and warns on self-removal. Keep a frozen pending operation after ambiguous errors; check its receipt or explicitly retry unchanged. Preserve local inputs after failures, support copy without credential/proof bytes, and ignore obsolete async responses across user/page lifetimes. Accessibility/manual responsive review remains a release gate after component coverage.

Contract/review -> migration/transaction tests -> authorization/service/plan-only bootstrap -> portal -> local D1 and regression acceptance -> provider rehearsal -> exact bootstrap/deployment review. Disable mutations on rollback; never drop history/reactivate grants. Preserve parent frozen-public-build policy. Real names, grants, provider changes and activation are outside this design step.

## Complexity Tracking

No exception. Global revision deliberately serializes this small workload; separate access endpoints avoid coupling content operations to membership management. No bulk operations or new service.
