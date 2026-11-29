# Tasks: West Bengal Central State Editor Pilot

Date: 2026-10-31. Paths are workspace-relative and identify owning repository. Tests required by spec acceptance and constitutions. Unchecked tasks are not implemented. No hooks configured.

## Phase 1 — Setup and design closure

- [x] T001 Resolve exact JSON request/response/error schemas and cursor rules in cms-backend/specs/002-state-content-pilot/contracts/editorial-v1.md; include version=1, content ID "3–80 lowercase alphanumeric/single hyphens", 40-hex commit/blob and SHA-256 hash fixtures. [FR-005, FR-008]
- [x] T002 Specify asset allowlist, redirects, timeouts, SSRF and markup rejection in cms-backend/specs/002-state-content-pilot/contracts/editorial-v1.md and add representative fixtures under its fixtures/ directory. [FR-007–008]
- [x] T003 Define list/editor/review loading, empty, error, A/B comparison and release-status layouts in cms/specs/002-central-state-editor/design/editor-layout.md using existing admin components. [FR-013]
- [ ] T004 Record reviewer outcomes in cms/specs/002-central-state-editor/checklists/security-api.md and checklists/ux.md; rerun consistency analysis before source implementation. [FR-002–015]

## Phase 2 — Foundations

- [x] T005 Add isolated local constraint tests in cms-backend/test/pilot-grants.test.js for positive immutable identity, role "state_editor/national_editor/owner", exact state only for state_editor, active/revoked status, uniqueness and no default user. [FR-002]
- [x] T006 Implement cms-backend/pilot-migrations/001_editorial_grants.sql with only editorial grants, audit timestamps and explicit unique identity/role/state tuple; no members/registrations or production seed data. [FR-002]
- [x] T007 Add registry schema/fixtures in cms-backend/shared/editorial-schema.js and cms-backend/shared/test/editorial-schema.test.js; enabled=false and collections exactly articles/news/events; content max "256 KiB". [FR-001, FR-008, FR-010]

## Phase 3 — US1: State-scoped editing

Goal: West Bengal edits its own content; other-state/national changes denied. Independent test: identity matrix plus stale save through direct requests.

- [x] T008 [US1] Add identity/path/permission/revocation cases in cms-backend/cloudflare-state-content-worker/test/authorization.test.js, including uncached grants and fresh repository permission. [FR-002–003; SC-001]
- [x] T009 [US1] Implement scoped session/grant checks in cms-backend/cloudflare-state-content-worker/authorization.js; derive targets from reviewed registry, deny unknown role/state, no production-role inference. [FR-002–004]
- [x] T010 [US1] Implement list/get/conditional create-update and safe derived paths in cms-backend/cloudflare-state-content-worker/repository.js and index.js with paged limit "50" and bounded errors. [FR-003, FR-008–009]
- [x] T011 [US1] Add validated pilot API client/session capabilities in admin-portal/src/lib/editorial-api.js and src/lib/authz.js without changing production users' existing access. [FR-002, FR-013]
- [ ] T012 [US1] Implement state list/editor routes in admin-portal/src/pages/StateContentPage.jsx and StateContentEditorPage.jsx; tests in src/test/state-editor.test.jsx cover own-state saves, hidden/denied controls, validation and unsaved conflict recovery. [FR-003, FR-013]

  Local screens now include browser-back blocking, linked field errors, and safe limited Markdown preview. Pilot OAuth authorizer and callback tests are implemented locally without querying production admins. T012 remains open for immutable captured-media preview, remaining event-field error details, manual accessibility/responsive checks, and live pilot OAuth registration/configuration/identity acceptance. Source media is intentionally not fetched by the browser preview.

## Phase 4 — US2: National exact-revision approval

Goal: approved A survives current state B. Independent test: approve, change text/media/slug, replace approval and withdraw; inspect national outputs and destinations.

