# Feature Specification: Pilot Access Management

**Feature directory**: `003-pilot-access-management` | **Working branch**: `pilot/west-bengal-editor`
**Created**: 2026-11-29 | **Status**: Draft; local API, screen, planner and guarded executor implemented; live execution/full acceptance and reviewer approval pending
**Input**: Manage pilot editors and national reviewers through the portal; bootstrap only the initial owner separately. Continue every step using Spec Kit.
**Parent**: [Central state editor](../002-central-state-editor/spec.md). This feature closes its portal grant-management gap; it does not activate the pilot.

**West Bengal-only test clarification (2 December 2026)**: The owner wants to assign a second, state-only user through the portal during isolated West Bengal acceptance. Enable grant mutations only on the already deployed pilot Worker after verifying exact D1/Worker versions, owner authority, target GitHub repository write permission and absence of main/Karnataka/Kerala write permission. The owner confirms the resolved immutable identity and scope in the portal; no developer SQL grant or invitation is substituted. Keep notifications off and national approvals directed at the isolated CMS sandbox. Disable the mutation switch after assignment/revocation acceptance while preserving grants, revision and audit history. This does not approve production activation or reviewer-owned checklist markers.

**State-only sign-in repair (3 December 2026)**: A portal grant must be usable by the named state editor through the pilot OAuth callback. The OAuth Worker must use the same enabled chapter, repository, editor origin, and isolated main-repository target as the active content Worker. A disabled chapter in the OAuth registry can admit an owner while rejecting a state-only editor. Grant assignment does not send an invitation while pilot notifications are disabled; the owner supplies the portal URL out of band. Verify the OAuth and content Worker registries together before state-only acceptance, preserve prior versions for rollback, and do not change national or production OAuth configuration.

## User Scenarios & Testing

### User Story 1 — Assign scoped access (Priority: P1)

A pilot owner looks up a GitHub username, sees the resolved immutable identity and required repository permission, and explicitly assigns a state-editor or national-editor role.

**Why this priority**: Operators should manage people through the portal without hand-written SQL or a batch of usernames supplied to developers.
**Independent Test**: With synthetic identities and repositories, assign West Bengal editing and national reviewing independently; demonstrate no authority transfer to other states or the main site.

1. **Given** an active pilot owner with main-repository admin permission, **When** a human identity with West Bengal push permission is confirmed, **Then** only that state's editor grant is recorded.
2. **Given** a state editor or an operational CMS administrator without pilot ownership, **When** access management is requested, **Then** both its data and mutations are denied.
3. **Given** a pending invitation, missing permission or unavailable GitHub service, **When** assignment is attempted, **Then** no grant is written and the owner receives a repairable error.

### User Story 2 — Revoke and reconcile changes (Priority: P1)

An owner reviews active/revoked assignments and an audit history, revokes access with a reason, and resolves concurrent edits without losing form values.

**Why this priority**: Access removal and accountable changes are as important as assignment.
**Independent Test**: Race two owner requests and retry an uncertain response; assert one intended transition per operation and no partial audit writes.

1. **Given** an active editor, **When** its grant is revoked, **Then** its next protected request is denied even with an existing session.
2. **Given** an outdated access revision, **When** an owner submits a change, **Then** nothing changes and entered values remain available for explicit reconciliation.
3. **Given** a committed change whose response was lost, **When** the same operation is retried, **Then** the original receipt is returned without another mutation.

### User Story 3 — Establish and rotate ownership (Priority: P1)

An operator bootstraps the first verified owner once. Owners subsequently add other owners and safely revoke obsolete ownership through the portal.

**Why this priority**: There must be no public first-owner claim or accidental owner lockout.
**Independent Test**: Bootstrap an empty local database, reject a second bootstrap, add owner B, then race A/B revocations; exactly one owner remains.

1. **Given** an uninitialized pilot database, **When** an explicitly targeted and reviewed bootstrap is applied for a verified main admin, **Then** one owner, initialization marker and audit record are committed atomically.
2. **Given** the last active owner, **When** removal is requested, **Then** it is denied without changes.
3. **Given** another active owner whose main-admin permission has freshly been verified, **When** ownership is removed, **Then** the actor and revision are rechecked in the same atomic change.

## Clarifications

