# Tasks: Pilot Access Management

Input: spec.md, plan.md, research.md, data-model.md and backend-owned access-v1. Tests explicitly required by FR-013. Paths include owning repositories. Review markers are not implementation completion.

Local implementation authorized by the user's subsequent "proceed", with the 12 open reviewer items disclosed. Review/contract landing remains open before consumer merge/deployment. This local-only sequencing exception does not approve checklist items or live writes.

## Phase 1 — Contract and requirements review

- [ ] T001 Review/land authoritative contract in cms-backend/specs/003-pilot-access-management/contracts/access-v1.md before consumers; reconcile cms/specs/003-pilot-access-management/contracts/README.md. [FR-001–014]
- [ ] T002 Obtain reviewer security/UX requirements decisions in cms/specs/003-pilot-access-management/checklists/security-ux.md; preserve reviewer marker ownership. [FR-001–014]

## Phase 2 — Blocking foundation

- [x] T003 Write schema/atomicity fixtures first in cms-backend/cloudflare-state-content-worker/test/access-repository.test.js; cover zero-row, stale actor/revision, audit failure and cross-owner races in both orders against actual SQLite and local D1. [FR-005–006, FR-013; SC-002]
- [x] T004 Implement additive schema in cms-backend/pilot-migrations/002_editorial_access_management.sql and atomic repository in cms-backend/cloudflare-state-content-worker/access-repository.js, including bounded cross-isolate limiter choice, audit indexes, operation fingerprint/replay and capacity handling. Record binding/SQL cost choice in cms/specs/003-pilot-access-management/research.md. [FR-004–009, FR-011–012]
- [x] T005 Add owner/main-admin/Origin/disabled-state session tests in cms-backend/cloudflare-state-content-worker/test/access-authorization.test.js before implementing cms-backend/cloudflare-state-content-worker/access-authorization.js and additive authorization.js/session capability. Preserve existing content permissions. [FR-001–003, FR-013; SC-001]

Foundation complete only when atomicity is demonstrated with actual transaction behavior. No remote migration/grant write in these tasks.

T003/T004 pass13 transaction scenarios in SQLite and local D1. T005 includes feature-gated global session capability with strict portal compatibility in T008. API, screen and plan-only bootstrap are implemented locally; both enable switches remain false and migration002 has not been applied remotely. Latest backend full suite:142 passed, no skips. Earlier foundation/API checkpoints had117/129 tests. A live bootstrap executor remains separately tracked in T022.

## Phase 3 — US1: Assign scoped access (P1)

Goal: owner prepares state/national assignments; independent test uses synthetic accounts and unrelated repository denial.

- [x] T006 [US1] Write resolve/assign contract tests in cms-backend/cloudflare-state-content-worker/test/access-routes.test.js for human IDs, rename/reuse, custom permission ambiguity, outages, proofs, strict inputs and disabled-state preparation. [FR-001–004, FR-011, FR-013]
- [x] T007 [US1] Implement resolve/list/assign routes in cms-backend/cloudflare-state-content-worker/access-routes.js and integrate index.js with default-off write binding, exact CORS and bounded errors; no repository membership changes. [FR-001–005, FR-009, FR-011]
- [x] T008 [US1] Add validated API client/session compatibility and tests in admin-portal/src/lib/pilot-access-api.js, src/lib/authz.js and src/test/pilot-access-api.test.js; support access:manage without enabled states. [FR-001, FR-007, FR-010]
- [x] T009 [US1] Write assignment/denial/empty/error component fixtures in admin-portal/src/test/pilot-access.test.jsx before implementing owner-only admin-portal/src/pages/PilotAccessPage.jsx and existing router/navigation integration. Reuse established controls and typography; confirm immutable ID. [FR-002–004, FR-010; SC-001, SC-003]

## Phase 4 — US2: Revoke and reconcile (P1)

Goal: one accountable transition despite concurrency/retry; independent tests seed grants without relying on the assignment UI.

