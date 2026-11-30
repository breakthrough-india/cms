# Pilot architecture decisions — 31 October 2026

## Security follow-up — 30 November 2026

Notification design: retain runtime and automated tests; never source-control generated test private keys/local DBs. Pin jose6.2.18 for cryptographic verification, fixed issuer/JWKS from https://token.actions.githubusercontent.com/.well-known/openid-configuration, and repo/owner/workflow/ref/event/sha checks from https://docs.github.com/en/actions/reference/security/oidc. Repository dispatch needs target Contents write (https://docs.github.com/en/rest/repos/repos#create-a-repository-dispatch-event): keep a main-repository-only service credential in the Worker and verify target numeric identity before sending. Use existing pilot D1 for cross-isolate receipts/rate bounds. Strict bootstrap schema pins must include004 and receiptCount0; no real plans have been issued. Local tests do not verify live credential scope. Dependency cost is bundle/maintenance, not a paid service. Assume <=10 notifications/day, roughly300 monthly receipt writes plus cleanup/finalization/reads and target/dispatch calls; measure actual usage under existing owner review. Max10,000 live rows/24h retention bounds storage; return429 at bounds. Pause notifications for rollback while preserving access audit/content.

Choose fail-closed rejection of legacy raw HTML/Hugo directives rather than a regex HTML sanitizer. Existing checked-in Karnataka/Kerala Markdown requires neither. A small input guard plus unsafe=false covers import-time and renderer boundaries; ordinary Markdown/resources/routes stay compatible. The pinned Fuse search script remains allowed by exact CSP URL/SRI. For editorial APIs, mandatory exact Origin matches the existing contract/access API; operator CLI bootstrap is separate. Consistency analysis: these decisions refine FR-002/008/010/014 and existing T029/T030, introduce no new product feature, and preserve private recovery/approval gates. Acceptance tests must fail on the demonstrated vulnerabilities before implementation.

## Central host

Decision: extend existing React portal, reuse its UI and Git editing patterns, retain Sveltia state editors for Karnataka/Kerala. Alternative: central Sveltia runtime. Rationale: the required national snapshot approval flow already needs a controlled backend; one portal avoids another parallel editor workflow. No state editor migration during West Bengal pilot.

## Isolation

Decision: new pilot Worker and isolated D1, server-reviewed registry and explicit editorial grants. Do not infer rights from existing production roles or copy production users. Alternative: reuse production DB, rejected for pilot risk. New DB created in APAC with no data/schema initialization; not a production backup.

## Approval durability

Decision: commit complete approved snapshot plus approval manifest atomically in main using optimistic concurrency; hash-address immutable media in R2. Alternative: build-time fetch of source SHA alone, rejected because source history or mutable external media may disappear/change. Latest-source rendering violates the approved requirement. Snapshot storage is bounded and deduplicated; Git is the only metadata authority.

## Rollout and restoration

30 November deployment decision: use proposed dedicated Worker name cms-state-content-pilot and reserve cms-state-content-pilot-auth for the later OAuth checkpoint. Do not repurpose existing Workers. Pin the existing isolated D1 through private account/UUID configuration; reuse the existing media bucket only for immutable approved-assets. A first-deployment rollback has no preceding version: preserve a disabled baseline and redeploy it if necessary, never drop schema or reset the bootstrap latch. A provider bookmark is a recovery input, not evidence of a successful restore. The concrete plan records unresolved review/provider evidence rather than manufacturing receipts.

Decision: no separate public deployment initially; pilot feature disabled until acceptance. Rollback must not restore legacy state-selected national placement; keep the last approved public build frozen if the previous pipeline cannot enforce main-site-only selection. Preserve all pilot content/approvals; retain existing state editors. Exact live identities, repository visibility, and provider recovery evidence remain operational inputs before activation, never guessed grants.

## Cost

No new framework/service subscription. D1 charges usage/storage, not per database, with account-wide quotas: https://developers.cloudflare.com/d1/platform/pricing/ (checked 31 October 2026). Bounded assets, paged reads, shared build batching and measured weekly/30-day reviews are required. Real account plan/usage must be checked before activation; no paid upgrade authorized.
