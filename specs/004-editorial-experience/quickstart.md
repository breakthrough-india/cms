# Pilot validation and recovery guide

Status: proposed checks; no rich-editor code, media route, portal redesign or deployment has been applied under feature 004.

1. In the West Bengal pilot, capture current portal and Worker version IDs, sandbox Pages deployment, source lock and R2 state. Preserve the existing functional sign-in and state-only denial evidence.
2. For Track A, test state-only, national-only, owner and revoked accounts on direct routes and APIs. Review the task landing page and publication wording with a nontechnical editor. Check keyboard, focus, errors and 320/768/1280 layouts. Do not mark “Live” based on a save response.
3. Before Track B frontend work, review the backend editorial v2/media/release contract and its threat model. Run parser, serializer, clipboard, XSS and image byte/dimension adversarial fixtures locally. Verify old v1 articles round-trip unchanged.
4. Build a West Bengal article with headings, emphasis, ordered/bulleted lists, quote, safe links, simple table and an uploaded image with alt text/caption. Save draft, reload, preview, publish, build the sandbox and compare the exact output. Check that draft media is not public and national approval pins the exact revision and bytes.
5. Force grant revocation, wrong-state URL/API calls, Git conflict, expired sign-in, failed upload, failed/late Pages build and approval of a changed article. Confirm no permission widening, content loss, false live badge or national auto-placement.
6. Roll back portal, Worker and public sandbox versions independently while retaining content revisions and R2 objects for safe cleanup. Rehearse recovery with the previous verified public artifact. Production main and Karnataka/Kerala remain untouched.

Record exact commands, versions, source commits, artifact digests, measured requests/storage/build time and reviewer-owned decisions here during implementation. Local test completion, deployed pilot acceptance and production migration approval are separate states.
