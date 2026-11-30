# Pilot Access Data Model

Current executor extension: migration003 adds `editorial_bootstrap_requests`, a singleton immutable operation/actor/owner/reason/fingerprint, issue/expiry, server commit time and bounded schema assertion. BEFORE/AFTER INSERT triggers enforce exact schema, uninitialized/empty state and database-clock expiry; owner/latch/audit changes share that one statement and abort together on failed/ignored writes. Planner expects bootstrapCount0. Status joins the immutable receipt with audit/current grant state and never reactivates a later revoked owner. Ordinary grant management still uses its existing batch guard; bootstrap no longer needs an outer batch transaction.

Additive pilot-only migration; no production copy or seeded identity.

| Entity | Data and invariant |
|---|---|
| Existing `editorial_grants` | Unique user-ID/role/state tuple; active/revoked timestamp consistency. Regrant reactivates tuple; no hard delete. |
| `editorial_access_state` | Singleton safe-integer revision and permanent initialized flag. Nonempty existing grants without latch require operator reconciliation. |
| `editorial_access_audit` | Actor/subject IDs, role/state, before/after activity, reason, UTC timestamp, resulting revision, operation ID and canonical request fingerprint. Unique actor/operation and resulting revision; indexed revision pagination; immutable via portal. |
| Transaction guard | Non-null constraint-backed assertions and pre-change actor evidence inside batch; transient or bounded, never a second authority. |
| Display identity | Login/last-verified time only; private optional cache; ID alone authorizes. No email/avatar/profile copy. |

Transitions: absent->active; revoked->active; active->revoked. Repeated transitions conflict except exact operation replay. Owner/national state is empty; state editor uses registered slug. Capacity includes revoked tuples but must permit existing-tuple revoke/regrant at capacity.

Batch checks current actor owner, revision, before-state, capacity, and remaining-owner invariant. For owner removal another owner ID must remain active and have main-admin permission freshly verified immediately before the batch. Self-revocation uses pre-change actor evidence. Exactly one grant/revision/audit change succeeds or all roll back.

Proof expires in ten minutes and binds actor, target ID/login, role/state, transition, revision and grant ID if revoking. Proof never replaces fresh identity/permission checks. Fingerprint covers canonical transition/target/role/state/reason/revision, excluding renewable proof bytes. Replay follows fresh auth but precedes stale-revision evaluation; a revoked actor cannot replay.

Canonical fingerprint also includes selected remaining-owner ID and grant ID, while server timestamps and proof bytes are excluded. Exact committed replay precedes current subject-permission/proof-expiry checks. Access signatures have separate proof/cursor purposes and bind exact portal Origin; proof binds the registry-derived repository. List revision and rows share one read batch. Display login is null when not resolved; no per-row GitHub lookup is needed. Default-off feature and grant-write flags are independent; no schema/identity initialization happens on HTTP requests.

Reason: trimmed1–500 Unicode code points, no control characters. Audit retention: pilot plus90 days, then owner disposition, no automatic deletion. Lists omit unnecessary reasons; audit detail remains private.

Bootstrap plan is a private, expiring operator artifact: canonical target/production denylist, operator/candidate ID/login, reason, operation ID, migration/schema digests and expected revision0/initialized0/empty tables. No token or full provider payload. Its fingerprint is not authorization. Local batch descriptors use current exact schema/empty-state assertions, audit operator as actor/candidate as subject, initialize revision1/latch and retain immutable history. They expose no provider connection or public route. A separately reviewed executor must renew live verification before any remote use.
