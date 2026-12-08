# Requirements quality checklist

Owner: feature author. These are specification checks, not implementation completion.

- [x] User choice between visual safe Markdown and arbitrary HTML is recorded.
- [x] State editing, national approval and verified public deployment are distinct.
- [x] Backend contract ownership and consumer order are explicit.
- [x] Existing v1 articles and state/national permission boundaries are preserved.
- [x] Draft asset privacy, image validation, XSS and rollback are specified.
- [ ] Backend-owned v2 Markdown table/image/caption grammar and media limits are independently reviewed against Worker, portal, build and national-snapshot fixtures. A design is now recorded in `cms-backend/specs/002-state-content-pilot/contracts/editorial-experience-v2.md`; review and implementation remain open.
  - 9 December 2026 author note: the backend parser and checked corpus are implemented as an inactive foundation. Portal, public-build, national-snapshot parity and independent review have not occurred; leave this reviewer-owned item unchecked.
  - Later 9 December 2026 author note: standalone portal and sandbox v2 renderers now pass the checked corpus, but active record routing, snapshot integration, provider checks and independent review remain open. Leave the reviewer-owned item unchecked.
  - Version-gate author note, 9 December 2026: the backend discriminator and default-off write/national-preview guard, sandbox import and snapshot rendering, and portal read-only parsing now pass local tests. Production main-site/recovery compatibility, authenticated acceptance, activation and independent review remain pending; leave this reviewer-owned item unchecked.
- [ ] Served artifact manifest, post-deployment receipt, exact Pages deployment verification and retention are independently reviewed with public recovery. The design specifies at least 180 days and longer for an active rollback baseline; no receipt or status service is live.
- [x] Author, tags, categories and hero image are explicitly deferred to a separate metadata slice; the limited v1 and complete visual-editor profiles do not imply these fields.
- [ ] The limited pilot and complete visual-editor release profiles have separate, measurable signed-in acceptance evidence and are labelled accurately in the portal and release notes.
