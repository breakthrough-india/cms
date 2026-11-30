# Pilot Access Screen

Status: implemented locally; reviewer/manual acceptance pending. Route: `/pilot-access`.

Reuse the existing portal shell, text-xl heading, text-sm controls, white bordered cards, spacing and responsive padding. Navigation is separate from operational Admins and gated by the global pilot capability. Main-site/state editing permissions are never inferred from this screen.

Screen order:

1. Title, refresh action and concise permission prerequisite.
2. Focusable error summary and announced loading/result/write-pause status.
3. Assignment or selected revocation form: server-provided state choices, reason, and another owner ID for owner removal.
4. Visible review of immutable identity, exact role/state, reason, expiry and owner warning; explicit confirmation required. Editing inputs invalidates review.
5. Unresolved operation panel when the result is ambiguous: original ID, receipt check and unchanged retry. Draft remains locked until matched receipt; no automatic retry or new ID.
6. Responsive grant cards, status filter and bounded pagination; audit history loaded on demand.
7. Saved-operation lookup and committed result. Copy draft is available without credentials/proof bytes.

Grant cards use one column on small screens and two on larger screens; the form uses two columns from the existing small breakpoint and full-width reason/state controls. Semantic labels, required/invalid attributes, visible focus styles, native confirmation and before-unload/router guards support keyboard workflows. Manual contrast, responsive, screen-reader and real timing acceptance are still T017.

Fresh session authority precedes private reads. Account/token changes remount the in-memory workspace; unmounted responses cannot restore old proofs or private lists. Known permission loss hides private lists and disables changes while leaving local notes copyable. Self-removal immediately disables owner actions and retains the committed receipt. Backend last-owner and main-admin checks remain authoritative.

Implementation: `admin-portal/src/pages/PilotAccessPage.jsx`, App.jsx, Layout.jsx and pilot-access-api.js. Component evidence: `admin-portal/src/test/pilot-access.test.jsx`; routing/authz/client fixtures cover adjacent boundaries. No browser storage, public data copy or additional paid service.
