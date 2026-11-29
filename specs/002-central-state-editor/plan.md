# Implementation Plan: West Bengal Editor Pilot

Date: 2026-10-31. Status: design in progress; no pilot activation. Spec: spec.md.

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

Six source tags and checkpoint docs pushed. Production recovery capture/restore rehearsal still incomplete. New D1 isolation is not a backup. Before live cutover verify provider config/deployed versions, D1 recovery and R2 retention. Full baseline rollback may restore legacy state-controlled national selection per owner approval. Preserve all new content/approvals; no reset, force-push, repo/data deletion or unrelated grant changes.