- [x] T010 [US2] Add revoke/regrant/audit/operation tests in cms-backend/cloudflare-state-content-worker/test/access-routes.test.js covering stale cursors, lost responses, changed payload reuse, removed target rights and revoked actor retries. [FR-004–007, FR-009, FR-013; SC-002]
- [x] T011 [US2] Implement revoke/audit/own-operation routes in cms-backend/cloudflare-state-content-worker/access-routes.js with current authorization, exact replay and indexed pagination. [FR-004–007, FR-009, FR-011]
- [x] T012 [US2] Extend admin-portal/src/pages/PilotAccessPage.jsx and src/test/pilot-access.test.jsx for reasons/audit, explicit revoke, preserved conflict values, deliberate refresh and uncertain-response receipt recovery. [FR-007, FR-010; SC-003–004]

## Phase 5 — US3: Establish and rotate owners (P1)

Goal: bootstrap once, rotate safely; independent test starts with empty disposable DB and two synthetic main admins.

- [x] T013 [US3] Add bootstrap/latch/target-mismatch/nonempty-DB tests in cms-backend/test/bootstrap-pilot-owner.test.mjs and owner-rotation fixtures in cms-backend/cloudflare-state-content-worker/test/access-repository.test.js before implementation. [FR-006, FR-008, FR-013; SC-002]
- [x] T014 [US3] Implement plan-only cms-backend/scripts/bootstrap-pilot-owner.mjs, requiring exact pilot-target fingerprint and separate reviewed apply; atomically initialize owner/revision/latch/audit, never copy production admins. [FR-008–009]
- [x] T015 [US3] Integrate remaining-owner revalidation/self-revocation in cms-backend/cloudflare-state-content-worker/access-routes.js and owner confirmation/denial states in admin-portal/src/pages/PilotAccessPage.jsx; extend src/test/pilot-access.test.jsx. [FR-006, FR-010; SC-001–002]

## Phase 6 — Regression, recovery and release preparation

- [ ] T016 Record backend, portal test/lint/build and relevant parent CMS/Hugo regression outcomes in cms/specs/003-pilot-access-management/quickstart.md. Include production-admin compatibility and all FR-013 failures. [FR-013; SC-001–002]
- [ ] T017 Record timed workflow, keyboard/focus/status/errors and 320/768/1280 manual review in cms/specs/003-pilot-access-management/quickstart.md. [FR-010; SC-003–004]
- [ ] T018 Rehearse mutation-disable rollback retaining grants/audit/latch and revoked access; reconcile parent recovery and frozen public artifact constraints in cms/specs/003-pilot-access-management/quickstart.md and cms-automation/docs/plans/pilot-access-management.md. [FR-012; SC-005]
- [ ] T019 Record named operator, actual requests/SQL/storage/latency, quotas, retention disposition process and weekly/30-day review in cms/specs/003-pilot-access-management/quickstart.md. [FR-009, FR-014; SC-006]
- [ ] T020 Prepare exact-target deployment/bootstrap review and parent activation dependencies in cms/specs/002-central-state-editor/provisioning.md. Verify external GitHub isolation and notification credentials separately; no remote apply or live activation is included in this task. [FR-003, FR-008, FR-012–014]
- [ ] T021 Refresh Graphify, sanitized automation context and release evidence in cms-automation/docs/plans/pilot-access-management.md; rerun Spec Kit consistency analysis and record reviewed refs in cms/specs/003-pilot-access-management/quickstart.md. [FR-013–014]
- [x] T022 Implement and locally validate a narrow live-bootstrap executor candidate in cms-backend/scripts/apply-pilot-owner.mjs and test/apply-pilot-owner.test.mjs, requiring renewed provider/identity/schema evidence, exact target, unexpired approved fingerprint and safe uncertain-outcome recovery. Independent review remains T001/T002/T020, not approved by this marker. Preserve the read-only planner; no remote apply without later exact-target authorization. Link live execution to parent cms/specs/002-central-state-editor/provisioning.md/T024. [FR-008–009, FR-012–013]

## Dependencies and execution order

Latest executor increment: T022 local code/tests complete. Migration003 makes initialization one atomic SQL statement with guarded triggers and server-clock expiry, without assuming REST batch guarantees. Planner pins001–003/bootstrapCount0; older plans need regeneration. Twelve bootstrap plus nine executor/recovery cases passed on SQLite/local D1, with bootstrap faults tested without an outer batch; backend151 passed. T018 has local pause/reapply/no-reactivation evidence but remains open for provider/public-artifact recovery. See release-readiness.md for remaining review/manual/identity/cost/backup/notification/source gates. No real target/identity query, apply, migration or deployment occurred; both switches remain false. Historical increment notes below describe earlier checkpoints.

