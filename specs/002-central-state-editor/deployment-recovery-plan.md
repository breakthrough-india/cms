# Disabled pilot deployment and recovery plan

Prepared30 November2026. Owner: parent002; access003 owns grant/bootstrap contracts. Status: plan for review, not deployment approval. Current backend candidate: `8153b7c8043f5fcdfe6f696ca2ef4774a4608c31`. Other source refs are recorded in candidate-release-2026-11-30.md. No new framework, API, custom domain or paid upgrade.

## Target and scope

| Component | Exact planned target | Initial state |
|---|---|---|
| Cloudflare account | Breakthrough Science Society; ID pinned privately | Reverify active account before writes |
| Content Worker | `cms-state-content-pilot` | New name; collision check required |
| OAuth Worker | `cms-state-content-pilot-auth` | Later checkpoint; do not deploy/register now |
| D1 | `cms-pilot-west-bengal`; UUID pinned in ignored backend resource record | Existing001 schema, zero grants at last read |
| R2 | Existing `cms-media`, binding `SNAPSHOT_BUCKET` | Only `editorial-pilot/approved-assets/`; no objects written during preparation |
| Portal origin | `https://admin-breakthrough-india.pages.dev` | Exact Origin; no production portal configuration change |
| Main repository | `breakthrough-india/cms` | No merge, dispatch or public deployment |
| Pilot source | `breakthrough-india/cms-west-bengal` | Disabled; repository creation is a later operation |

Private files under cms-backend: `pilot-deployment.local.json` pins account, pilot/production IDs, source revision and migration hashes; `cloudflare-state-content-worker/wrangler.toml` pins bindings and disabled configuration. Never commit these. The production DB must differ from the pilot UUID. Repeat provider UUID/name/account verification immediately before any write; names alone are insufficient.

All initial switches are false: `NOTIFICATIONS_ENABLED`, `PILOT_ACCESS_ENABLED`, `PILOT_ACCESS_MUTATIONS_ENABLED`, and chapter `enabled`. Set `workers_dev=false` and `preview_urls=false`, with no routes/custom domains, for the initial inert deployment. No timers, dispatch clients or portal URL variables are enabled. No owner exists. These restrictions are cumulative: access flags alone do not disable the independent editorial routes. Keep chapter disabled, zero grants and no publicly routed endpoint.

## Review checkpoints and stop conditions

1. Check out the pinned backend candidate with a clean tracked working tree; compare all four migration hashes with the private manifest. Verify current Worker name absence. An existing Worker is a collision, not permission to overwrite it. Authentication/API failure cannot establish absence.
2. Complete existing contract/security review (parent T004 and access003 T001/T002/T023). Current reviewer-owned counts are12 parent security/API,6 parent UX and12 access security/UX open. This document does not approve them.
3. Verify isolated pilot recovery before migration: fresh schema/counts, immutable target identity, bookmark and protected configuration inventory. Rehearse recovery on an independently isolated, explicitly approved disposable target, compare schema/data invariants and record elapsed time. Do not use production or rewind the active pilot as a rehearsal. Any rehearsal resource creation needs an exact reviewed target and cost assessment.
4. Apply only reviewed migrations002–004, in order, with a receipt and schema check after each. No all-or-nothing guarantee is assumed across files. A failed/uncertain command stops the sequence: inspect provider state against pinned SQL before a deliberate retry. `IF NOT EXISTS` does not prove schema correctness. Do not drop/recreate tables to resolve drift.
5. Deploy only the inert content Worker; record deployment/version ID and returned settings. Verify flags, no routes, no scheduled triggers and exact bindings using provider metadata. If any mismatch appears, stop; no credentials or grants are added. Public HTTP probes belong to the later deliberate endpoint-enable checkpoint.
6. Before ownership/OAuth testing, review an expiring exact-target bootstrap plan for the nominated human main-admin account. Use the existing planner/executor, never ad-hoc grant SQL. Fresh verification and explicit approved fingerprint are required. Existing apply/status uncertain-outcome rules govern recovery.
7. Complete OAuth registration, source repository/fallback, scoped notification credential migration, real isolation/approval/revocation/manual/cost checks and production recovery separately. Enable the endpoint, then capabilities only through explicit reviewed changes. No credential supplied to state workflows may confer main-write authority.

