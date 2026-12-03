# Implementation and Acceptance Guide

Status: local API, portal screen, planner and guarded executor implemented. Security remediation and read-only provider verification advanced30 November2026; live writes/manual acceptance/reviewer approval remain pending. No real grants, remote SQL writes, deployment or activation performed. See remediation-status-2026-11-30.md for current evidence; sections below are dated implementation checkpoints.

## Executor and recovery increment — 30 November2026

- Full backend `npm test`:151 passed,0 failed,0 skipped. Executor CLI help ran without credentials. Portal/public runtime source is unchanged; prior80 UI tests/lint/build remain the latest UI evidence.
- Twelve bootstrap plus nine executor/recovery cases passed in SQLite and disposable local D1. Bootstrap rollback also passed with direct `.run()` and no outer batch transaction. Provider HTTP is mocked; actual SQL/trigger behavior is exercised.
- Migration003 and the separate default-dry-run/status/apply executor renew exact target/operator/candidate/schema verification. One guarded INSERT atomically creates owner/latch/audit using database time. Old001/002-only plans must be regenerated; no remote migration ran.
- Lost responses cause only receipt lookup, never automatic writes. Unknown outcomes retain the original plan/operation and private output; expiry permits status but not writing. Later owner revocation remains revoked during status recovery. Result output is reserved before possible submission.
- Local pause/reapply retains grants, editor revocation, revision/latch, audit and bootstrap receipt. It does not complete provider/static-build recovery. See [release readiness](release-readiness.md).

The executor is a local candidate, not independently reviewed or used on a real target. Reviewer/parent recovery/identity/release gates and exact-target authorization remain mandatory. Both switches remain false. Historical checkpoints below describe earlier increments.

## Plan-only bootstrap increment — 2026-11-29

- Tests were written first and initially failed on the absent script. `node --test test/bootstrap-pilot-owner.test.mjs`:12 passed using actual SQLite; the same12 passed with actual disposable local D1 and mocked external providers. Existing owner-rotation/cross-revocation tests remain green.
- Backend `npm test`:142 passed,0 failed,0 skipped. Local `node scripts/bootstrap-pilot-owner.mjs --help` passed without credentials. No portal/public-site code changed in this increment, so prior80 portal tests/lint/build remain the latest relevant UI evidence.
- Fixed read-only inspection verifies target UUID/name against a private allowlist/production denylist, exact migration/schema digests, empty/uninitialized application state, and authenticated human operator/candidate main-admin rights. Candidate numeric ID must be explicitly pinned, not inferred from username alone.
- Private output is exclusive-create `.local.json`, with ten-minute expiry and canonical fingerprint. It contains no tokens or provider response bodies; console emits only status/hash. `--apply`, unknown arguments and custom API hosts are rejected. No real plan was generated in this session.
- Local batch descriptors proved one owner, revision1, permanent latch and one audit event atomically. Concurrent/repeated initialization, stale/nonempty/latch/guard/rate state, changed inputs, expired/modified/wrong-target plans, zero-row insert and audit failure all refuse or roll back. Cloudflare runtime _cf_METADATA is excluded as verified engine bookkeeping; exact application-DDL comparison still rejects unknown objects.

Operator guide: [bootstrap runbook](../../../cms-backend/specs/003-pilot-access-management/bootstrap-runbook.md). A plan/fingerprint is not approval or authority. No remote apply runner exists; before live execution, a narrow executor must be separately reviewed with fresh provider/identity/schema verification and complete parent recovery/release gates. First owner remains an explicit release input; subsequent role changes use the portal. Reviewer checklist markers remain unchanged.

## Management screen increment — 2026-11-29

- Portal full `npm test`:80 passed in19 files. `npm run lint` and `npm run build` passed. Fourteen new page fixtures cover denial, explicit identity confirmation, input invalidation/validation, stale revision preservation, uncertain receipt lookup/same-ID retry, owner self-removal, write pause, permission loss/copy privacy, changed account async isolation, keyboard/navigation guards, expiry, duplicate clicks, mismatched receipts, read outages, audit pagination and capability-gated navigation.
- Backend full `npm test`:130 passed,0 failed,0 skipped. Access HTTP suite now13 cases, including private state options/write-pause metadata. This increment adds no SQL or migration change; the earlier actual local D1 transaction/API evidence remains applicable.
- Route `/pilot-access` is lazy and owner-capability guarded. Existing operational landing priorities are preserved; a pilot-access-only owner reaches this page. Operational owner role alone has no access/navigation.
- Options come from authenticated GET `/v1/access/options`, with strict client validation and no copied state registry. Disabled states can be prepared, with clear disabled-editing text; a write pause disables changes but retains reads.
- Bundle: PilotAccessPage24.13KiB /7.31KiB gzip, loaded only for its route. No dependency or service added, no network polling; audit pages load on demand. Refresh performs fresh session/options/grants reads; mutation endpoints retain independent server authorization.
- All draft/pending state is memory-only and scoped to the current token/actor. Clipboard copying excludes signed proof and bearer token. A fresh sign-in can look up an explicitly saved own-operation ID. A404 after an ambiguous write does not unlock a new mutation; only unchanged same-ID retry or matching committed receipt resolves the pending operation.

