# Security and UX Checklist: Pilot Access Management

**Purpose**: reviewer requirements-quality review before implementation/release.
**Created**: 2026-11-29 | **Feature**: [spec.md](../spec.md)
**Review Ownership**: reviewer-owned; all generated items remain unchecked. An `[x]` means requirements quality approved, not code complete.

## Authority and identity completeness

- [ ] CHK001 Are pilot ownership and external main-admin requirements clearly separated from operational administrator roles? [Completeness, Spec FR-001]
- [ ] CHK002 Are immutable IDs, human account checks, rename/reuse and missing permission behavior unambiguous? [Clarity, Spec FR-002–003]
- [ ] CHK003 Are GitHub membership administration exclusions consistent with the claimed state/main isolation boundary? [Consistency, Spec Assumptions, FR-014]
- [ ] CHK004 Are resolve, revalidation and proof-expiry requirements complete for both assignment and revocation? [Coverage, Spec FR-002–007, Contract Endpoints]

## Atomicity and recovery clarity

- [ ] CHK005 Do requirements explicitly cover zero-row mutations, audit failure, stale actor and concurrent cross-revocation? [Coverage, Spec FR-005–006]
- [ ] CHK006 Are replay semantics and uncertain response recovery distinguishable from a new mutation? [Clarity, Spec FR-007]
- [ ] CHK007 Are initial bootstrap, permanent latch and external owner lockout recovery boundaries explicit? [Completeness, Spec FR-008]
- [ ] CHK008 Does rollback preserve revoked grants, private history and the ban on state-selected national content? [Consistency, Spec FR-012]

## Usability, privacy and operations

- [ ] CHK009 Are confirmation, conflict reconciliation and keyboard/error/status requirements objectively assessable? [Measurability, Spec FR-010, SC-003–004]
- [ ] CHK010 Are audit fields, privacy boundary, retention and owner disposition requirements explicit? [Completeness, Spec FR-009]
- [ ] CHK011 Are request bounds, capacity behavior, dependency failures and cross-isolate rate limits specified consistently? [Consistency, Spec FR-011, Contract Bounds]
- [ ] CHK012 Are cost ownership, measured baselines and parent deployment dependencies explicit before activation? [Completeness, Spec FR-013–014, SC-005–006]

## Notes

Spec Kit implement reads these markers and must not change them. Built-in requirements.md has a separate author-maintained lifecycle. Record reviewer findings here; no review is implied by generating this file.