## Commands for the operator

### Preflight and migration receipts

Run from the backend root before each remote write. This local check exits on any mismatch. Run with Python 3.11+.

```powershell
@'
import hashlib, json, pathlib, subprocess, sys, tomllib

def require(condition, label):
    if not condition:
        sys.exit("STOP: " + label)

def git(*args):
    return subprocess.check_output(["git", *args], text=True).strip()

plan = json.loads(pathlib.Path("pilot-deployment.local.json").read_text())
config = tomllib.loads(pathlib.Path("cloudflare-state-content-worker/wrangler.toml").read_text())
require(git("rev-parse", "HEAD") == plan["backendCommit"], "candidate commit")
require(not git("status", "--porcelain", "--untracked-files=all"), "working tree")
require(config["account_id"] == plan["accountId"], "account")
require(config["name"] == plan["workerName"] == "cms-state-content-pilot", "Worker name")
require(config["main"] == "index.js" and config["compatibility_date"] == "2026-10-01"
        and config["compatibility_flags"] == ["nodejs_compat"], "Worker entry point and runtime")
require(config["d1_databases"] == [{
    "binding": "DB", "database_id": plan["databaseId"], "database_name": "cms-pilot-west-bengal"
}], "D1 binding")
require(plan["databaseName"] == "cms-pilot-west-bengal" and plan["protectedDatabaseIds"]
        and plan["databaseId"] not in plan["protectedDatabaseIds"], "protected D1")
require(config["r2_buckets"] == [{"binding": "SNAPSHOT_BUCKET", "bucket_name": "cms-media"}], "R2 binding")
require(config["workers_dev"] is False and config["preview_urls"] is False
        and not any(config.get(key) for key in ("route", "routes", "triggers", "env")), "ingress")
variables = config["vars"]
require(all(variables.get(key) == "false" for key in (
    "NOTIFICATIONS_ENABLED", "PILOT_ACCESS_ENABLED", "PILOT_ACCESS_MUTATIONS_ENABLED")), "flags")
require(set(variables) == {"NOTIFICATIONS_ENABLED", "PILOT_ACCESS_ENABLED",
                           "PILOT_ACCESS_MUTATIONS_ENABLED", "EDITORIAL_REGISTRY"}, "initial variables")
require(json.loads(variables["EDITORIAL_REGISTRY"]) == {
    "schema_version": 1, "mainRepository": "breakthrough-india/cms", "chapters": [{
        "slug": "west-bengal", "name": "West Bengal", "enabled": False,
        "repository": "breakthrough-india/cms-west-bengal",
        "collections": ["articles", "news", "events"],
        "editorOrigin": "https://admin-breakthrough-india.pages.dev"
    }]
}, "editorial registry")
files = sorted(pathlib.Path("pilot-migrations").glob("*.sql"))
require([p.name[:3] for p in files] == ["001", "002", "003", "004"], "migration order")
require([{"file": p.name, "sha256": hashlib.sha256(p.read_bytes()).hexdigest()}
         for p in files] == plan["migrations"], "migration hashes")
print("Local preflight passed")
'@ | python -
if ($LASTEXITCODE -ne 0) { throw 'Stop before any provider write' }
```

Use the same explicit configuration to run `wrangler d1 info DB --config cloudflare-state-content-worker/wrangler.toml --json`. Require success and compare the returned UUID/name with the private manifest and the production denylist. Confirm the authenticated account ID against the same manifest using `wrangler whoami`. Stop on missing or conflicting evidence. Keep the successful preflight and provider receipt together.

Before 002 and after every file, use `wrangler d1 execute DB --config cloudflare-state-content-worker/wrangler.toml --remote --json --command` with the read-only query below. Save results privately. Compare the ordered rows with a fresh SQLite database built by applying the identical pinned prefix of migration files. Compare schema definitions as well as names. Follow the bootstrap planner's engine-table exclusions for comparison.

