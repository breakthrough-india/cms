# Pilot validation guide — design stage

1. Verify source recovery tags and later content commits; capture real deployments/configuration and rehearse restoration. Production backup is separate from pilot D1 isolation.
2. Before applying any remote schema, run local pilot schema/constraint tests, backend tests, portal tests/lint/build and Hugo regression build. Never copy production member/registration data or live grants to fixtures.
3. Test West Bengal-only, Karnataka-only, Kerala-only, national-only, owner, revoked and unauthenticated identities. Manipulated targets/paths and direct requests must not bypass denial. Check repository permission independently of D1 grant.
4. Approve source A; publish B changing body/title/slug/assets; national cards, search, feeds, taxonomies and destination must stay A. Review B, replace approval, withdraw, and test concurrency/missing-source/missing-media failures. No implicit approval from state flags.
5. Check keyboard, focus, error announcements and 320/768/1280 layouts. Session expiry/conflicts preserve local work and never retry overwrites automatically.
6. Rehearse disabling the pilot and restoring old applications without deleting new content, grants or approvals. Full rollback may restore baseline selection behavior; report enforcement inactive.
7. Provision exact repository/Worker only after contract, tasks, security and consistency review. Add real grants only after identities and repository rights are approved. Existing production bindings remain unchanged.
8. Enable only after all tests/recovery gates pass. Record versions, cost baseline and operator; review weekly and at 30 days. No live activation is claimed by these instructions.
