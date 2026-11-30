# Pilot candidate publication — 30 November 2026

User authorized the ordered release preparation: candidate commits/pushes, recovery and disabled Cloudflare preparation, notification configuration, live acceptance, then deliberate activation after review. This record advances existing parent tasks T024–T028/T031–T033 and access003 T020/T021/T023/T027; it does not approve reviewer-owned checklists.

## Requirements and clarification

Publish reviewed source on `pilot/west-bengal-editor` branches. Preserve main branches and existing state repositories. Backend contracts are authoritative and must be committed/pushed before consumers; branch publication is not contract approval or a production merge. No source reset, force push or restoration of state-controlled national selection. Private targets, credentials, backups, local databases and generated runtime bundles stay outside Git.

## Plan and checklist

- [x] Inspect current diffs, staged candidates and working/index/reachable-history secret findings; retain previous relevant validation evidence.
- [ ] Commit/push backend contracts before backend implementation, then portal/site consumers and sanitized automation context; verify exact remote refs.
- [ ] Record candidate refs and distinguish source recovery from provider recovery.
- [ ] Verify private recovery evidence and exact pilot targets before any Cloudflare write; prepare concrete reviewed commands/configuration with flags off.
- [ ] Complete notification credential isolation, live/manual acceptance, recovery rehearsal and reviewer decisions before activation.

These are author-maintained execution checks, not reviewer sign-off. Existing reviewer checklists remain unchanged. Validation failures or missing evidence stop their dependent step while independent preparation continues.

## Consistency analysis

No new interface or architecture is introduced. Existing specifications own all work. Source checkpoint publication fulfills part of source recovery only; it cannot establish database restoration, immutable identity/permission checks, approved public-artifact safety, or live acceptance. Migration ordering is001–004. Initial ownership must precede notification enablement. Legacy state credentials cannot remain available to state workflows at cutover. Rollback keeps approved national decisions and revoked grants intact, using a verified frozen public artifact where necessary.

## Evidence

Staged review completed: backend47 implementation files, portal24, CMS62 and automation213 before this evidence update; no private configuration, database, backup or generated runtime bundle is staged. Working/history findings remain the same11 synthetic fixtures; five staged matches duplicate reviewed synthetic backend tests. Fresh backend167 and automation20 tests pass without skips; automation working/staged/history policy passes. Previously completed evidence retained: actual local D1 notification/bootstrap34; portal80 plus lint/build; CMS25 plus Hugo build; unmodified bundled Worker notification check. No application source changed during this publication step. No live activation is implied by those passes.

Backend contract checkpoint b11bc88 was pushed first. Remaining source publication and provider preparation are in progress.