```sql
SELECT type, name, tbl_name, sql FROM sqlite_schema
WHERE sql IS NOT NULL ORDER BY type, name;
```

| Applied through | Expected application state |
|---|---|
| 001 | Empty `editorial_grants` and its declared indexes |
| 002 | Adds access state, guard, audit and rate tables and their declared indexes/triggers. The only state row is `id=1, revision=0, initialized=0`. All other application tables are empty |
| 003 | Adds empty `editorial_bootstrap_requests` and four bootstrap triggers. Other state stays as after 002 |
| 004 | Adds empty `editorial_notification_receipts`, two indexes and the bootstrap notification guard. Other state stays as after 003 |

Run `SELECT COUNT(*) FROM <table>` for each expected empty application table and `SELECT id,revision,initialized FROM editorial_access_state` from 002 onward. After a timeout or error, collect the same schema and state receipts. Resume at the next file only if the last completed prefix matches exactly. Partial or unexpected state requires separate reconciliation.

Commands below run from cms-backend. They are a reviewed sequence to execute only after the checkpoints above; this document is not a script or permission to run all commands. The ignored configuration contains the exact pilot binding and account.

Read-only/local preparation:

```powershell
git rev-parse HEAD
git status --short
wrangler whoami
wrangler d1 info cms-pilot-west-bengal --json
wrangler deployments list --name cms-state-content-pilot --json
wrangler d1 time-travel info cms-pilot-west-bengal --json
wrangler deploy --dry-run --config cloudflare-state-content-worker/wrangler.toml --outdir ../.tmp/pilot-deployment-review
```

Save provider receipts privately. A not-found response with verified account and permission is expected for the new Worker; do not suppress other errors. The dry-run output path resolves beneath the backend's ignored `.tmp/` directory.

Later authorized schema preparation, one command at a time with post-step inspection:

```powershell
wrangler d1 execute DB --config cloudflare-state-content-worker/wrangler.toml --remote --file pilot-migrations/002_editorial_access_management.sql
wrangler d1 execute DB --config cloudflare-state-content-worker/wrangler.toml --remote --file pilot-migrations/003_owner_bootstrap.sql
wrangler d1 execute DB --config cloudflare-state-content-worker/wrangler.toml --remote --file pilot-migrations/004_notification_receipts.sql
```

After004 require exact001–004 application schema, grants/audit/guard/rate/bootstrap/notification counts zero, and singleton access state initialized0/revision0. The existing bootstrap planner performs the strict schema/empty-state assertion before generating a plan. No ownership operation is part of migration application.

Later authorized inert deployment:

```powershell
wrangler deploy --config cloudflare-state-content-worker/wrangler.toml
wrangler deployments list --name cms-state-content-pilot --json
```

Do not upload production credentials. Separate pilot CURSOR_SECRET/PREVIEW_SECRET, OAuth credentials and the main-repository-only notification credential are later prerequisites, submitted through the secret store without arguments/logs/Git. Absence of secrets is intentional for the initial inert deployment.

Read back the active deployment and Worker settings in Cloudflare. Record version ID, both resource bindings, three flags and chapter state, the disabled workers.dev and preview URLs, and empty routes, custom domains and triggers. Save sanitized results and keep provider IDs in the private receipt. If an unexpected ingress exists, disable it immediately in the Worker settings and verify removal from the applicable hostname. Suspend further rollout and reconcile the binding or flag mismatch before continuing.

## Recovery and rollback

### D1 rehearsal before migration

Execution checkpoint, 30 November 2026: Cloudflare D1 rehearsal passed. The owner authorized local export of test data, and a fresh check found only the original application schema and zero grants. The export and private receipt are Git-ignored under the backend `.tmp/d1-recovery-rehearsal/` directory. Import into the distinct, unbound rehearsal database matched the source schema and zero grants. A synthetic marker was inserted and verified, then Time Travel restored the rehearsal database to its own pre-marker bookmark. The schema and zero-grant count matched and the marker was absent. Wrangler 4.90.0 rejected `--yes` for Time Travel, so the restore used the interactive confirmation after rechecking the rehearsal UUID. No pilot migration, production restore, or Worker deployment occurred. This exception for local test data does not establish production backup recovery.