- [ ] T013 [US2] Add preview/signature/expiry/source-change/atomic-write fixtures in cms-backend/cloudflare-state-content-worker/test/approvals.test.js; identity-bound "10-minute" preview and no token-only authority. [FR-005–009]
- [ ] T014 [US2] Implement immutable snapshot/asset capture in cms-backend/cloudflare-state-content-worker/snapshots.js with "100 assets" and "50 MiB total assets" limits; fail closed, record safe orphan recovery. [FR-006–008]
- [ ] T015 [US2] Implement national approve/replace/withdraw in cms-backend/cloudflare-state-content-worker/approvals.js using main branch CAS, explicit national/owner grants, main write permission and derived reviewer/time. [FR-004–009]
- [ ] T016 [US2] Add disabled West Bengal registry and approval manifest in cms/data/chapters.json and data/national-approvals.json; preserve existing state routes and no legacy auto-approval. [FR-001, FR-004–005, FR-010–011]
- [ ] T017 [US2] Implement collision-safe pinned inputs and snapshot validation in cms/scripts/resolve-state-inputs.mjs and validate-national-snapshots.mjs; test missing refs/media and collisions in cms/tests/editorial-inputs.test.mjs. [FR-008, FR-010–011, FR-014; SC-007]
- [ ] T018 [US2] Implement approved national destinations and shared inclusion predicate in cms/layouts/approved-states/ and layouts/partials/national-eligible.html; integrate homepage/list/search/feed/taxonomy consumers and tests in cms/tests/national-approval.test.mjs. [FR-004, FR-006, FR-011; SC-002–003]
- [ ] T019 [US2] Implement preview/A-B review/approve/withdraw UI in admin-portal/src/pages/NationalReviewPage.jsx with caller/error/release statuses and tests in src/test/national-review.test.jsx. [FR-009, FR-013; SC-006]

## Phase 5 — US3: Recovery

Goal: baseline restoration without content loss. Independent test: timed reversal with pilot-created content and existing state editors.

- [ ] T020 [US3] Complete actual deployment/configuration/D1 recovery/R2 retention evidence in cms/specs/002-central-state-editor/restore-baseline.md, with private identifiers/archives stored outside Git. [FR-012, FR-014]
- [ ] T021 [US3] Implement plan-only disable/restore checks in cms-automation/scripts/pilot-recovery.mjs and test/pilot-recovery.test.mjs; prohibit deletion/reset and preserve approved history. [FR-012; SC-005]
- [ ] T022 [US3] Rehearse restoration within "30 minutes excluding provider outage" and record actual outcomes in cms/specs/002-central-state-editor/provisioning.md. Clearly report legacy national-selection behavior on full rollback. [SC-005]

## Phase 6 — US4: One editor release and controlled rollout

Goal: central fix reaches pilot without state editor deployment. Independent test: release one version and verify existing states unchanged.

- [ ] T023 [US4] Implement collision-refusing plan/apply content-repo template in cms-automation/scripts/provision-chapter.mjs and templates/state-content/; resolve cms-west-bengal visibility and live immutable editor IDs before remote grants. [FR-001, FR-010]
- [ ] T024 [US4] Apply tested schema only to pilot D1, bind only pilot Worker, configure exact approved portal origin and notification targets; record actual resources in cms/specs/002-central-state-editor/provisioning.md without secrets. [FR-001–002, FR-012]
- [ ] T025 [US4] Demonstrate shared editor release without state asset updates and record production regression, permission matrix and dispatch behavior in cms/specs/002-central-state-editor/quickstart.md. [SC-004]

## Phase 7 — Cross-cutting verification

- [ ] T026 Run backend tests, portal tests/lint/build and Hugo checks; record keyboard/320/768/1280 review and authenticated acceptance evidence in cms/specs/002-central-state-editor/quickstart.md. [FR-013–014; SC-001–007]
- [ ] T027 Record usage baseline, owner, weekly and 30-day review, 80% quota/2x build-duration thresholds in cms/specs/002-central-state-editor/provisioning.md before enabling registry. [FR-015]
- [ ] T028 Update graph/context and record reviewed release refs in cms/specs/002-central-state-editor/provisioning.md; activate West Bengal only after recovery, contract and identity gates pass. [FR-001, FR-012, FR-014]

## Dependencies and parallel opportunities

T001–004 block source implementation; T005–007 block services. US2 requires the scoped source reads from US1; US3 operational preparation can proceed independently, but rehearsal needs built artifacts. US4 activation requires US1–3 and final checks. Within US1, API client/UI fixtures can be prepared separately from service after contract closure. Within US2, public snapshot fixtures and portal review fixtures can proceed separately after contract closure; final integration is sequential. No parallel agents are assumed or required.

MVP is disabled/local US1 with synthetic grants, not a live partial security rollout. No remote schema or grant writes before local schema tests, reviewed contract and T004 pass.
