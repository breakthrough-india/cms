# West Bengal sandbox direct upload, 3 December 2026

This operator checklist applies only to `cms-west-bengal-e2e` while the GitHub Action is disabled. It does not replace reviewer-owned security or UX checklists.

- [x] Confirm the latest state item is non-draft, the exact source commit is pinned, and the prior successful sandbox Pages deployment is recorded.
- [x] Build from fresh state repository checkouts and the sandbox main commit; validate contract tests, root Pages URL, intended state route, noindex header, no `/cms/` asset references, and zero unapproved national snapshots.
- [x] Create and verify a byte inventory of the exact output before upload.
- [x] Deploy only to `cms-west-bengal-e2e` with an authenticated local Wrangler session; verify the new deployment ID, stable public URL, CSS/JS and item route.
- [x] Record the source lock, artifact inventory and previous deployment as rollback evidence. Keep notifications and GitHub Actions disabled.
