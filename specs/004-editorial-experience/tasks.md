# Tasks: Clear Editorial Portal and Secure Article Editor

Input: spec.md, plan.md, research.md, data-model.md, design/portal-layout.md and backend-owned editorial v1. No implementation is implied by a checked planning task.

## Phase 0 — Scope and review

- [x] T001 Capture 3 December 2026 migration readiness from live read-only provider checks and parent Spec Kit tasks; distinguish West Bengal sandbox success from production migration. [FR-013; research]
- [x] T002 Record user choice of visual safe Markdown, current editor/Sveltia gap, role-based layout proposal and security boundaries. [FR-001–012; spec, plan, design]
- [ ] T003 Obtain independent security/UX decisions in checklists/security-ux.md. Preserve reviewer ownership and explicitly resolve open requirements-quality items. [FR-004–013]
- [ ] T004 Review the layout and wording with a nontechnical West Bengal editor, including the pending-build state. Record corrections before Track A deployment. [US1–2; SC-001]

## Phase 1 — Plain-language portal (Track A; no wire-contract change)

- [x] T005 Implement capability-derived landing tasks and rename the three pilot navigation entries in admin-portal. Preserve direct-route and Worker authorization. Local code only; deployment and human UX review remain T008/T004. [US1; FR-001–002]
- [ ] T006 Refactor state list/editor into article-first tasks and clear Draft/Saved for next website update states. Keep technical IDs under Details and preserve copy/conflict/session recovery. Do not claim Live until T016. [US2; FR-002–003, FR-010]
- [ ] T007 Refactor national review and people/access presentation with plain-language exact-revision and scope confirmation, including no-invitation notice. Keep A/B proof, audit and last-owner safeguards. [US5; FR-001–002, FR-010]
- [ ] T008 Add role matrix, keyboard, focus, 320/768/1280 and publication-wording checks; deploy only to the West Bengal portal preview and retain prior version. [SC-001–002, SC-005]

## Phase 2 — Backend-owned editorial v2 contract before consumers

- [ ] T009 Define and review a single authoritative cms-backend editorial v2 contract: closed Markdown grammar, deterministic serialization, v1 compatibility, table/caption representation, article metadata, media routes/lifecycle, release receipts and limits. Reconcile parent contracts before frontend/Hugo consumers. [FR-004–011]
- [ ] T010 Threat-model editor paste/raw mode, URLs, media types, decompression/EXIF, tenant boundaries, R2 objects, stale Git saves, release receipts and national snapshots. Add adversarial fixtures before implementation. [FR-005–009; SC-004]
- [ ] T011 Decide exact static asset transfer with scoped builder identity and no public draft URL. Private R2 staging followed by atomic Git bundle publication is selected; aggregate quotas, orphan cleanup and provider activation remain open. [US4; FR-007–008]
- [ ] T012 Decide release-receipt authority, source-lock matching, artifact digest and unknown/failed state. Coordinate with parent public recovery T032. [US2; FR-003]

## Phase 3 — Safe article editor and media (Track B)

- [ ] T013 Run a pinned/audited Lexical Markdown/clipboard/table/image round-trip spike against v2 grammar. Use a simpler bounded editor if the spike cannot preserve source safely. [US3; FR-004–006]
- [x] T013a Trial pinned MDXEditor on the existing v1 pilot grammar and article fixtures; resolve its Lexical version, package audit, content preservation, source fallback, preview/save parity and bundle size before choosing a portal replacement. Local candidate validation is recorded below; T013 stays open for the full v2 grammar and signed-in pilot acceptance remains T019. [FR-016–019]
- [ ] T014 Implement canonical backend validation/rendering and Hugo parity for new formatting; retain raw HTML/Hugo rejection and old v1 behavior. [FR-004–006, FR-009, FR-011]
- [ ] T015 Implement grant-checked state media staging, hash validation, private draft storage in a separate nonpublic R2 bucket, post-commit immutable public R2 promotion, hash-verified state/national capture and bounded cleanup. Image bytes never enter Git. [US4; FR-007–008]
- [ ] T016 Implement verified release receipt/status service. Portal may show Live only for an exact confirmed source lock. [US2; FR-003]
- [ ] T017 Implement visual article editor, raw Markdown recovery, state asset picker/upload, alt/caption/table controls and accurate preview in portal. [US3–4; FR-004–010]
- [ ] T018 Extend article templates/metadata only for reviewed v2 fields; keep author/tags/hero out of UI until backend/public parity is proven. [FR-011]

## Phase 4 — Pilot acceptance and recovery

- [ ] T019 Run backend/portal/Hugo tests, XSS/media/permission corpus, v1 migration fixtures, accessible manual review and source-preview-public parity. Record exact versions and outcomes in quickstart.md. [SC-001–004]
- [x] T019a Correct excessive preview spacing on repeated empty Markdown lines; compare the screenshot fixture with the public renderer and verify safe links/raw HTML remain inert. Supply missing jsdom clipboard/drag constructors in test setup to keep the rich-paste security test runnable. Record local and pilot deployment evidence separately. This scoped fix does not close T017/T019 or reviewer checks. [FR-005, FR-009, FR-016]
- [ ] T019b Admit fixed-length non-identifying PNG color/density chunks and correct provider-shaped R2 checksum handling in the backend, with adversarial chunk/CRC/order/metadata and missing/mismatched checksum fixtures plus the owner's original PNG as a local-only acceptance case. Verify Worker tests/dry-run, deploy only the isolated pilot Worker with the private image binding, unchanged safety flags and corrected sandbox main repository; recheck the provider version. Then require a successful authenticated upload and saved article revision before a fresh sandbox build. Record safe rollback and provider evidence. [FR-005, FR-007–009, FR-013; SC-004–005]
- [ ] T020 Exercise a West Bengal article from draft through site publication and exact national A/B approval, including changed source, withdrawal, failed build and revoked editor. [SC-002–004]
- [ ] T021 Rehearse independent portal, Worker, R2 and public artifact rollback without deleting approved revisions or restoring state-selected national placement. Record measured usage and operating owner. [SC-005]
- [ ] T022 Review reviewer-owned checklist decisions and parent T020/T022/T026/T027/T031–T033 before any Karnataka/Kerala or production migration. This feature does not close those gates by itself. [FR-013]