T009/T012/T015 are local implementation completion, not human approval or a live-owner exercise. T017 timed real workflow, visual320/768/1280 review, focus/screen-reader and provider acceptance remain open. No browser visual review is claimed by component tests. Initial-owner bootstrap remains next.

## Access API increment — 2026-11-29

- Backend `npm test`:129 passed,0 failed,0 skipped.
- Access HTTP integration suite:12 passed on actual SQLite and12 passed with local D1. The earlier paired local D1 run also passed all13 transaction cases with the new receipt outcome support. Shared database fixtures avoid duplicating the SQL adapter.
- Portal `npm test`:62 passed in18 files; `npm run lint` and `npm run build` passed. The five new access-client tests cover global owner capability, explicit conditional mutation, safe errors/no retries, malformed/cross-scope receipts, null display login and audit privacy.
- Backend API tests cover exact origins, default-off switches, reused usernames, unknown states/repositories, fresh permissions, actor-scoped signed cursors, stale revisions, expired/tampered proofs, deleted subject revocation, self-revocation/receipt denial, per-owner rolling limits, cancelled body reads and a bounded overall response deadline.

`PILOT_ACCESS_ENABLED="false"` and `PILOT_ACCESS_MUTATIONS_ENABLED="false"` are explicit sample defaults. Enable the former only after the backend contract/consumer versions and migration002 are reviewed and deployed to pilot resources; the latter separately controls assignment/revocation POST routes. Authenticated GET operation receipts remain available during a write freeze. Existing content session capability names remain valid. A new owner capability is global, never placed in chapter capability lists or inferred from operational roles.

Access proof/cursor signatures use purpose-separated existing CURSOR_SECRET. No additional service, credential or paid dependency. Permission lookup may require existing operator rights to inspect the state repository; missing rights/invitations/custom-role ambiguity fails closed and is not repaired automatically. No GitHub memberships changed.

An HTTP deadline may race an already submitted D1 batch. Recover with its original actor/operation ID and unchanged payload/If-Match, or read its committed receipt; never automatically generate another ID. The server reauthorizes the actor before replay but does not require still-valid recipient permission or proof bytes for an already committed operation. Manual UI recovery/confirmation and bootstrap implementation remain next tasks.

## Recorded local evidence — 2026-11-29

- Tests were written before their implementation and initially failed on missing modules.
- `node --test cloudflare-state-content-worker/test/access-repository.test.js` from cms-backend:13 passed using actual SQLite.
- Set `CMS_MINIFLARE_MODULE` to the absolute entrypoint of an installed Miniflare4 module (the existing Wrangler installation includes it), then run the same command:13 passed on disposable local D1 bindings. No remote credentials/config used. Loopback access is required; the sandbox initially denied it, and the authorized local rerun passed.
- `node --test cloudflare-state-content-worker/test/access-authorization.test.js`:6 passed with GitHub responses mocked.
- `npm test` from cms-backend:117 passed,0 failed,0 skipped. Runtime Node24; local Miniflare4.20260507.1. No new package dependency added.
- Transaction evidence includes both cross-owner race orderings, simultaneous duplicate requests, owner revoked between preliminary check and transaction, ignored zero-row writes, audit/revision failures, immutable history/latch, capacity and rolling rate-limit expiry.

Foundation checkpoint: migration002 and persistence/authorization modules were local only, with session emission/routes deferred at that time. The subsequent API increment above implements these locally behind default-off switches. Bootstrap, portal screen and live provider acceptance remain pending. User permitted local work with open reviewer items; markers remain unchanged. These checks are not reviewer approval, production migration or provider recovery rehearsal.

## Local sequence