Notification receiver follow-up2026-11-30 extends the existing pilot schema to001-004. Bootstrap strict schema/empty-state checks include notificationCount0 and reject existing machine receipts; old plans require regeneration. Ordered schema inputs live in backend pilot-migrations/manifest.js. Notifications stay disabled through initial ownership and independent acceptance. No access API authorization or wire shape changes; parent002 notification-v1 owns machine notification behavior.

Decisions derived from the user's portal-management request and existing isolation/rollback constraints; these are design defaults, not claims of live approval:
- Pilot owners are separate from existing operational administrators. Main repository admin permission is additionally required to manage access.
- Portal assignment checks existing GitHub permissions; collaborator invitations and GitHub membership changes are outside this feature.
- Only the first owner requires an operator bootstrap. Later editor, reviewer and owner changes use the portal.
- Role names remain `state_editor`, `national_editor`, `owner`; a national-editor grant is the portal's national reviewer role.
- Disabled registered states can receive prepared grants, but their content editing stays disabled by the parent feature.
- Access routes/session discovery and grant writes have separate default-off switches. Signatures reuse the existing secret with distinct access purposes. Revocation uses stored immutable identity if the subject account is unavailable; an existing committed operation can be recovered after actor reauthorization without repeating target checks. See the backend-owned contract for exact ordering.
- The screen obtains registered state labels and the write-pause status from authenticated access options. Drafts and pending operations remain in memory only. On an uncertain result it freezes that operation's ID/payload/revision for explicit receipt lookup or same-ID retry; copying a draft excludes tokens/proofs. A saved operation ID can also be looked up after signing in again.
- Initial-owner tooling is plan-only, pins a private pilot target plus production denylist, verifies fresh operator/candidate human main-admin rights and exact empty schema, and produces an expiring fingerprinted private plan. Local transaction fixtures do not authorize remote execution. Any future apply requires renewed live verification and exact-target review.
- The separate executor defaults to dry-run; explicit apply uses one guarded SQL statement with atomic trigger-based initialization and server-clock expiry. Status checks use the original operation and report later revocation without restoring authority. REST batch transaction guarantees are not assumed. Migration003 and regenerated plans are required before live execution.

## Requirements

### Functional Requirements

- **FR-001**: Every access endpoint MUST require fresh pilot identity, active explicit owner grant and current main-repository admin permission. Existing operational roles MUST NOT imply pilot authority. Server checks remain authoritative if controls are hidden.
- **FR-002**: Assignments MUST bind a positive immutable GitHub user ID to a human account; show current login and numeric ID before confirmation. Renames or reused usernames MUST NOT transfer authority. Resolve on the server and revalidate at submission.
- **FR-003**: State editors MUST have push permission to exactly one registered state per assignment; national editors require main push; owners require main admin. Missing, pending, ambiguous or unavailable permission evidence MUST fail closed. Portal MUST NOT change GitHub memberships.
- **FR-004**: Owners MUST list active/revoked grants, assign/regrant a role, revoke a grant and read audit history. Unknown states, malformed IDs, duplicate active assignments and arbitrary repository names MUST be rejected. Existing disabled-state restrictions remain in force.
- **FR-005**: Each mutation MUST atomically recheck active actor ownership, expected access revision and target transition, then change exactly one grant, advance revision once and append one audit record. Failed predicates, zero-row mutations or audit failures MUST roll back everything.
- **FR-006**: Owner removal MUST leave at least one distinct active owner identity, with another remaining owner's main-admin permission freshly verified. Concurrent cross-revocation MUST permit at most one success. Rechecking actor ownership occurs before authorized self-revocation within the same transaction.
- **FR-007**: Mutations MUST require an operation ID and explicit confirmation. Same actor/operation/payload retries return the original receipt after fresh authorization; changed payload reuse conflicts. No automatic retry with a new operation ID after uncertain results.
- **FR-008**: First-owner initialization MUST have no HTTP self-claim endpoint, require an explicitly verified pilot database and human main-admin identity, and atomically record a permanent initialization latch. Existing grants MUST prevent silent bootstrap. Later loss of GitHub admin rights requires a separately reviewed operator recovery, never an automatic rebootstrap.
- **FR-009**: Private audit MUST record actor/subject immutable IDs, role/state, before/after activity, reason, UTC time, operation ID and resulting revision. No tokens, email addresses or public repository grant lists. Current login is display-only metadata. Retain audit through the pilot and 90 days after closure, then obtain owner retention/deletion disposition; no automatic deletion in this feature.
- **FR-010**: The Pilot Access page MUST reuse the existing portal shell, type scale, controls and responsive layouts; provide loading, empty, denied, stale revision, dependency outage and uncertain-result states; preserve unsaved inputs; require deliberate refresh/reconfirmation. It MUST be keyboard usable with visible focus, labelled errors/status and WCAG 2.2 AA contrast at 320/768/1280 widths.
- **FR-011**: Requests MUST be bounded: page size 20 default/50 maximum, at most 1,000 grant tuples, ten-minute identity proofs, 10-second upstream timeout and 60-second overall deadline. Resolve/mutate endpoints MUST permit at most ten requests per actor per minute, with 429 on excess; authorization cannot depend on that limiter alone. Audit pagination MUST avoid scanning the entire history.
- **FR-012**: Rollback MUST preserve grants, initialization, audit and revision data. Disable access mutations without resurrecting removed grants or state-selected national content. Existing content authorization MUST continue checking current grants. No public rebuild is triggered by grant changes.
- **FR-013**: Contract, SQLite/D1 transaction, authorization and portal tests MUST cover stories and failures before activation, including concurrency, rename/reuse, expired proofs, stale actor, zero-row changes, audit failure and keyboard/manual recovery scenarios. Production-admin and parent content API regressions MUST remain green.
- **FR-014**: Reuse the existing isolated pilot Worker and D1; no new paid service or database. Record owner, request/query/storage baseline, weekly pilot review, 30-day review and intervention at 80% quota or twice baseline latency. External GitHub permissions and legacy state notification credentials remain independent activation checks in the parent feature.