Bootstrap increment completes T013/T014 locally. CLI only prepares an expiring private plan after fixed read-only provider verification; no remote apply command/adapter or public endpoint exists. Pure batch descriptors are tested atomically in disposable SQLite and local D1. Twelve bootstrap cases pass in both modes; backend full suite142 passed. Exact application schema excludes explicitly known engine bookkeeping, including D1's verified _cf_METADATA table; unexpected tables still fail. Tests cover production denylist/metadata mismatch, ID reuse/nonhuman/permission downgrade, initialized/dirty state, caller-input mutation, simultaneous/repeated bootstrap, injected write faults, expiry/hash/target mismatch and private exclusive output. No real provider resources/identities were queried and no plan for a real owner was created. See cms-backend/specs/003-pilot-access-management/bootstrap-runbook.md. Remaining steps are T001/T002 reviews and T016–T021 operational/manual/recovery/release acceptance, including an independently reviewed executor if live bootstrap is later authorized.

Consistency review explicitly tracks the missing remote executor as T022; plan-only tooling does not fulfill live activation. Its code can be prepared locally after contract/recovery design review, but actual provider execution belongs to a later exact-target authorization. T022 and parent recovery/identity/release checks block live bootstrap/activation. No dependency is satisfied by merely possessing a plan fingerprint.

UI increment completes T009/T012/T015 locally, using synthetic existing owners; initial-owner bootstrap remains T013/T014. Authenticated options were added to the backend-owned contract before the screen consumed them, avoiding a duplicate state registry and exposing write-pause status. Fourteen page tests plus routing/authz/client fixtures pass. Latest complete suites: portal80 and backend130, no skips; portal lint/build pass. T017 manual320/768/1280 and real assistive-technology/provider acceptance remain open. Next step is plan-only bootstrap tooling and its tests, followed by remaining recovery/review/release gates. Nothing enabled, deployed, granted or pushed.

API increment advanced backend T010/T011 before the T009 screen: grant/revoke/audit/recovery are together behind default-off flags. T005 session emission follows strict consumer compatibility in T008. The subsequent UI increment above implements the screen and owner confirmation. T001/T002 reviewer/landing gates remain open; no live activation implied.

T001–002 precede foundation. T003 tests precede T004; T005 establishes owner auth before routes. US1 T006–009 follows foundation. US2 T010–012 shares routes/screen, so implementation is sequential after US1; its acceptance remains independently seeded. US3 tests/tooling T013–014 can be developed after foundation, but T015 shares routes/screen and follows US2. Final T016–021 follows all stories. No task pair is marked parallel because shared file/auth contracts dominate this small change; no agents assumed.

MVP is a disabled local service and synthetic portal, never a live assignment-only rollout without revocation/owner safeguards. Write tests first and observe relevant failures before implementation. Review actual deltas/recovery before commit/push/deploy; no automatic activation.

State-only sign-in follow-up (3 December 2026): [x] Confirm D1 grant for GitHub ID 6112962 is active at access revision 8 and notification dispatch is disabled; [x] identify OAuth version `7da9808b-7cad-45f3-8663-636530054746` with disabled West Bengal chapter and production main target as the state-only sign-in blocker; [x] stage/test/deploy an OAuth registry-only correction matching the active content Worker while preserving D1, origin, target and secret names; [x] owner confirms interactive sign-in as `anand-raj` and visibility of West Bengal; [x] National Review and Pilot Access hidden and direct National Review route unauthorized as anand-raj; [x] direct Kerala editor denied as anand-raj; [x] record failure/rollback evidence in quickstart. Consistency: this refines existing exact-grant and state-only acceptance requirements, changes no editorial API contract, and leaves reviewer-owned checklist markers unchanged.

## Phase 7: Convergence

