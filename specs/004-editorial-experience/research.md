# Research and current-state findings

Date: 2026-12-03. This is a design snapshot, not activation evidence.

## Migration readiness

| Area | Verified state | Remaining gate |
| --- | --- | --- |
| West Bengal pilot | State-only sign-in and national/other-state denial tested; source save and isolated Pages publication tested | Formal accessibility, release-status and full recovery acceptance |
| Sandbox publishing | Direct Wrangler upload works; manual GitHub Action is committed | Dedicated Pages Edit environment secret absent, Actions disabled, manual action not yet dispatched; no automatic save-to-Pages trigger |
| National production | Main branch remains e65442da3882168917d13316a26c7fa463eaa4a8; only deploy.yml is live | Retain a verified approved public artifact, rehearse restore, preserve approval safety |
| Karnataka and Kerala | Legacy notify-main workflows and MAIN_REPO_PAT secret names remain on main; replacement OIDC work is candidate-only | Deploy authenticated dispatch receiver, retire state-held main-write authority, prove isolation and test fallback before state migration |
| Access and operations | Pilot owner and West Bengal editor grants work in isolated D1 | Reviewer-owned security/UX checklists, timed/manual access UX, usage/retention baseline and rollback evidence remain open |
| Editorial UX | Portal can save Markdown and exact national approvals | Plain-language workflow, verified live status, richer article editing and safe images are new release gates requested by owner |

GitHub secret names were read without values. A secret name does not prove its token is valid, but its presence together with the legacy main workflow prevents claiming state-held main-write authority is retired. No production release was listed by the provider read-back. Parent tasks T020/T022/T026/T027/T031–T033 and access tasks T023–T025 remain open; reviewer-owned checkbox counts observed: parent security 12, parent UX 6, access security/UX 12.

## Existing article/editor gap

The pilot portal uses a Markdown textarea and a limited preview. The state record has title, description, date, languages, body, draft and asset references but no upload route, author, tags or hero field. Save returns a source commit and “Public build pending”. Current backend/Hugo approval paths accept a narrow subset of Markdown and bundled images, reject raw HTML/Hugo syntax, and require exact asset capture. The legacy Sveltia article form offers rich text, a hero image, caption, author, tags, categories and other placement/format fields. Some legacy placement controls are intentionally excluded from state editing because only a national reviewer may choose national placement.

## External primary-source evidence

Image-storage correction, 3 December 2026: read-only Wrangler reported r2.dev enabled for `cms-media`. [Cloudflare public bucket documentation](https://developers.cloudflare.com/r2/buckets/public-buckets/) makes the entire bucket publicly readable, so a folder cannot protect draft images. A separate bucket with public access disabled is necessary. [R2 pricing](https://developers.cloudflare.com/r2/pricing/) charges storage and operations rather than a fixed per-bucket fee within the included bucket allowance. The owner specified that image bytes must never enter Git. The pilot stages drafts privately, saves only metadata/hash references in Git, promotes exact bytes to public R2 only after Git succeeds, and copies hash-verified bytes into the site artifact. A failed promotion/build retains the previous public artifact. Private bucket, D1 quota migration, cleanup and provider acceptance are prerequisites before image activation.

- [Sveltia RichText](https://sveltiacms.app/docs/fields/richtext) uses Lexical, offers Markdown or HTML and supports headings, links, images and other formatting. It says HTML from untrusted editors needs sanitization; its captioned Markdown image can contain an HTML figure, which is outside this pilot's safe subset.
- [Lexical serialization](https://lexical.dev/docs/serialization) and [official Markdown package](https://github.com/facebook/lexical/blob/main/packages/lexical-markdown/README.md) support configurable import/export and transformers. This is a candidate, not an approved dependency; exact version, clipboard behavior and round-trip must be tested.
- [OWASP XSS guidance](https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet) recommends safe DOM sinks, context-aware encoding and HTML sanitization; CSP is defense in depth, not a substitute for validation.
- [Cloudflare R2 upload guidance](https://developers.cloudflare.com/r2/api/s3/presigned-urls/) warns that presigned URLs are bearer tokens and browser use needs CORS. Worker-mediated bounded upload may avoid issuing R2 API credentials to the browser but still needs server-side state authorization and byte checks.

## Decision

Deliver visual authoring over a bounded Markdown v2 grammar. Keep raw HTML unavailable. Build a capability-derived portal landing page and verified release statuses separately from content-format changes. Use a backend-owned v2 contract before any portal media/write control or Hugo renderer change. Do not migrate other states to compensate for pilot UI gaps.
