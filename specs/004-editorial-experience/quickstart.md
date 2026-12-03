# Pilot validation and recovery guide

Status: portal navigation and bounded v1 visual editor implemented locally; no media route, v2 grammar, verified release status or deployment applied under feature 004.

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