Use an isolated Cloudflare rehearsal D1 with an independently verified UUID and no Worker bindings. Record the source and destination identities, operator, start time and acceptable recovery time before starting. Export the empty pilot's schema and data into a protected temporary location using `wrangler d1 export DB --remote --config cloudflare-state-content-worker/wrangler.toml --output <protected-file>`. Hash the retained file and import it with `wrangler d1 execute DB --remote --config <isolated-rehearsal-config> --file <protected-file>` after checking the destination differs from both live UUIDs. Compare schema and count receipts with the source. Record elapsed time and protected retention/disposition. Use synthetic rows to test restoration of populated state. For a Time Travel drill, take a bookmark on the rehearsal DB, make a synthetic change there, and restore that same DB to its own bookmark. Compare the result against the pre-change receipt. The pilot bookmark cannot be used to clone it. See [D1 export and import](https://developers.cloudflare.com/d1/best-practices/import-export-data/) and [Time Travel](https://developers.cloudflare.com/d1/reference/time-travel/).

### Public release freeze and restore

The main-site release operator freezes state dispatch and disables the normal Pages deploy workflow before selecting an artifact. Inspect queued and running deployments and cancel or wait for them to finish. Confirm the freeze with a fresh Actions and deployment read-back. Record the latest approved manifest revision, including withdrawals. Select the retained artifact matching that revision and verify file hashes with `node scripts/public-artifact.mjs verify <public-directory> <inventory-file>`. If there is no matching verified artifact, stop and resolve the approved release before cutover.

Restore through a separately reviewed manual GitHub Actions workflow that accepts the retained artifact by exact run/artifact ID, verifies its inventory, and uploads the verified directory using the existing Pages upload/deploy actions under the Pages environment. Keep the normal workflow frozen. Confirm the served Pages deployment ID, representative approved and withdrawn URLs, and the reviewed artifact hash receipt. Rehearse this workflow before cutover. Verify Worker ingress and triggers separately after a version rollback.

### Notification cutover per state

The main-site release operator freezes the affected state's legacy notifier and waits for in-flight jobs to finish. Confirm the new main-only publication pipeline is active before accepting production dispatch. Verify the source's immutable IDs and workflow, then test the new receiver with an approved state revision and verify one build plus replay suppression. Remove the state-held `MAIN_REPO_PAT` references and secret grants, inventory other users of the underlying credential, and revoke or rotate it at the issuer. Verify it can no longer authorize main-repo dispatch through the issuer's revocation record or a controlled authorization check. Confirm any migrated workflow has only OIDC-based notification authority. If the receiver, build or credential retirement cannot be verified, leave that state's automatic publishing paused and retain the approved public artifact. Resume via the repaired receiver after acceptance. Do not restore a state-held main-write credential.

Before first deploy, retain the private disabled configuration and exact source ref independently of the working checkout. After deploy, retain its actual version ID as the disabled baseline. First deployment has no previous pilot version; never invent a rollback version or reuse an unrelated Worker.

For an initial inert deployment failure: leave the pilot disabled and preserve D1. If a deployment exists, recheck its exact bindings and forward-deploy the retained disabled configuration from the same reviewed source. No schema downgrade, deletion, grant restoration or production change is necessary.

For a later activated-pilot rollback: pause notifications and grant mutations; disable chapter/editor access and public routing as appropriate; retain independent national withdrawal until the approved public artifact is frozen. Redeploy the retained disabled configuration only after verifying it still binds the same pilot resources. Configuration rollback must not revert D1/R2 data. An emergency code-only rollback may use `wrangler rollback <verified-disabled-version-id> --name cms-state-content-pilot` only after checking version configuration/bindings and preserving current source/data. The version is unavailable until first deployment and must be privately recorded then.

