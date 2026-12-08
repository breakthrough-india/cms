# Feature Specification: Clear Editorial Portal and Secure Article Editor

**Feature directory**: 004-editorial-experience | **Baseline**: pilot/west-bengal-editor
**Created**: 2026-12-03 | **Status**: Limited West Bengal pilot deployed; complete editor and release-status acceptance open
**Parent**: ../002-central-state-editor/spec.md and ../003-pilot-access-management/spec.md
**Input**: Make State Content, National Review and Pilot Access intuitive for nontechnical users; add article creation features with security first.

## Clarification decisions

- The user selected a visual editor that stores safe Markdown, with headings, formatting, links, images, captions and tables. Arbitrary pasted or saved HTML is outside the first release.
- Release-slice clarification, 8 December 2026: the deployed v1 pilot is a limited authoring candidate, not the complete P1 editor or a Sveltia replacement. Its visual controls cover paragraph, three headings, bold, unordered list and safe link only for round-trippable bodies; image upload is separate and image syntax can require source mode. Before calling even this slice accepted, prove one authenticated image upload, save/reload, immutable promotion, pinned sandbox build, served-page comparison and rollback. The complete visual release requires the remaining US3/US4 controls, provider acceptance and a verified live-status service. No Karnataka/Kerala expansion follows from limited-pilot acceptance.
- Format clarification, 8 December 2026: [backend-owned editorial-experience-v2](https://github.com/breakthrough-india/cms-backend/blob/pilot/west-bengal-editor/specs/002-state-content-pilot/contracts/editorial-experience-v2.md) defines the closed AST/Markdown grammar, deterministic export, v1 lossless fallback, tables, captions and image-library scope. It is design-only; the current v1 validator and renderers do not yet enforce v2. Golden fixtures and backend/public/portal parity precede v2 controls.
- Live-status clarification, 8 December 2026: a verified status requires a served artifact manifest owned by that site's repository plus a post-deployment receipt bound to the actual host and deployment: GitHub Pages for production, Cloudflare Pages for the West Bengal sandbox. The backend exposes a read-only exact-revision status; missing or unverifiable provider evidence is unknown, not live. Until implemented, saves remain pending/unverified.
- Pilot preview correction, 8 December 2026: empty Markdown source lines separate blocks; they are not visible line-break elements. A screenshot of the West Bengal article shows the preview adding large gaps that the visual editor does not show. The current public renderer also emits no element for empty lines.
- Pilot PNG clarification, 8 December 2026: the owner's selected 966×549 RGBA screenshot was rejected with `IMAGE_INVALID` because it contains standard `sRGB`, `gAMA` and `pHYs` chunks. Admit only these bounded color/density hints as specified in backend-owned `editorial-media-v1`; identifying metadata and unrecognized chunks remain rejected. An upload must still complete before its image appears in the article or public build.
- Pilot R2 clarification, 8 December 2026: after the PNG fix, the same upload still returned `IMAGE_INVALID`, but private R2 contained the exact original bytes. The backend compared Cloudflare's `ArrayBuffer` SHA-256 checksum as though it were an iterable byte array. Correct the checksum normalization and cover the real R2 type in tests; never treat missing or mismatched checksums as success.
- Preserve state-only editing and main-site-only approval of a specific revision. A state editor never chooses national placement.
- A source save, published state record, live state page, national approval and live national page are distinct states. A Git commit alone is not evidence of deployment.
- West Bengal is the pilot. Karnataka, Kerala, the production main site and their legacy editors stay on their current paths until the parent migration gates close.

## User scenarios and independent tests

### US1 — Find the right task (P1)

A state editor sees “Write for West Bengal” with Articles, News and Events; a national reviewer sees “Review for national site”; a pilot owner sees “People & access”. Operational sections stay visible only to their existing roles.

**Test**: Sign in as state-only, national-only, owner and revoked users at mobile and desktop widths. Each sees tasks matching server capabilities; direct forbidden URLs and APIs remain denied.

### US2 — Understand publication status (P1)

An editor can tell whether an item is a draft, saved as publishable source, awaiting a site update, or verified live on the state site. A reviewer can distinguish approval of an exact revision from a deployed national page.

**Test**: Save a draft and published item while Pages is disabled, then deploy a verified artifact. The portal never says “Live” before a deployment receipt matches the source revision. Failed or unknown release stays explicit.

### US3 — Compose an article visually (P1)

An editor creates and revises an article using keyboard-accessible paragraph/headings, bold/italic, ordered/unordered lists, quotes, links, images with required alt text and optional plain-text captions, and simple tables. Raw Markdown remains available for recovery. Saved content is a reviewed Markdown subset, not arbitrary HTML.

**Test**: Compose, save, reload, preview and publish an article containing every supported element; source, preview and built page agree. Pasted HTML/scripts become inert text or are rejected.

**Release distinction**: run this complete-element test only for the complete visual release. The limited pilot has its own authenticated upload/save/build acceptance above and must be labelled as limited when that test has not passed.

### US4 — Add images safely (P1)

An authorized state editor uploads an image into the assigned state, chooses it from a scoped library and inserts it. Draft media is not publicly accessible merely because it was uploaded. Published assets are immutable and national approval captures exact image bytes.

**Pilot clarification, 3 December 2026**: The first image slice accepts strictly validated PNG, adds per-article upload/insert and private preview, and stores image bytes only in R2. Git holds metadata and hash references; a verified site build copies published R2 bytes into the artifact. A reusable library, JPEG/WebP, captions and visual image nodes remain separate acceptance work. The current public `cms-media` bucket cannot hold drafts; a separate private pilot bucket is required. This clarification narrows the first slice without marking the full US4 or reviewer checklist complete.

**V2 decision, 8 December 2026**: the picker may reuse only already published images within the same state after a fresh grant check; private uploads remain bound to their current article. Each image occurs once per article and may carry an optional plain-text caption on its asset reference, rendered only by a trusted figure template. Keep PNG-only limits until another decoder contract is reviewed. See the backend-owned v2 contract for exact grammar and limits.

**Test**: Exercise valid upload, wrong state, revoked user, SVG/polyglot, oversized or high-pixel image, duplicate hash, orphaned draft and source change after approval. Only verified media reaches the built site.

### US5 — Review and manage people clearly (P2)

A reviewer sees “Current state version” beside “Approved for national site”, with an explicit action tied to the exact revision. An owner assigns and revokes users under “People & access” with clear scope and notice that no invitation is sent.

**Test**: Existing A/B, stale-preview, withdrawal, identity-proof, replay and last-owner protections still pass; accessible labels and error recovery are checked manually.

## Functional and security requirements

- **FR-001**: Navigation and landing tasks MUST be capability-derived and use editorial language. Hiding a control MUST NOT substitute for server authorization.
- **FR-002**: Technical IDs, hashes, UTC strings and operation IDs MUST move to expandable details/recovery, except where exact approval or failed-operation repair requires them.
- **FR-003**: The editor MUST distinguish saved, waiting for site update, verified live in state, approved for national site, waiting for national update and verified live nationally. Unknown status MUST remain unknown.
- **FR-004**: The visual editor MUST serialize deterministic, bounded safe Markdown and switch reversibly to raw Markdown without silent loss.
- **FR-005**: Raw HTML, Hugo templates, executable URLs, SVG and active embeds MUST remain rejected in editor, API, preview and public build. Clipboard content MUST not bypass the allowlist.
- **FR-006**: Tables and captions MUST have documented representations that round-trip through Git, review snapshot and Hugo output. Captions begin as plain text without embedded HTML.
- **FR-007**: Image upload MUST recheck active grant, state repository push permission, exact Origin, signature, dimensions, bytes and hash on the server. Ordinary PNG color/density hints MUST be accepted only under the backend contract's bounded allowlist; identifying metadata, unknown chunks and executable formats remain rejected. Media MUST be state-scoped and immutable once published.
- **FR-008**: Draft media MUST stay private; state and national builds MUST use hash-verified assets. R2 checksum verification MUST support the provider's byte representation without accepting a missing or mismatched digest. Upload failures, Git conflicts and orphaned objects MUST have bounded recovery.
- **FR-009**: Preview MUST share permitted content semantics with public rendering and identify itself as preview. Empty Markdown lines MUST NOT create visible break elements; paragraph and heading spacing must come from block styles. Display alone cannot make an unverified blob or URL trusted.
- **FR-010**: Save and publish MUST retain Git compare-and-swap, unsaved-change recovery, reauthentication and explicit national approval of a specific revision.
- **FR-011**: Existing records MUST remain readable without lossy migration. Author, tags and hero image need an additive backend-owned contract and template parity before UI exposure.
- **FR-012**: Keyboard, focus, screen-reader status and errors MUST work at 320, 768 and 1280 px. Existing reviewer-owned checklist states remain open until reviewed.
- **FR-013**: First rollout MUST be West Bengal pilot-only and reversible without enabling legacy state-held main-write credentials or weakening the production recovery gate.
  The pilot Worker deploy path MUST reject a candidate that targets production main or differs from an independently reviewed exact-target manifest; it MUST read back the exact new version and nonsecret bindings/registry before declaring deployment verified. A prior production-target version is not an automatic rollback choice.
- **FR-014**: When Git saves a published article but R2 image promotion fails, an editor MUST be able to retry media publication against the exact current saved revision without another Git write; stale or draft revisions MUST be rejected, and the public build MUST remain blocked until the bytes verify.
- **FR-015**: Abandoned private images MUST remain private and quota-bounded. Deletion requires an owner-reviewed reference scan and an edit freeze because R2 lacks conditional object deletion; automated age-only expiry is prohibited for referenced media.
- **FR-016**: The article preview MUST reflect the current unsaved title, description, body and image references as the editor changes them. A loaded or saved Markdown revision MUST synchronize the visual editor without silently replacing in-progress local edits; unsupported Markdown remains in source mode.
- **FR-017**: Existing articles with only leading or trailing blank lines around otherwise supported Markdown MUST retain those exact bytes while using the visual editor. The toolbar MUST offer three named body heading levels, mapped to `#`, `##`, and `###` Markdown and rendered under the article title's heading hierarchy. Unsupported content, including image syntax that the visual editor cannot round-trip, MUST still use source mode without loss.
- **FR-018**: Once an article enters visual mode from a supported source, every permitted visual edit MUST update the record, safe preview and subsequent save payload, including after multiple blank paragraphs. Supported-syntax admission applies when entering visual mode, not as a condition that silently drops later editor changes. Extra empty lines in existing otherwise supported Markdown MAY be normalized by the visual editor, with a visible notice and source-mode access to exact spacing. Unsupported content returned by a save or reload MUST remain recoverable in Markdown source mode, with no silent overwrite.
- **FR-019**: A packaged visual editor trial MUST prove Markdown import/export, source recovery, preview/save synchronization and the existing security boundaries on representative West Bengal content before replacing the pilot editor. A package MUST NOT expand accepted HTML, link, image or cross-state behavior by default. A failed trial leaves the current portal deployment available for rollback.
- **FR-020**: The portal and release notes MUST distinguish the limited v1 pilot from the complete visual-editor release. The limited slice MUST pass a signed-in image upload, exact saved/reloaded record, hash-verified sandbox build and served-page comparison before acceptance. The complete release MUST meet every US3/US4 control, the backend-owned v2 grammar and exact-revision live-status contract before being called complete or considered for another state.
- **FR-021**: A v2 visual document MUST follow the backend-owned closed Markdown/AST and deterministic serialization contract, including safe legacy fallback, one-level lists/quotes, bounded plain-text tables, standalone hashed image references and plain-text asset captions. Portal, Worker, state build and national snapshot MUST pass one shared golden/adversarial corpus before exposing a v2 control.
  - **9 December 2026 version clarification**: `markdown_version: 2` inside an article record is the only v2 selector. An absent marker means v1 and MUST remain absent on an unconverted save. The outer Git/API/snapshot `schema_version: 1` does not change. A v2 conversion creates a new exact Git blob and needs new national approval; v2 writes remain disabled until compatible consumers and rollback builds are verified.
  - **9 December 2026 clarification**: the backend parser and checked corpus can land without changing v1 Worker behavior. Passing backend-only fixtures is a foundation milestone, not satisfaction of the cross-runtime or live-release requirement.
- **FR-022**: A `live` claim MUST require both a verified served artifact manifest and a post-deployment receipt for the current provider/site/deployment and exact item revision or national approval. The provider is GitHub Pages for production and Cloudflare Pages for the sandbox. Missing, stale, failed or unverifiable evidence MUST NOT produce `live`; receipts remain available with the approved recovery baseline for the contract's retention period.

## Key entities

- **Editorial task**: capability-derived destination and plain-language state.
- **Content revision**: source commit/blob, draft status, assets and optional exact national approval.
- **Deployment receipt**: verified build identity, source lock and artifact digest used for any live-status claim.
- **Article asset**: state, immutable content hash, MIME/signature/dimensions, alt text, plain-text caption and lifecycle.

## Measurable outcomes

- **SC-001**: A new state editor can create a draft and identify the next step to make it live without help; no test participant mistakes a saved commit for a live page.
- **SC-002**: State-only, national-only, owner and revoked personas pass the direct-route/API permission matrix after navigation changes.
- **SC-003**: Each supported formatting element round-trips through save, reload, preview, review snapshot and public build in fixtures and a West Bengal pilot check.
- **SC-004**: Representative XSS, unsafe URL, malformed image, wrong-state and stale-revision tests fail closed; zero executable user markup reaches public output.
- **SC-005**: The previous portal, Worker and public build can be restored without losing source revisions or restoring state-selected national placement.
- **SC-006**: One authenticated West Bengal article with a real-world allowed PNG is saved, reloaded, built from pinned inputs and compared at the served sandbox URL before accepting the limited pilot. The complete visual release additionally passes each v2 node through source, preview, Git, national snapshot and public output, with no silent normalization of legacy records.

## Boundaries

No arbitrary HTML mode, iframe, video, script, SVG or third-party embed is included. The first image library is West Bengal scoped. A new paid service or custom R2 domain is not required. Exact media transfer and rendering contracts are backend-owned and must land before portal/build consumers. Karnataka/Kerala and production migration remain parent-feature decisions after pilot acceptance and recovery rehearsal.
