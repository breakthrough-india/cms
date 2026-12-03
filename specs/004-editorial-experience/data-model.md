# Proposed editorial experience data model

This is a design input, not the authoritative wire contract. Backend v2 review decides exact fields and limits.

- **Task card**: action label, description, route, server-derived capability and optional state. It never grants access.
- **Release receipt**: environment/site identifier, public build ID, main source commit, per-state source commits, approval-manifest digest, artifact digest, deployed time and verification outcome. An item is “Live” only when a trusted receipt covers its exact source revision and published route.
- **Article v2**: existing v1 identity/title/summary/body/draft/date/languages plus optional author, tags and hero asset reference. Additions must default safely for v1 records and not change national approval semantics.
- **Media manifest entry**: state, asset ID, immutable content hash, type, byte length, pixel dimensions, alt text, optional plain-text caption, draft/published lifecycle and source revision binding. No client-supplied R2 key is trusted.
- **Editor document**: a restricted tree of paragraph, heading, emphasis, list, quote, link, simple table and image references. It serializes deterministically to safe Markdown. Unsupported pasted markup remains inert text or is rejected before save.

The backend contract must define upload staging, exact Git compare-and-swap, media cleanup, public-build copy/verification, national snapshot capture and compatibility behavior. This document must not be copied into frontend validation as a competing authority.