Never restore a pre-bootstrap D1 bookmark over subsequent grants/revocations/audit/receipts. Diagnose and recover forward, or use a separately reviewed restoration with reconciliation that retains later writes and revocations. Production configuration/data and R2 retention/restore evidence remain cutover prerequisites; the existing pilot is not a production backup. No table-copy shortcut is treated as complete recovery.

Public cutover requires a retained hash-verified artifact enforcing main-only exact-revision selection. Rehearse restoring it without reconnecting old state-controlled flags. Keep national builds/dispatch frozen during unsafe rollback and retain approval/withdrawal/source histories. GitHub editing restricted to the West Bengal repository is the chosen fallback, but repository permissions and recovery timing still need real tests.

## Validation, cost and consistency

Owner-reported browser acceptance: signed in to the pilot preview as the owner, saw the active owner and revision 1 bootstrap audit entry with changes paused, confirmed that a GitHub account without a pilot grant was denied, and confirmed operational admin routes were unavailable to the pilot session. This closes those read-only browser checks only.

Controlled assignment/revocation test (T023/T026, access003 T016/T017): publish the approved blank public West Bengal template only if the exact GitHub name is available. Keep the chapter and notifications disabled. A separately identified human test editor must have write access only to West Bengal and no main or other-state write rights. Verify GitHub membership separately. The owner uses the portal to resolve the identity, assign only `state_editor` for West Bengal, verify the next revision and audit, revoke that grant, and verify the following revision, audit and denied access. Enable mutations only for the bounded test, then pause them again. The disabled chapter cannot demonstrate an editor sign-in before revocation. Require a separate controlled chapter-enable test to prove own-state access while granted and immediate denial after revocation. No owner revocation or public cutover belongs to this test.

Provisioning evidence: verified the GitHub account and an absent repository name, created public `breakthrough-india/cms-west-bengal`, checked all 11 staged files against the provisioner hashes, and verified remote `main` at `49f5e3e5251772ca2cf33ae076c55f1163ca8c2a`. The initial template carries no dispatch credential and its notifier requires explicit enablement. No editor identified or invited yet. Assignment/revocation awaits an approved test identity and verified repository rights. Mutations stay paused until the test is ready.

Test-editor preflight: the nominated human account already has GitHub write access to Karnataka and read access to West Bengal and the main repository. This account cannot serve as the West Bengal-only GitHub isolation test identity. Existing access was preserved, and no invitation or pilot grant was issued.

On 1 December 2026 the site owner authorized removing the nominated editor's Karnataka access for this test. Verified a direct Write grant, removed it, and confirmed effective permissions fell to Read. Main and West Bengal were also Read at verification. Issued a West Bengal-only Write invitation. Acceptance and fresh permission checks must precede the portal grant test. No pilot grant or flag changed.

Invitation acceptance verified on 1 December 2026: the nominated editor has Write on West Bengal, Read on main, Karnataka and Kerala, and no access to backend, portal or automation repositories. GitHub repository isolation preflight passed. Portal assignment and revocation remain pending.

Grant-and-revoke test passed on 1 December 2026. The owner confirmed the four portal and Cloudflare steps, including the pause banner after redeploy. A read-only query of the pinned pilot D1 independently confirmed revision 2 assigned the West Bengal state-editor grant, revision 3 revoked it, the grant remains inactive, and the sole owner is still active. This closes the grant lifecycle and pause checks. Authenticated West Bengal editing and immediate revocation enforcement with the chapter enabled remain separate acceptance checks.

Editing test preparation: reverified the West Bengal main ref and the test editor's confirmed Write access. Rotated the plain-text cursor signing value into an encrypted Worker secret and verified its active binding type. Prepared ignored auth/content configurations for a coordinated test window, with only West Bengal enabled and notifications off. Keep the active read-only deployment until both human participants are ready. After the test, revoke any temporary grant, restore both disabled-chapter configurations and verify grant changes are paused. Do not change the public-site registry during the test.

Coordinated test window opened on 1 December 2026 after both participants reported readiness. Verified both active Worker versions bind the pinned pilot DB and enable West Bengal. Verified content grant mutations are on for the test, notifications are off and the signing secret remains encrypted. Await owner/editor browser evidence before restoring read-only settings.

