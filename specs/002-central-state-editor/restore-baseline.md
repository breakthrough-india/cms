# Pilot baseline and restoration requirements

Recorded locally on 2026-10-30; these are source HEADs, not verified live deployment versions or complete backups.

| Repository | Source HEAD |
|---|---|
| cms | d5cdd295ec9fa75b7b70630ebda21ed24744a0d1 |
| cms-backend | 7e7b9c40daafeae67f85d9b31b94ba61ae192337 |
| admin-portal | 1e62f8c25b449c08c0574d4af48f55d6c69b4e5c |
| cms-karnataka | c1c2daa8fd3d77fbcbf45f072d3e951c205f5588 |
| cms-kerala | 1f64e7bded9b9a27c18f06cf51f22c8d141d0e91 |

Publication reconciliation is uncommitted in cms, cms-backend, and admin-portal. Preserve it separately from this pilot; HEAD alone does not recover those working-tree changes. Do not reset or discard them. Both state repositories were clean when inspected.

## Before any cutover

1. Record actual deployed public/admin/editor and Worker versions; capture current state registry, authorization configuration and grants in access-controlled recovery storage.
2. Create verified Git bundles or remote recovery refs for relevant source histories and retain reviewed working-tree patches. Record checksums and perform a restore into an isolated directory. No backup has been created merely by this document.
3. Export required D1 data/configuration securely, inventory R2 objects and immutable snapshot retention, verify provider recovery access. Keep credentials and personal data out of this repository.
4. Record candidate and baseline build inputs, state commit IDs, approval manifest revision, static release artifact, and exact dependency versions. Keep the old state editor deployable throughout the pilot.
5. Rehearse rollback in a nonproduction environment, including new content written after cutover and stale/withdrawn approvals. Record operator, timestamps, outcome, and duration before enabling pilot traffic.

## Rollback procedure to make executable during planning

- Freeze pilot writes briefly and record latest state content heads; preserve unsaved work and all new commits.
- Disable the West Bengal pilot editor route/registry entry and restore the recorded shared editor configuration and necessary exact OAuth origins. Karnataka and Kerala retain their original editors throughout. Preserve the new West Bengal content repository even if disabled. Do not broaden repository permissions.
- Restore the previous public release artifact or revert only pilot application changes using reviewed forward commits. Never reset state history or overwrite content with the baseline checkout.
- Preserve national approvals/snapshots and their audit trail for a later rollout. Rollback must not restore state users' ability to select national content. If the prior application cannot enforce that restriction, keep the last approved public build frozen while repairing the pipeline; do not reconnect legacy state-selection flags to national output.
- Verify old-editor sign-in, own-state save, cross-state/direct-main-write denial, state content retained, national selection restricted to main-site users, and no dispatch loop. Preserve new approvals for later reactivation. Resume national builds only after the restriction is verified.
- Remove no repo, table, R2 object, approval record, or old editor during the rollback window. Pilot cleanup is a later explicitly scoped operation.

Target: restore editing within 30 minutes excluding provider outages. All steps require executable commands, verified release identifiers, and a successful rehearsal in the implementation plan; this document records requirements rather than pretending a restore point is already operational.

## Local recovery implementation — 29 November 2026

cms-automation/scripts/pilot-recovery.mjs now inventories local committed heads/checkpoint tags and hashes nonignored working source without copying content or secrets. Its closed evidence contract binds private provider receipts and a verified approved artifact to that exact inventory. Default planning is blocked and applied=false; there is no apply mode or generated executable provider command. Even complete receipts only permit operator review. See cms-automation/docs/recovery/west-bengal-pilot.md for the plan/rehearsal commands and required receipts.

The synthetic Git/Hugo rehearsal completed in 22.224 seconds, restoring byte-identical 45-file/6,129,075-byte artifacts, preserving a new own-state C commit, other-state heads, approved A, withdrawn event history and synthetic media bytes. Before/after inventories of the actual six source checkouts matched. This verifies the local recovery mechanism only; T020 and T022 still require actual provider recovery, authentication/permission checks, artifact redeployment and operational timing.

West Bengal has no old editor/repository baseline to restore. Establish a tested own-repository editing fallback before activation, such as approved direct GitHub editing or a retained reviewed editor release. It must deny cross-state and main-site writes. Do not assume restoring the October portal automatically restores West Bengal editing. The isolated empty pilot D1 remains an isolation resource, not a production database backup.

Local committed heads observed during this step (not remote/deployed versions):

| Repository | Local committed HEAD |
|---|---|
| cms | 04ef7c0df64024c50fcb04899c5ef547a879ea8b |
| cms-backend | f5603a17ea6b777a0de71c1cd9fb2149939b8850 |
| admin-portal | 0ef84eeac81165e444b7a5e7558e7e0f5a5b846a |
| cms-karnataka | c1c2daa8fd3d77fbcbf45f072d3e951c205f5588 |
| cms-kerala | 836d609372575c25d600e43b7ce0b0dce0728c5b |
| cms-automation | 0ef01bda2dd4e82437856d84384bc2d3a7331890 |

New CMS/backend/portal/recovery work is uncommitted and is not recovered by these HEADs. Current Kerala content is newer than its October checkpoint and must be preserved. Protected/off-device recovery of working changes and live provider evidence remain missing gates; the tool reports them rather than treating this table as a complete backup.

## Read-only provider audit and selected fallback

On 29 November, authenticated read-only queries captured recent deployment metadata for the six existing Workers; actual version IDs were hashed and author details omitted in cms-automation/docs/recovery/provider-metadata-2026-11-29.json. GitHub reported successful build/deploy jobs for the latest observed public-site Actions run at source e65442da3882168917d13316a26c7fa463eaa4a8, dated 30 October. Its artifact listing returned no available artifact, and that source still aggregates state content without the new national filter. It is not a verified approved rollback artifact. A safe reviewed artifact is still required; do not reconstruct a legacy national-selection build as a shortcut.

The owner selected a public West Bengal content repository and GitHub editing restricted to that repository as its fallback. These are approved preferences, not proof of a created repository or tested permissions. The local blank template is ready for review; real editor/reviewer IDs, accepted invitations, cross-state/main denial and protected provider/source recovery remain activation gates.
