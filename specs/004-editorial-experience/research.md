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

## Packaged editor follow-up — 2026-12-08

The custom Lexical adapter can show changes that its own Markdown gate later refuses to send to the preview and save record. The owner approved a trial of [MDXEditor](https://mdxeditor.dev/editor/docs/overview), a React component that accepts and emits Markdown and offers [source recovery](https://mdxeditor.dev/editor/docs/error-handling). Its [image plugin](https://mdxeditor.dev/editor/docs/images) can also emit HTML `img` tags and handle URL insertion, so it must remain disabled or narrowly adapted to the current pilot grammar. The npm registry reports `@mdxeditor/editor@4.6.2` as MIT with React 18/19 peers but Lexical `^0.48.0` dependencies; the prior portal pinned Lexical 0.54.0. This is a trial candidate, not a decision to activate the package or expand the grammar. [Milkdown](https://milkdown.dev/docs/guide/getting-started) remains the fallback candidate; [Tiptap Markdown](https://tiptap.dev/docs/editor/markdown) is marked beta and [BlockNote Markdown export](https://www.blocknotejs.org/docs/features/export/markdown) is documented as lossy.

Local trial result: MDXEditor 4.6.2, Gurx 1.2.4 and Lexical 0.48.0 resolve as one runtime. The old `@lexical/headless` admission dependency was removed because its 0.48.0 branch pulled a high-severity vulnerable `happy-dom`; a direct Markdown syntax-tree admission check replaces it. The built-in link dialog accepted `javascript:` into the Markdown save payload even with `validateUrl`, so it is disabled. A portal-owned URL field allows only HTTPS/local anchors and is tested against the actual save payload. Rich clipboard paste and drag/drop are blocked; the Worker remains the authoritative validator. `npm audit` reports zero advisories after the nonbreaking development-dependency fix. The final pilot article route chunk measured 597.43 kB minified / 187.31 kB gzip, up from about 362.48 kB / 116.14 kB with the custom Lexical editor; its CSS adds 50.19 kB / 9.07 kB gzip. This cost is paid only on the lazily loaded article route. Do not describe this as a production or signed-in browser acceptance result.

## Convergence clarification — 2026-12-08

The deployed pilot has separate Markdown admission, Worker safety checks, portal preview and public rendering; component tests passed while a representative PNG failed twice against the provider. A complete-editor claim therefore needs a backend-owned closed grammar and cross-runtime golden corpus, plus a provider-shaped media and signed-in publication gate. The v2 contract chooses a deliberately small table grammar and plain-text asset captions to avoid HTML figure syntax. The published-image picker is same-state only; draft reuse remains article-local. The live-status design reuses the verified static artifact and each site's immutable GitHub Releases instead of adding a database: a post-deployment receipt binds the served manifest to the configured host's deployment ID, and the backend verifies that tuple for an exact source revision. This adds bounded provider/GitHub read calls and release-retention work; measure their cost and latency before activation. These are design decisions, not evidence of implemented status or a complete pilot.

Hosting correction: the production main site is on GitHub Pages, while the isolated West Bengal sandbox is on Cloudflare Pages. The status contract therefore uses fixed provider-specific adapters and never treats a Cloudflare deployment as production evidence. The served manifest must match a receipt for the exact configured host; unavailable provider identity remains unknown. Provider-specific feasibility and cost are implementation gates, not claims made by this design.
