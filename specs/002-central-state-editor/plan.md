# Implementation Plan: West Bengal Editor Pilot

Date: 2026-10-31; status updated 2026-11-30: local implementation/security remediation in progress; provider/manual/reviewer acceptance and activation remain pending. Spec: spec.md.

## Summary

Extend the existing React portal with shared article/news/event editing through a new pilot content Worker. Keep separate state repositories, existing Karnataka/Kerala editors and one public Hugo deployment. West Bengal only, disabled by default. Pilot D1 holds explicit editorial grants; Git holds content, national approvals and snapshots; R2 holds immutable supporting assets.

## Technical Context

Reuse Node ESM, React/Vite, Hugo, Cloudflare Workers/D1/R2. Canonical backend contract belongs to cms-backend/specs/002-state-content-pilot/contracts/editorial-v1.md. No new framework, paid upgrade or production database copy. Limits: 50 list items/page, 256 KiB content, 100 assets and 50 MiB total assets per approval. Live editor identities and repo visibility require resolution before provisioning.

## Constitution Check

Static-first public site; established UI; explicit server authorization and versioned contract; no credentials in Git/browser persistence; optimistic concurrency; bounded resource use; restoration before activation. Required security/API/UX checklists, tasks and consistency analysis remain gates before application implementation.

## Phase 0: Research Decisions

Use existing portal, not another per-state editor runtime. Separate pilot Worker/D1 is isolation within the existing stack. Check fresh explicit grant and GitHub repository permission per mutation. Do not infer national authority from publication_editor or state grants. Snapshot reviewed text and immutable assets into main-controlled storage so missing/replaced source history cannot substitute latest content. No automatic approval from legacy state flags.

## Phase 1: Design

Approval binds state/collection/stable item ID, exact source commit/blob, snapshot/asset hashes, server-derived reviewer/time and placements. Preview token signed, caller-bound, expires after 10 minutes; recheck permission and source at approval. Atomic Git commit for approval and snapshot using branch-head compare-and-swap. State edits use blob preconditions. National URLs render snapshots, not latest-state pages. Newer source edits await review; withdrawal removes national output after next successful build. Reject mutable assets unless captured. State deletion does not automatically withdraw national snapshots.

## Project Structure

cms: registry, approval manifest, snapshot validator, state input resolver, approved-state layouts and national surface filtering. cms-backend: cloudflare-state-content-worker/, pilot-migrations/, canonical contract and tests. admin-portal: state list/editor and national review pages/client. cms-west-bengal: content/archetypes and minimal notification only. cms-automation: sanitized operational evidence/runbooks.

## Implementation Order

Contract/data model → security/API/UX checklists → tasks/consistency analysis → local schema and synthetic grant tests → isolated authorization/service tests → disabled registry and reproducible collision-safe imports → snapshot rendering → portal integration → provisioning → rollback rehearsal → controlled activation. No copied production grants or member data. Source mutations use server-derived safe paths only.

## Cost Impact and Guardrails

Pilot assumption: <=100 records, <=10 approvals/day; deduplicate immutable assets by hash and coalesce aggregate builds. D1 has no database creation fee, but account-wide usage/storage quotas apply. Track Worker CPU/calls, D1 rows/storage, R2 operations/storage and build minutes weekly and after 30 days. Site maintainer owns review at 80% quota or 2x build-duration baseline. No paid upgrade without approval; never weaken validation for cost. Disable pilot routes for exit; retain audit history/content.

## Recovery Gates

Concrete candidate deployment/recovery sequence: [deployment-recovery-plan.md](deployment-recovery-plan.md). Pin backend8153b7c and the private account/database identities, check name collisions, dry-run the disabled private config, then obtain existing review/recovery evidence before provider writes. Keep migration preparation, disabled deployment, ownership, OAuth, notification migration and production cutover as distinct checkpoints. T041 tracks plan-only preparation; T020/T024 and activation tasks remain open.

Runtime validation follow-up T040: the actual Worker runtime rejects redirect:error. Worker-side GitHub fetches must use redirect:manual and reject non-success/3xx responses before parsing/forwarding credentials; tests assert the edge-supported mode. Apply to notification and existing pilot content/access fetch paths, with denial regressions. Browser/Node operator clients keep their supported redirect:error behavior. This preserves the no-redirect requirement rather than weakening it.

Notification receiver T034-T039: permanent handler in cms-backend/cloudflare-state-content-worker/notifications/ with separate config/identity/store/service boundaries and backend-owned notification-v1. Reuse Worker/DB; add004_notification_receipts.sql and extend planner/test schema pins/empty counts. Pin jose6.2.18 (WebCrypto JWT verification) instead of custom cryptography; backend-only, no browser bundle. Fixed GitHub JWKS with5min cache/30s refresh cooldown, bounded64KiB/20 public RSA keys; upstream5s/overall8s. Receipts hash repository ID/run ID/attempt, max10 new reservations/repository/rolling60s and10,000 live receipts globally; cleanup after24h. One atomic D1 reservation batch, target numeric identity/name/owner verification and one dispatch attempt. Persist dispatched/unconfirmed; uncertain outcomes never retry. Source-controlled workflows obtain only bounded rebuild capability, never the credential or national selection. Test dependencies injected in constructors only, never environment auth bypasses. Existing client payload stays compatible. Live credential migration, permissions/recovery, reviewers and enable flags remain gates.

T032/C4 follow-up: retain a separate validated public build for30 days, including every public file and a deterministic SHA-256 inventory. Use scripts/public-artifact.mjs create/verify with bounded regular-file traversal and link refusal, generated outside the public tree; the verification command must reject modified/missing/extra files. Include input-lock evidence in the Actions artifact. This is a candidate recovery artifact until deployment and private restore evidence are recorded, not proof of approved live recovery. Do not replace the working deployment or delete source/data in a rehearsal.

Security follow-ups T029/T030 (2026-11-30): enforce a conservative no-HTML/no-Hugo-directive legacy import boundary in scripts/editorial/legacy-body.mjs, switch unsafe Goldmark rendering off and scope the CSP's CDN source to the pinned Fuse asset. Exercise unsafe and benign Markdown fixtures, actual legacy content and existing main shortcodes. Enforce mandatory exact Origin in the HTTP layer and both editorial authorization entrypoints; test missing/null/wrong/exact and preflight paths before code. No fallback user, new infrastructure or transport exception. Reviewer checklist states remain unapproved; the user has authorized local remediation. Contract-before-consumer sequencing and live activation gates remain intact.

Six source tags and checkpoint docs pushed. Production recovery capture/restore rehearsal still incomplete. New D1 isolation is not a backup. Before live cutover verify provider config/deployed versions, D1 recovery and R2 retention. Rollback must not restore state-controlled national selection; freeze the last approved public build if the prior pipeline cannot enforce this. Preserve all new content/approvals; no reset, force-push, repo/data deletion or unrelated grant changes.