Coordinated test completed on 1 December 2026. The participants confirmed editor sign-in, own-state draft save, unavailable national and access management features, and denial of both an existing-session save and a new sign-in after revocation. Independently verified audit revisions 4 (assignment) and 5 (revocation), one active owner, and the inactive test editor grant. The GitHub draft `content/articles/pilot-access-test-20261201/index.md` remains marked draft and contains no post-revocation test text. Restored both Workers and verified the chapter disabled on both, with content grant mutations and notifications off. The GitHub Write invitation remains accepted separately from the revoked portal grant. This completes the coordinated owner/editor test only. Public cutover and national exact-revision acceptance remain open.

Owner-only OAuth acceptance (T012/T026, FR-002/013): owner registered a separate GitHub OAuth app and authorized Wrangler setup. Prepare ignored auth and content configurations using the verified Pages alias and pilot D1. Retain the current inert content configuration for rollback. Deploy the auth Worker and install its independent state secret. The operator installs the app credentials directly through Wrangler. Confirm the callback hostname before enabling the content endpoint and rebuilding the preview. Keep chapter editing, access mutations and notifications off throughout. No contract or grant change is needed. Verify a real owner login and denied ungranted login before advancing acceptance.

OAuth deployment evidence: both pilot configurations passed Wrangler dry runs. Deployed `cms-state-content-pilot-auth` at `https://cms-state-content-pilot-auth.breakthrough-science-society.workers.dev` and installed a generated state secret. Content configuration prepared with the disabled baseline retained. GitHub client credentials and callback confirmation are pending before content read-only deployment and preview rebuild.

Read-only portal rollout: the owner confirmed the callback and installed both GitHub credentials. Verified the three secret names and the redirect to GitHub. Deployed the content Worker with Pilot Access reads enabled, mutations and notifications off, and the chapter disabled. Published preview `a964e75d` with both Worker origins. The stable alias served the expected bundle. The session endpoint returned 401 without a bearer at the preview origin and 403 without Origin. The real owner and ungranted-user sign-in checks remain pending.

Portal preview correction (T012/T026): the initial bundle served HTTP 200 but failed during browser startup because the shared portal required seven operational settings. Add an explicit pilot-only build mode to the existing portal. In that mode, omit the operational login and reject builds that supply operational service settings. Show a waiting message until both pilot URLs are configured. Keep the production configuration checks and login unchanged. Verify the real browser startup on the branch preview. The pilot session and server permission contracts are unchanged. Roll back by leaving the pilot routes disabled and redeploying a reviewed preview build if needed.

Correction evidence: built with `VITE_PILOT_ONLY=true` and all operational settings omitted. The normal portal test suite passed all 80 tests. Published the local correction to preview deployment `2333050c`; the browser rendered the pilot title and waiting message. The production deployment stayed at `2a53f5a`. Source edits remain local on the candidate branch. Authenticated acceptance awaits both pilot Worker URLs.

Portal preview checkpoint: built portal commit `e679f87` from an isolated source archive using `npm ci` and `npm run build` after the primary Windows checkout hit a locked Lightning CSS binary. Uploaded to Pages project `admin-breakthrough-india`, branch `pilot/west-bengal-editor`. Pages confirmed Preview and source `e679f87`. The stable origin `https://pilot-west-bengal-editor.admin-breakthrough-india.pages.dev` returned HTTP 200, the expected build entry point and `noindex`. The production deployment stayed on `main` at `2a53f5a`. This initial preview has no pilot Worker URLs. Use the verified alias when preparing the OAuth registration and both pilot Worker registries.

First-owner result, 30 November 2026: the site owner approved the refreshed plan ending in `39f0545b` and ran the executor. The private receipt reports committed, matches the approved fingerprint, operation and immutable owner identity, and records an active `breakthrough-india` owner at revision 1 with an audit receipt. The executor changed ownership only. The Worker remains disabled. Revoke the temporary D1 Write token after verification. OAuth registration and authenticated portal acceptance are separate checkpoints.

