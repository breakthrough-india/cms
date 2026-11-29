# Security and API requirements-quality review

Created: 2026-10-31. Reviewer-owned. These items assess written requirements, not implementation correctness. Unchecked items are not evidence of a failed implementation or an approved release.

## Authorization and state boundaries

- [ ] CHK001 Are all read/write actions mapped to exact state/national grants, with unknown targets denied? [Completeness, Spec FR-002–004; Contract routes]
- [ ] CHK002 Are grant freshness, immutable identity and independent repository permission requirements unambiguous? [Clarity, Data model Grant]
- [ ] CHK003 Are path/workflow/settings writes and national authority via state flags explicitly excluded? [Coverage, FR-003–004]
- [ ] CHK004 Are live and synthetic grants separated, with no automatic production identity copy? [Consistency, Plan Phase 1]

## Approval integrity and API recovery

- [ ] CHK005 Are exact revision, immutable media, national destination and all national surfaces covered together? [Completeness, FR-005–008]
- [ ] CHK006 Are caller-bound preview expiry, mutation concurrency, source-change and validation error semantics specified? [Clarity, Contract]
- [ ] CHK007 Are asset capture rules quantified for SSRF, redirects, unsafe markup, size and time bounds? [Gap, Contract asset safety]
- [ ] CHK008 Are exact request/response schemas and pagination cursor validation specified beyond the route table? [Gap, Contract]
- [ ] CHK009 Are atomic approval/snapshot commits and incomplete upload orphan handling defined? [Coverage, Plan Phase 1]

## Operations

- [ ] CHK010 Are rollback limitations consistent with owner-approved full baseline restoration? [Consistency, FR-012; SC-005; restore-baseline.md]
- [ ] CHK011 Are production backup, actual deployment capture, restore rehearsal and live grant prerequisites distinguished from local source tags? [Coverage, Plan Recovery gates]
- [ ] CHK012 Are quotas, cost owner, review cadence and exit strategy documented? [Measurability, FR-015; Plan Cost]

## Notes

Preliminary review identifies CHK007–008 as design gaps to resolve in canonical contract before API implementation. This generated checklist does not self-approve review markers. Other items have references for reviewer evaluation; no runtime verification is claimed.
