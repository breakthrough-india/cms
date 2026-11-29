# Pilot architecture decisions — 31 October 2026

## Central host

Decision: extend existing React portal, reuse its UI and Git editing patterns, retain Sveltia state editors for Karnataka/Kerala. Alternative: central Sveltia runtime. Rationale: the required national snapshot approval flow already needs a controlled backend; one portal avoids another parallel editor workflow. No state editor migration during West Bengal pilot.

## Isolation

Decision: new pilot Worker and isolated D1, server-reviewed registry and explicit editorial grants. Do not infer rights from existing production roles or copy production users. Alternative: reuse production DB, rejected for pilot risk. New DB created in APAC with no data/schema initialization; not a production backup.

## Approval durability

Decision: commit complete approved snapshot plus approval manifest atomically in main using optimistic concurrency; hash-address immutable media in R2. Alternative: build-time fetch of source SHA alone, rejected because source history or mutable external media may disappear/change. Latest-source rendering violates the approved requirement. Snapshot storage is bounded and deduplicated; Git is the only metadata authority.

## Rollout and restoration

Decision: no separate public deployment initially; pilot feature disabled until acceptance. User explicitly permits full baseline rollback including legacy state-selected national placement. Preserve all pilot content/approvals; retain existing state editors. Exact live identities, repository visibility, and provider recovery evidence remain operational inputs before activation, never guessed grants.

## Cost

No new framework/service subscription. D1 charges usage/storage, not per database, with account-wide quotas: https://developers.cloudflare.com/d1/platform/pricing/ (checked 31 October 2026). Bounded assets, paged reads, shared build batching and measured weekly/30-day reviews are required. Real account plan/usage must be checked before activation; no paid upgrade authorized.