The site owner confirmed the disabled Worker settings in the Cloudflare dashboard, including the active version, routing and preview URL settings, triggers, bindings and flags. Prepared the ignored bootstrap target file for the read-only planner. Plan generation requires a scoped Cloudflare API token in the planner environment. No ownership record has been created.

Approved deployment result, 30 November 2026: the site owner approved Step 3 and Step 4 in chat after preflight. The two Step 1 contract clarifications were made in documentation only. Applied 002, 003 and 004 separately to the pinned pilot D1. After each migration, remote schema definitions matched the same prefix applied locally and application tables were empty apart from the singleton access state at revision 0, initialized 0. Deployed `cms-state-content-pilot` from the pinned runtime source. Provider version read-back confirmed the exact pilot D1 UUID, `cms-media`, all three flags false and the chapter disabled. Wrangler reported no deploy targets. The private deployment/version receipts and disabled configuration identify the rollback baseline. Independent dashboard read-back of the individual preview URL and trigger settings remains pending. No owner bootstrap, OAuth configuration or activation was performed.

Step 2 preflight, 30 November 2026: verified the pinned commit, local configuration and four migration hashes. Cloudflare account and pilot UUID matched. The remote application schema matched the rehearsed 001 schema and grants remained zero. Cloudflare confirmed the Worker name was unused. The disabled dry run passed with the pilot D1 and existing media bucket (155.04 KiB, 37.30 KiB gzip). Recorded as read-only preparation. The Step 1 contract findings and reviewer decision remain open before remote migrations. Recheck the target immediately before the first write.

Author-maintained preparation checks (not reviewer approval):

- [x] Source candidate and previously verified account/pilot identities identified.
- [x] Migration order, partial-failure handling and no-destructive rollback specified.
- [x] Separate disabled deployment, ownership, OAuth, notifications and cutover checkpoints specified.
- [x] Private configuration and pinned migration manifest prepared. Both files are Git-ignored.
- [x] Disabled Worker dry-run passed (155.04 KiB, 37.30 KiB gzip) with the isolated pilot D1, existing media bucket and all three feature flags false.
- [x] Cloudflare returned Worker-not-found code 10007 for the proposed name. Recheck immediately before creating the Worker.
- [x] Local migration, bootstrap and recovery regression tests passed (25 tests using disposable SQLite).
- [x] Review follow-up: local preflight passed against the pinned backend and ignored configuration. The runbook now defines per-migration receipts, deployment read-back, isolated recovery, publication freeze and credential retirement.
- [x] Complete and record the isolated Cloudflare D1 recovery rehearsal.
- [ ] Record reviewer decisions before deployment.

Author security and contract review, 30 November 2026: reran all 167 backend tests against pinned commit 8153b7c. Reviewed the separation of editorial Origin checks, owner-managed access and machine notification identity, plus bootstrap schema and replay requirements. Tightened the runbook preflight to pin the Worker entry point and compatibility settings and verify the entire editorial registry, including target repositories and exact portal origin. Reviewer-owned requirements decisions remain open under parent T004 and access003 T001/T002/T023. Live OAuth, GitHub isolation and notification credential retirement remain separate cutover checks.
- [ ] Implement and rehearse the manual verified-artifact Pages workflow before public cutover (T032). Rehearse per-state credential retirement and failure hold before enabling production notifications (T031).

Initial preparation adds no resource and no paid upgrade. An inert Worker reuses the existing isolated DB and bucket; actual deployment still consumes account resources. Recovery-test resources are separately scoped, not silently created. Existing operating owner is breakthrough-india; measure Worker/D1/R2/Actions usage before activation and review weekly/after30days at the existing80% quota/2x build-duration thresholds. No new pricing claim is required by this plan.

Consistency: parent FR-012/014/020 map to T041 preparation and still-open T020/T024/T031–T033 execution; access003 T020/T023 own identity/bootstrap/review gates. Backend contracts and001–004 manifest remain authoritative. No wire contract/data model changes; no new checklist approval or production evidence inferred. Local tests recorded in candidate-release-2026-11-30.md remain applicable because this step changes documentation/private configuration only.
