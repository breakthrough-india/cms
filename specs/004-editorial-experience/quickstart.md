# Pilot validation and recovery guide

Status: portal navigation and bounded v1 visual editor deployed to the West Bengal portal preview; no media route, v2 grammar, verified release status or production deployment applied under feature 004.

1. In the West Bengal pilot, capture current portal and Worker version IDs, sandbox Pages deployment, source lock and R2 state. Preserve the existing functional sign-in and state-only denial evidence.
2. For Track A, test state-only, national-only, owner and revoked accounts on direct routes and APIs. Review the task landing page and publication wording with a nontechnical editor. Check keyboard, focus, errors and 320/768/1280 layouts. Do not mark “Live” based on a save response.
3. Before Track B frontend work, review the backend editorial v2/media/release contract and its threat model. Run parser, serializer, clipboard, XSS and image byte/dimension adversarial fixtures locally. Verify old v1 articles round-trip unchanged.
4. Build a West Bengal article with headings, emphasis, ordered/bulleted lists, quote, safe links, simple table and an uploaded image with alt text/caption. Save draft, reload, preview, publish, build the sandbox and compare the exact output. Check that draft media is not public and national approval pins the exact revision and bytes.
5. Force grant revocation, wrong-state URL/API calls, Git conflict, expired sign-in, failed upload, failed/late Pages build and approval of a changed article. Confirm no permission widening, content loss, false live badge or national auto-placement.
6. Roll back portal, Worker and public sandbox versions independently while retaining content revisions and R2 objects for safe cleanup. Rehearse recovery with the previous verified public artifact. Production main and Karnataka/Kerala remain untouched.

Record exact commands, versions, source commits, artifact digests, measured requests/storage/build time and reviewer-owned decisions here during implementation. Local test completion, deployed pilot acceptance and production migration approval are separate states.

## Local evidence — 2026-12-03

- `admin-portal`: task-based home and plain-language navigation, state list/editor status copy, national/access headings, responsive nav grid, bounded article visual editor. The source mode remains available and unsupported Markdown stays unchanged.
- `npm ci` initially failed with Windows `EPERM` inside the sandbox; an approved external install succeeded. `npm audit` found critical transitive `cross-spawn` before `npm audit fix`; a subsequent audit reported zero vulnerabilities. The lockfile diff must be reviewed before commit.
- Focused state editor tests include visual typing through the save API, unsupported-source retention, unsafe link refusal, auto-generated URL name, multi-state task routing and direct state-route denial. `npm run lint` and `npm run build` pass. Parallel Vitest runs printed success but intermittently held the process open in this Windows environment; `npx vitest run --no-file-parallelism --reporter=dot` completed with exit 0: 20 files, 88 tests passing. The package test script now uses this stable serial file mode. No provider-backed pilot UX, media, performance, rollback or deployment test has run for feature 004.
- Rollback for the current slice is the previous portal Pages version and Git commit; editorial v1 records remain untouched. No previous public site or Worker artifact is being replaced.
- Read-only Cloudflare Pages project listing showed `admin-breakthrough-india` and `cms-west-bengal-e2e` with Git Provider `No`. The portal's checked-in deploy workflow runs on `main` only. Pushing the pilot branch therefore did not trigger this workflow or a Git-connected Pages deployment; no new pilot deployment was performed in this slice.

## Preview deployment preflight — 2026-12-03

- The user requested a pilot test deployment. Candidate portal source is `d550f78` on `pilot/west-bengal-editor`; both portal and CMS Spec Kit working trees were clean before this deployment record.
- Wrangler's read-only Pages listing returned previous preview deployment `af53806e-3cac-43f6-97c7-4bffefbb9cf0a`, branch `pilot/west-bengal-editor`, source `337e0a9`; production deployment `b805f1a2-6e3d-48ba-9185-7ee3f47db50a`, branch `main`, source `2a53f5a`.
- The stable preview origin returned HTTP 200 and `X-Robots-Tag: noindex`. Its public bundle contains only the pilot content and OAuth Worker origins `https://cms-state-content-pilot.breakthrough-science-society.workers.dev` and `https://cms-state-content-pilot-auth.breakthrough-science-society.workers.dev` for the isolated content route. Build the candidate with those same origins and no operational portal settings. Verify the artifact before upload.
- T003 security/UX reviewer decisions and T004 nontechnical review remain open. This preview deployment exists to collect that review; it does not close pilot acceptance or migration gates.

## Preview deployment evidence — 2026-12-03

- Built `admin-portal` source `d550f78c430d2d961dcdcbcb53c8d28799bcd1e9` with `VITE_PILOT_ONLY=true`, the same two pilot Worker origins as the prior preview, and all seven operational `VITE_*` values set empty in the build process. The generated config chunk showed empty operational fields, and the built JS contained only the two pilot Worker origins. `_redirects` retained the SPA fallback.
- `wrangler pages deploy dist --project-name admin-breakthrough-india --branch pilot/west-bengal-editor --commit-hash d550f78c430d2d961dcdcbcb53c8d28799bcd1e9` succeeded. Deployment ID `18e8a3d6-0419-4ffb-8c59-a394eb8fa1d9`, immutable URL `https://18e8a3d6.admin-breakthrough-india.pages.dev`, stable alias `https://pilot-west-bengal-editor.admin-breakthrough-india.pages.dev`.
- Provider read-back lists that deployment as Preview, branch `pilot/west-bengal-editor`, source `d550f78`; production remains `b805f1a2-6e3d-48ba-9185-7ee3f47db50a` on `main`. Previous preview `af53806e-3cac-43f6-97c7-4bffefbb9cf0a` remains available as a rollback reference. Rollback was not exercised.
- The stable alias returned HTTP 200 for `/`, `/login` and `/state-content`; all entry-point JS and CSS requests returned HTTP 200 with appropriate MIME types, and responses carried `X-Robots-Tag: noindex`. A real browser rendered the West Bengal Pilot Portal login with the pilot sign-in button and no console errors. No authenticated role, visual editor, content mutation or public-page test was run against this deployment; these are the next manual pilot acceptance steps.
