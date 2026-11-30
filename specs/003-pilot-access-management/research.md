# Research and Clarification Decisions

## Executor extension — 30 November2026

The [REST query reference](https://developers.cloudflare.com/api/resources/d1/subresources/database/methods/query/) documents batch shapes, while explicit rollback wording is for the Worker binding. Avoid assuming equivalence. [SQLite transactions](https://www.sqlite.org/lang_transaction.html) and [trigger abort behavior](https://www.sqlite.org/lang_createtrigger.html) support one INSERT whose triggers perform all initialization. Migration003 uses that boundary; local D1 tests prove rollback without an outer batch. No manual BEGIN/COMMIT or multi-statement REST submission.

Planner pins001–003; older two-migration plans must be regenerated. Separate executor defaults dry-run, verifies fresh original-operator/provider evidence, then checks original receipt. A new write also checks candidate/expiry/empty state; uncertain response causes only receipt lookup. Status can inspect expired original plans and report later revocation without restoration. Twelve bootstrap plus nine executor/recovery cases pass on SQLite/local D1; backend151 passed. No actual provider target/identity query or write occurred. Prior sections describe their earlier implementation checkpoints.

Date: 2026-11-29. Design decisions below; local implementation evidence is recorded in quickstart.md.

## Foundation implementation decisions

Use the existing pilot D1 for a rolling60-second limiter: indexed timestamps, atomic expired-row cleanup and conditional insert, max10 rows per owner. Cleanup applies globally through an expiry index so idle accounts do not retain request IDs indefinitely after subsequent traffic. Calls are owner-gated, with an additional active-owner predicate inside the limiter transaction. No in-memory limiter or new provider binding/service. A limit rejection can commit expiry cleanup but cannot mutate grants or audit.

Grant changes use a transient singleton guard with named non-null constraints, checked changes() counts after each write, original grant snapshots in immutable audit, and one batch. Compare-and-swap revision and actor checks execute inside the batch. The audit receipt snapshot is preserved on replay even if the grant is later revoked/regranted. Audit and initialization deletion/reset are blocked by triggers. Migration is repeatable but never drops history.

Local actual SQLite and D1 fixtures pass13 transaction scenarios. Each mutation uses9 prepared batch statements plus bounded owner/receipt reads and SHA-256 of canonical operation fields. Limiter uses two batch statements plus owner read; row cleanup is indexed and bounded by eligible owner count and10 requests each. Measure actual D1 usage/latency before release rather than assuming free capacity. Access routes and strict portal client/session compatibility are now implemented locally behind separate default-off feature/write switches, with12 additional HTTP scenarios passing on local D1. No real grants or new credentials. T005/T008 are locally complete; the screen, bootstrap and release gates remain pending.

## API integration decisions

Subsequent screen integration adds authenticated options (registered state labels/enabled status/write flag), avoiding a copied state registry. The lazy owner-only screen now supports assignment/revocation, private audit and operation recovery; see design/pilot-access-layout.md and current quickstart evidence. Old API checkpoint statements below describe that earlier increment, not a live deployment. No extra database/migration/service or network polling was needed.

Resolve and submit use [GitHub user lookup by immutable ID](https://docs.github.com/en/rest/users/users#get-a-user-using-their-id) and the documented collaborator permission endpoint; built-in effective roles only. Revoke can proceed when the stored subject account is missing, without checking its repository rights. Remaining owner must still be human, active and current main admin. Same-operation replay precedes target/proof checks after actor authorization and payload-fingerprint matching, so uncertain outcomes remain recoverable after permission/proof changes.

Global access:manage is accepted only with explicit owner role; chapter capability arrays reject it. Session emission performs fresh owner/main-admin authorization and requires PILOT_ACCESS_ENABLED=true. False/missing feature configuration preserves old sessions. Default sample flags remain false; no UI navigation added yet. Pagination reads revision and bounded rows in one D1 batch. Proof/cursor purposes, actor and Origin are signed; no personal identity cache is needed for lists (display login may be null).

The60-second response deadline cancels body/upstream reads and checks before starting a write. Already submitted D1 batches cannot be safely cancelled; response503 can mean uncertain outcome and must lead to original-operation receipt recovery. No compensating grant restore is attempted. No automatic mutation retry in the portal client.

## Atomicity

Plan-only bootstrap has12 passing cases on SQLite and local D1. Schema inspection, private file/CLI handling and exact target/identity pinning use built-in Node24 modules; no dependency/service is added. Provider metadata and the one fixed SELECT follow [Cloudflare database metadata](https://developers.cloudflare.com/api/resources/d1/subresources/database/methods/get/) and [read-query API](https://developers.cloudflare.com/api/resources/d1/subresources/database/methods/query/) shapes. Planning uses two Cloudflare reads and five GitHub identity/permission reads, with bounded responses/timeouts and no provider writes. The full provider-observation timestamp/TTL is fingerprinted; actual apply is deliberately not implemented and must renew all evidence.

Bootstrap schema inspection compares exact application DDL and migration digests, excluding only SQLite internals plus the explicitly known _cf_KV, _cf_METADATA and d1_migrations tables. Local D1 adds _cf_METADATA for runtime bookkeeping; [Cloudflare's runtime implementation](https://github.com/cloudflare/workerd/blob/main/src/workerd/util/sqlite-metadata.h) documents that engine-owned table. A local D1/SQLite comparison confirmed no application-DDL differences. Unknown tables or altered application DDL still refuse bootstrap; there is no blanket ignore for arbitrary _cf_ names. This is a platform-metadata adjustment, not a relaxation of grant/audit/schema checks.

Use one prepared D1 batch for guard, grant mutation, revision and audit. D1 documents ordered transactional batches and rollback on statement errors: [D1 Database](https://developers.cloudflare.com/d1/worker-api/d1-database/). A zero-row UPDATE is successful SQL: [SQLite UPDATE](https://www.sqlite.org/lang_update.html). Checking affected rows after an unconditional audit batch cannot undo the commit.

Require in-batch assertion failure for stale revision, inactive actor, invalid transition or unexpected mutation count. Constraint-backed guard rows are one option: computed assertions must be non-null0/1; subqueries belong in inserted expressions rather than CHECK definitions: [SQLite CREATE TABLE](https://www.sqlite.org/lang_createtable.html). Do not suppress failures with OR IGNORE. Preserve authorized actor evidence before self-revocation. No JavaScript interleaving or manual BEGIN is assumed.

[SQLite isolation](https://www.sqlite.org/isolation.html) documents serialized writers. Design inference: actor/revision/owner predicates within the same write transaction prevent concurrent cross-revocation from removing both owners. Actual local D1 tests must prove this; mocks are insufficient.

## Identity and permission

Resolve human identities server-side and bind numeric IDs. Recipient rights use [GitHub collaborator permissions](https://docs.github.com/en/rest/collaborators/collaborators#get-repository-permissions-for-a-user). Current actor main-admin permission is also mandatory, avoiding an extra broad service credential. Missing inspection permission, pending invitation, unknown effective/custom role or upstream outage fails closed; public visibility never proves push/admin. Portal does not manage GitHub memberships.

## Rejected alternatives

Operational admin as pilot owner merges authority; username-only grants break on rename/reuse; unconditional audit after conditional update records false successes; extra database/service increases cost; restoring revoked grants violates rollback; invitation administration adds unnecessary privilege. External GitHub grants and legacy notification credentials remain parent activation checks.
