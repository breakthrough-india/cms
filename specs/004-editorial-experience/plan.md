# Implementation Plan: Editorial Experience

**Date**: 2026-12-03 | **Status**: Proposed; source implementation and deployment pending
**Specification**: spec.md | **Initial target**: West Bengal pilot portal and sandbox Pages

## Incremental implementation clarification — 2026-12-03

The first portal slice uses the existing editorial v1 wire contract. It adds capability-derived task navigation and a bounded Lexical visual surface only for article bodies that round-trip exactly through the current grammar: paragraph, heading, bold, bullet list and safe link. Existing bodies outside this grammar stay in Markdown source mode without conversion. Pasting inserts plain text and drops are blocked. No table, image upload, caption, italic, ordered list, quote, deployment receipt or new API behavior is represented as complete by this slice. The backend-owned v2 contract remains a prerequisite for those controls. The preview deployment below does not close reviewer-owned checks.

## Pilot preview deployment clarification — 2026-12-03

The user requested deployment for pilot testing. The West Bengal preview is the place to perform T004 nontechnical review; deploying a candidate there does not complete T003/T004/T008 or authorize production or other-state rollout. Use only the existing `admin-breakthrough-india` Pages preview branch `pilot/west-bengal-editor`, with `VITE_PILOT_ONLY=true`, no operational Worker values, and the same content/OAuth Worker URLs observed in the prior pilot artifact. Check the built bundle before upload, the stable preview origin and immutable deployment URL after upload, and compare the provider's production deployment ID before/after. No Worker, D1, R2, public site or grant change belongs to this step. Preserve previous preview deployment `af53806e-3cac-43f6-97c7-4bffefbb9cf0a` (portal source `337e0a9`) as the rollback reference. If the new preview fails, rebuild that pinned source with the same pilot-only endpoints and redeploy to the preview branch; never select a production deployment as the rollback target.

## Summary and release decision

Deliver two bounded tracks. Track A changes portal information architecture, copy and status presentation without changing authorization. Track B adds visual article editing and images through a new backend-owned content/media contract. The first release stores safe Markdown, not arbitrary HTML. Both tracks must retain state-only scopes, exact national revision approval and a verified release boundary. Roll out Track A before Track B; do not use this feature as permission to migrate Karnataka/Kerala.

## Existing system and constraints

React/Vite portal currently has three technical nav labels; State Content has a raw Markdown textarea and limited preview. Its save response reports a Git commit and “Public build pending”. The Worker, Hugo build and approval snapshot accept a narrow Markdown subset and bundled source assets; they reject raw HTML, Hugo syntax and executable links. Article metadata is limited. No state-image upload route or verified public-release status endpoint exists. West Bengal source-to-sandbox publication was exercised manually. Production main remains separate, state notifications are off, sandbox GitHub Actions is disabled, and legacy Karnataka/Kerala main-write secret names remain.

## Constitution and security check

Static-first output, server-derived permissions, immutable approved revisions, least-privilege media writes, bounded content, fail-closed rendering, no browser-stored credentials, accessible interaction and reversible rollout are mandatory. Existing reviewer-owned security/UX checkboxes remain untouched. Backend owns the editorial v2 schema, media and renderer contract; it lands and is reviewed before portal and Hugo consumers. No custom R2 domain or paid upgrade is assumed.

## Architecture decisions

1. **Navigation**: derive task cards and menu entries from the existing capability response. A role-specific landing view names the state and next action. Direct routes and Worker checks remain unchanged. Replace internal labels with plain-language labels and keep an optional “Technical details” disclosure for support. Preserve the current portal theme and component primitives.
2. **Release status**: use a server-verified build receipt containing sandbox site, source lock and artifact digest. Until that contract exists, show “Saved; waiting for website update” and a public link only when verified independently. No client-side guess based on save time, Git head or cached Pages HTML.
3. **Editor**: evaluate Lexical in an isolated prototype because Sveltia uses it and it has React/Markdown support. Pin and audit exact dependencies. Allow only selected nodes/transformers; reject or inertly paste unsupported HTML. Use a canonical Markdown AST/renderer shared by backend preview and public-build validation, with parity fixtures against Hugo. Raw Markdown mode must warn before lossy conversion and preserve unrecognized existing text rather than silently rewriting it.
4. **Images**: reuse the existing R2 bucket under a state-specific prefix, with authenticated bounded staging through the pilot Worker. The backend must verify GitHub identity/grant/repository write each time, file bytes and image dimensions, derive immutable hash keys and keep drafts private. The chosen static-build transfer path must verify hashes before copying published images into the Pages artifact; approval snapshots capture exact bytes. Avoid giving a state editor an R2 account token or main-site media permission. Define retention and orphan cleanup before activation.
5. **Safe formatting**: support headings, emphasis, lists, quotes, HTTPS/internal links, simple GFM-like tables and images. Store captions as plain-text asset metadata rendered by a trusted figure template. Do not save HTML figures or arbitrary style attributes. Author/tags/hero metadata is additive only after a reviewed v2 contract and template.

## Phases and dependencies

1. Inventory real editor tasks, Sveltia article fields, four role personas and current error/status states. Create 320/768/1280 layout and accessible interaction specification; validate wording with a nontechnical editor. Track A can then be implemented and deployed to pilot preview independently.
2. Land backend-owned editorial v2 contract and adversarial fixtures. Define Markdown grammar, asset lifecycle, size/dimension limits, public status receipt, compatibility with v1, exact-approval behavior and rollback. This precedes all new portal controls and Hugo rendering.
3. Build a small Lexical round-trip/clipboard spike against the v2 grammar. Choose the exact dependency only if supported Markdown, tables and image nodes round-trip without loss and security tests pass. Otherwise choose a simpler bounded toolbar with the same contract.
4. Implement Worker media staging/read, immutable R2 lifecycle and build asset resolution. Extend renderer/Hugo with parity tests. Implement visual editor, asset picker, captions, tables and raw Markdown recovery.
5. Run backend, portal and Hugo tests plus provider-backed West Bengal pilot acceptance. Verify role isolation, draft/private assets, XSS corpus, stale revisions, publication status, accessibility, resource usage and rollback. Only then consider other states.

## Rollback

Track A is a portal-only deployment; restore the previous portal Pages version while preserving data. Track B needs compatible v1 reads throughout: disable new editor/media routes, restore prior portal and Worker versions, retain staged R2 objects for reference-scanned cleanup, and freeze the last verified public build. Never restore state-controlled national placement. Do not move Karnataka/Kerala credentials during this feature.

## Open design decisions

- Exact Markdown table grammar and canonical parser/renderer implementation.
- Static image transfer and scoped builder credential between R2 and Pages; no public draft URL.
- Whether author, tags and hero image are included in the first rich-editor slice or a subsequent article-metadata slice.
- Deployment receipt source and retention. It must be verifiable without exposing Cloudflare account credentials to browser users.