### Key Entities

- **Grant**: existing immutable user/role/state tuple and current active status.
- **Access revision**: global monotonic version for conditional writes and consistent pagination.
- **Identity proof**: short-lived actor-bound resolution receipt; never standalone authorization.
- **Access operation/audit**: private durable change receipt and before/after evidence.
- **Initialization marker**: one-time bootstrap latch, never reset by portal rollback.

## Edge Cases

Owner A and B concurrently revoke each other; self-revocation; all owners losing external admin rights; username rename/reuse; GitHub invitation not accepted; inactive tuple regrant; disabled state; expired identity proof; lost mutation response; revoked actor retry; stale pagination; full grant capacity; audit insertion failure; bootstrap on a nonempty/unlatched database; dependency outage. All fail closed or require explicit reconciliation, without clearing entered values or granting fallback authority.

## Success Criteria

- **SC-001**: All unauthorized-role/state/main-permission matrix cases are denied, including direct API calls and existing sessions after revocation.
- **SC-002**: Race and rollback fixtures produce exactly one revision/audit per successful change and zero partial changes; last-owner invariant holds in both request orderings.
- **SC-003**: A verified owner can assign and revoke a prepared identity within two minutes excluding external GitHub permission setup; no SQL is needed after bootstrap.
- **SC-004**: Owner workflows are usable by keyboard at all three specified widths; errors preserve inputs and screen readers receive status/error announcements.
- **SC-005**: Rehearsed rollback disables new management while retaining all access history and keeping state-controlled national selection blocked.
- **SC-006**: Measured pilot usage has an identified operator and fits the existing resource limits before activation; no new paid dependency is introduced.

## Assumptions and Boundaries

Convergence clarification (2026-11-30): C9 resolves development-tooling advisories through compatible upstream maintenance while preserving current UI styles. C10 excludes generated backend .tmp output from commit candidates; exact staged scanning remains required before a future commit. C11 distinguishes current status from dated historical evidence. These are FR-013 release-maintenance tasks, not authority or deployment changes. C3-C8 require independent external/manual evidence and cannot be declared complete from automated fixtures.

At most 100 pilot people and ten access changes/day initially. Operator is the repository maintainer until a named operating owner is recorded before activation. GitHub is the identity/permission authority, not an invitation system supplied by this feature. No bulk grants, account passwords, multi-state wildcard, automated owner recovery, GitHub membership administration or new public publishing behavior. Actual initial owner identity and private resource IDs are deployment inputs, never source constants. Design completion does not approve reviewer checklists or authorize live activation.