1. Select this feature via `cms/.specify/feature.json`; run Spec Kit prerequisite/consistency review. Backend contract lands before portal consumers. Obtain reviewer requirements decisions without marking their checkboxes on their behalf.
2. Use synthetic GitHub IDs and local SQLite/D1 only. Apply migrations001+002+003+004 from the backend manifest to disposable local DB. Verify schema constraints, notificationCount0, atomic bootstrap request/latch/audit, same-operation retry, stale revisions and forced audit failure rollback. Regenerate older plans. The planner remains read-only; the separate executor defaults dry-run. Real apply requires reviewed exact-target authorization.
3. Exercise owner A/B cross-revocation in both orderings, last-owner removal and stale actor inside the same batch. Do not substitute an in-memory mock for transaction evidence.
4. Mock GitHub type, rename/reuse, permissions, pending invitations, denied inspection and outages. Prove operational admins and state/national editors cannot manage access; prove disabled states confer no content editing.
5. Portal fixtures: explicit subject-ID confirmation, current type/spacing, pending/error/empty/conflict/uncertain states, no automatic new-ID retry, inputs retained. Record manual keyboard, focus, announced errors and 320/768/1280 behavior.
6. Run backend test suite, portal tests/lint/build and parent CMS tests/Hugo build as applicable. Record actual commands/counts/release refs here during implementation, not projected success.

## Recovery and release gates

Rehearse disabling access mutations with existing users/history retained. Content authorization still reads current grants; revoked users remain revoked. Parent approved-build recovery policy and GitHub/notification credential isolation remain mandatory. Record private provider recovery location, exact migration target, named operator, measured usage and thresholds before release. Migration is additive: rollback does not drop audit, reset latch or insert grants.

Initial owner only: operator resolves a human GitHub main-admin identity and reviews a plan fingerprint tied to the exact pilot database. No owner username is needed to author this feature. Subsequent roles are assigned through the portal, after external repository permissions exist. Never expose database/resource identifiers, tokens or real user grant lists in public source. No apply until local tests, reviewer gates and exact-target readiness are complete.

## Acceptance evidence to collect

### West Bengal state-only sign-in repair, 3 December 2026

The owner subsequently confirmed an interactive sign-in as `anand-raj` and visibility of West Bengal in the pilot portal. This completes the sign-in check. Live national and other-state denial checks now pass; local authorization tests also cover them. No invitation notification was expected or sent.

The owner then confirmed National Review and Pilot Access are absent for `anand-raj` and a direct `/national-review` visit shows Unauthorized. The owner subsequently confirmed that the direct Kerala editor URL denies access as `anand-raj`. No state or national content was changed during these read-only checks.

The owner reactivated `anand-raj` (GitHub ID 6112962) through the pilot portal. Read-only pilot D1 inspection showed `state_editor/west-bengal/active=1`, access revision 8. No invitation is emitted by the access route; the pilot content Worker still has `NOTIFICATIONS_ENABLED=false` for state publication dispatch, and portal grants do not invoke that dispatch route. The prior OAuth Worker version `7da9808b-7cad-45f3-8663-636530054746` had the production main target and `enabled=false` for West Bengal, so its target authorization computed zero capabilities for the state-only editor. The owner could still enter due to separate owner/national capabilities; owner login did not prove state-editor login.

Spec Kit prerequisite check passed. OAuth/session authorization tests passed 15/15. A staged config under `.tmp` changed the script hash due to its config location, so it was not deployed. A comparison upload from the original OAuth directory reproduced the live script etag `66dc0490dbf198d82829f2342b86546344eedc3858003520632de405e24a0648`. The final staged version `c3bc9d1a-7d1e-4217-bdf6-a276ade456b8` has that same etag, the same pilot D1, portal origin/target, three OAuth secret names and access flag, and only the content Worker's active West Bengal sandbox `EDITORIAL_REGISTRY`. Wrangler dry-run and actual deployment selected that exact version at 100%; provider read-back confirmed it active. The public OAuth authorize route returned 302 to GitHub, and the pilot portal login route returned 200. D1 grant and revision remained unchanged. Interactive sign-in and live state-only denial checks are confirmed by the owner.

If the OAuth change causes an issue, deploy prior version `7da9808b-7cad-45f3-8663-636530054746` at 100%; it preserves data but deliberately disables state-only sign-in. Do not roll back the content Worker or D1 grant to repair this OAuth-only issue. Before any future pilot sign-in deployment, compare both deployed Worker registries for chapter enabled status, source repository, sandbox main target and exact portal origin. Keep the local ignored OAuth Wrangler config aligned with the active sandbox version; sample configuration remains disabled by default. This repair does not establish production readiness or change reviewer checklist states.

US1/SC001: complete permission matrix including direct API and existing sessions.
US2/SC002: atomic rollback/race/replay evidence and one-audit-per-change assertions.
US3/SC005: bootstrap once, safe rotation, permanent latch and rollback preserving records.
SC003/004: timed healthy workflow and manual accessibility record.
SC006: measured requests/SQL/storage/latency, operating owner and review schedule.