## Consistency analysis

US1/FR-001–002 map to T004–008; US2/FR-003 maps to T006/T012/T016/T019–020; US3/FR-004–006 maps to T009–010/T013–014/T017; US4/FR-007–009 maps to T009–011/T014–017; US5/FR-010 maps to T007/T020; FR-011 maps to T009/T014/T018; FR-012–013 map to T003–004/T008/T019–022. No raw HTML, direct state-selected national placement or automatic production cutover is implied. Backend contract and tests must precede consumer implementation; layout work can proceed independently. Reviewer-owned checkboxes remain open.

Local progress 2026-12-03: T006/T007 are partial plain-language wording and status changes; T013/T017 have a bounded v1 visual editor prototype with exact Markdown round-trip gating and plain-text paste. These tasks remain open because the v2 grammar, image/table support, release receipt, broader UX and reviewer checks are not done. The portal package lock also updates a vulnerable transitive `cross-spawn` to an audited version. No Worker, Hugo, R2 or production behavior changed.

Image clarification 2026-12-03: public access was confirmed on `cms-media`; the same-bucket draft premise is invalid. The owner explicitly ruled out storing image bytes in Git. The backend contract therefore uses private R2 staging, metadata-only Git saves, post-commit public R2 promotion and hash-verified static capture. T009/T010/T011/T015/T017/T019 remain open until backend, portal, adversarial validation, provider configuration, cleanup and pilot acceptance are evidenced. Reviewer-owned checks remain open.

Recovery clarification 2026-12-03: T015 also includes idempotent exact-revision repair of failed post-commit promotion, with no second Git write. T017 includes a visible portal recovery action after reloading the saved revision. T019 must verify stale/draft denial and repeated repair. Owner-reviewed reference-scanned cleanup and an edit freeze remain open; no age-only lifecycle deletion is authorized. This clarifies FR-008/FR-014/FR-015 without closing reviewer-owned checklist states.

Continuation 2026-12-07: private R2 bucket and additive isolated pilot D1 quota table are provisioned and read back. Post-commit repair and private-image read authorization are locally tested. T015/T019/T021 remain open for cleanup tooling, full cross-repo/provider tests, CPU and storage measurement, role/browser acceptance and rollback rehearsal. This is provider provisioning, not an image feature deployment or public release.

Preview follow-up 2026-12-07: extend T017/T019 with a regression for unsaved title/body preview updates and external loaded/saved Markdown synchronization. Keep the record as the single source for preview, preserve local unsaved values, and keep reviewer-owned checklist states open. This addresses FR-016 without changing Worker, R2 or public site contracts.

Visual toolbar follow-up 2026-12-07: T017/T019 cover exact preservation of leading/trailing blank lines, visual-mode availability for the saved `test-article`, three heading controls with `#`/`##`/`###` serialization and preview parity, plus continued source-only handling of images and unsupported Markdown. Map to FR-004/FR-017; no backend, Worker or Hugo contract expansion. Reviewer-owned checklist markers remain open.

Live preview/save regression 2026-12-08: T017/T019 also require a visual edit on the saved `test-article` body containing multiple blank paragraphs to change the preview and save payload. Apply syntax admission only at mode entry; never silently suppress a permitted editor change because the previous record is temporarily noncanonical. Allow only extra-empty-line normalization with a visible notice; preserve source recovery and server validation. Map to FR-016/FR-018; reviewer-owned checklist remains open.

Packaged-editor consistency check 2026-12-08: FR-019 maps to T013a and T019; FR-004/005/016–018 remain enforced by admission, server validation, source recovery and save/preview fixtures. No new backend or public renderer grammar is authorized. Reviewer-owned checklist markers and parent migration gates stay open.

Preview-spacing consistency check 2026-12-08: the reported mismatch maps to FR-009/T019a and existing T017/T019. The public renderer is authoritative for the pilot Markdown subset and already drops empty lines, so only the portal preview needs a code change. Keep headings h3/h4/h5, safe links, image capture checks, raw HTML escaping and reviewer-owned checklist markers unchanged. Signed-in visual and public-page acceptance remains open.

PNG compatibility consistency check 2026-12-08: FR-007/T019b maps to the authoritative backend `editorial-media-v1` contract before the Worker implementation. The portal wire shape, state Git metadata, R2 paths, Hugo capture and national revision approval do not change. The provider registry correction restores the parent 002 pilot isolation requirement without delegating national authority. The existing T015/T017/T019/T020 and reviewer-owned security/UX markers remain open until authenticated upload, save, public-byte capture and rollback evidence exist.

R2 retry consistency check 2026-12-08: FR-008/T019b keeps the same closed upload response and content-addressed storage key. Normalize Cloudflare's checksum type rather than bypassing verification; the exact private bytes already match the owner PNG, but Git still has no image reference and the site must not show one until authenticated save and verified build. All reviewer-owned markers stay open.

Preview progress 2026-12-03: the portal candidate was deployed only to the West Bengal Pages preview for T004/T008 testing. Public HTTP, asset MIME/noindex, provider branch/source, unchanged production deployment and unauthenticated browser rendering passed. T004/T008 remain open pending authenticated role/content checks and nontechnical, responsive and accessibility review. The reviewer-owned checklist remains unchanged.