West Bengal-only portal grant acceptance (2 December 2026): [x] pin current pilot Worker, D1 access revision and target GitHub permissions; [x] stage/test/read back a mutation-enabled Worker version with all other flags, registry, bindings and secrets unchanged; [ ] owner assigns a West Bengal-only grant through portal with immutable identity confirmation; [ ] target signs in and verifies own-state save and direct denial of national/other-state operations; [ ] owner revokes and verifies immediate denial, then restores mutation-off Worker version without dropping grant/audit history. `anand-raj` (GitHub ID 6112962) has write on West Bengal, read on main/Karnataka/Kerala and sandbox public repository, and an inactive West Bengal state_editor grant. Verify the username and immutable ID in the portal before mutation. Existing reviewer checklist markers remain open and this sandbox test does not establish production readiness.

Provider evidence: access D1 revision 7 before activation; prior Worker version `12eb4eef-ea48-4909-88a2-1435cce0503d` at 100%. Access tests 32/32 passed. Version `2751fa2d-ccb9-495e-803a-56d26643f85c` has the same script etag, D1/R2 bindings, registry, cursor/preview secret names and notification-off flag, with only `PILOT_ACCESS_MUTATIONS_ENABLED=true`. Wrangler dry-run and actual deployment both selected it at 100%. No grant was made by this deployment; owner/target acceptance and later mutation-off rollback remain open.

Review date: 2026-11-30. Existing tasks and reviewer checkboxes are unchanged. Follow-ups describe remaining work, not approval or deployment. Evidence: convergence-security-review-2026-11-30.md. Parent002 owns legacy rendering, editorial Origin and publication/recovery gaps.

- [ ] T023 Close T001/T002/T020/T021 with reviewed backend-owned access-v1/executor, contract-before-consumer release refs, a privately verified exact pilot target/initial human owner and independent parent activation evidence. Preserve all twelve reviewer-owned markers until their owner records decisions. No bootstrap apply, grant, migration or flag change is authorized by this review. [C6; FR-001-FR-009, FR-012-FR-014; plan: delivery and recovery] (partial)
- [ ] T024 Complete T017 with timed owner assignment/revocation, keyboard/focus/status/error recovery, assistive-technology checks and 320/768/1280 visual evidence for admin-portal/src/pages/PilotAccessPage.jsx; distinguish component fixtures from browser/manual and real-provider acceptance. [C7; FR-010, FR-013; SC-003-SC-004] (partial)
- [ ] T025 Complete T019 with named operator, measured Worker/D1 requests/SQL/storage/latency, quota thresholds and weekly/30-day review plus retention disposition; estimates and local transaction tests do not establish an actual pilot usage baseline. [C8; FR-009, FR-011, FR-014; SC-006] (partial)
- [x] T026 Resolve moderate GHSA-g3hv-75wg-m249 in admin-portal/package.json and package-lock.json through a compatible maintained upstream update or justified removal of unused scaffolding tooling; do not force an unreviewed transitive major override. Repeat full audit, portal tests/lint/build and record production-only audit separately. [C9; Constitution IV-V; FR-013; plan: technical dependencies] (partial)
- [x] T027 Exclude generated .tmp Worker bundles/maps through cms-backend/.gitignore, inspect the exact staged patch and repeat secret/sensitive-file checks before publishing. Completed30 November2026: staged candidates exclude bundles, private configs, databases and recovery files; only previously reviewed synthetic fixture secret matches remain. Local configs, databases and recovery files stay out of Git. [C10; Constitution IV; FR-009, FR-013; T021 release hygiene]
- [x] T028 Reconcile current status text in parent002 spec/plan/tasks, backend access-v1 contract and feature003 quickstart with the implemented local executor, all three migrations and remaining release gates; keep historical evidence labelled and avoid claiming live completion. Record current validation through T016/T021. [C11; FR-013; plan: delivery and recovery; T001, T016, T021] (partial)

Remediation evidence30 November2026: C1/C2/C9/C11 corrected locally; C10 ignore fix implemented but exact staged review remains a future commit gate. Public artifact retention/inventory and a separate synthetic access preview are prepared; provider/manual acceptance stays open. Read-only owner/target observations did not apply schema/grants. See remediation-status-2026-11-30.md. Existing parent/executor recovery gates remain in force; no commit/push/deploy/activation is implied.
