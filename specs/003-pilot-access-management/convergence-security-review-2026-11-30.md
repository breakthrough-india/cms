# Pilot convergence, security and commit readiness review

Reviewed 30 November 2026 (Asia/Calcutta). Scope: the local cross-repository pilot candidate, parent002 central editing/national approvals and feature003 access management; existing publications are regression coverage. This is a source/local-test review, not independent security certification or live provider acceptance.

**Decision: not ready to merge/deploy/activate.** Resolve the confirmed rendering and transport-contract gaps and commit hygiene/dependency work before presenting a clean release candidate. A reviewed feature-branch push is distinct from merging to main; main pushes trigger deployment in cms and admin-portal. No commit, push, deployment, live migration, grant, resource or flag change was made during this review. No application source was changed; convergence appended tasks only, followed by this review record. Reviewer checklist markers remain unchanged.

## Convergence

The installed Spec Kit prerequisites, converge and analyze workflows were used against existing owning packages. Parent002 was selected through a process-local feature-directory override without changing feature.json. No extensions.yml/hooks are registered in cms.

Inventory: 29 functional requirements, 13 success criteria, 23 story acceptance scenarios, 12 grouped technical/delivery decisions and six constitution principles. All 42 FR/SC identifiers have existing task coverage across the original 50 tasks; this is coverage, not completion or acceptance. Source/contract review and tests show 11 actionable gaps: two contradictions and nine partial implementations/evidence gaps; one critical, six high, three medium and one low under Spec Kit grading. No additional wholly missing requirement or unrequested behavior was classified; the absent receiver belongs to the partially built provisioning/publication work.

| ID | Severity/type | Requirement/owner | Evidence and next action |
|---|---|---|---|
| C1 | CRITICAL / contradicts | Constitution IV; parent FR-008/010/014 | Legacy state body passes unchanged through cms/scripts/resolve-state-inputs.mjs:91-108. cms/hugo.toml:104 permits unsafe Goldmark HTML; layouts/partials/head.html:6 permits scripts from cdn.jsdelivr.net. Synthetic legacy content containing a script tag survives a real resolver/Hugo build, with that host allowed by the output CSP. Reject/safely render untrusted executable markup and test legacy compatibility. Parent T029. |
| C2 | HIGH / contradicts | Parent contract authorization; FR-002/008 | Editorial index.js:29/57/78/91 and authorization.js:38 check Origin only when present. Synthetic GET /v1/session without Origin returns200 with valid mocked bearer/grant rights. Access-management routes already require Origin. Enforce the declared policy across editorial routes and test missing/null/wrong/exact/preflight cases. Parent T030. |
| C3 | HIGH / partial | Parent FR-001-004/010; US4 | Existing state workflows both reference MAIN_REPO_PAT at .github/workflows/notify-main.yml:14. No secret values/scopes or real editor permissions were inspected. The new OIDC client is inactive and there is no /v1/notifications/state-content receiver in cms-backend. Provisioner currently supports local plan/stage only. Verify actual isolation, safe fallback and reviewed provisioning/dispatch before activation. Parent T031/T023-025. |
| C4 | HIGH / partial | Parent FR-012/014; SC-005/007 | Synthetic recovery works, but provider/D1/R2 restoration and an approved rollback artifact remain unverified. The Pages upload has retention-days:1; the separate30-day input lock cannot restore rendered content/media. Historical metadata explicitly says the available prior public build lacked national filtering and no artifact was retained. Preserve a verified approved artifact and rehearse provider/static recovery. Parent T032/T020/T022. |
| C5 | HIGH / partial | Parent FR-003/013/014; SC-001-007 | State/review component and Git/Hugo fixtures pass; real authenticated editing, permissions, successful publication and manual visual/keyboard/assistive checks are not recorded. Parent T033/T012/T026. |
| C6 | HIGH / partial | Access FR-001-009/012-014; delivery plan | Contract landing, independent reviewer decisions, exact private target/initial owner, provider prerequisites and reviewed release refs are still open. The local executor's test success does not authorize application. Access T023/T001/T002/T020/T021. |
| C7 | HIGH / partial | Access FR-010/013; SC-003/004 | Fourteen component scenarios and route/client tests do not establish timed workflows, 320/768/1280 visual/focus or assistive acceptance. There is no isolated browser-clickable fixture login/demo yet. Access T024/T017. |
| C8 | MEDIUM / partial | Access FR-009/011/014; SC-006 | No named operator or actual Worker/D1 query/storage/latency/quota baseline has been recorded; estimates and thresholds alone are insufficient. Access T025/T019. |
| C9 | MEDIUM / partial | Constitution IV-V; access FR-013 | Current registry audit flags GHSA-g3hv-75wg-m249 through shadcn -> ts-morph -> @ts-morph/common -> minimatch. Four affected package entries, one underlying advisory; production-only audit reports zero. Resolve with a compatible upstream update/removal and regressions. Access T026. |
| C10 | MEDIUM / partial | Constitution IV; access FR-009/013; release hygiene | cms-backend/.tmp/state-content-worker-bundle/access-api/index.js and index.js.map are nonignored untracked commit candidates. No secret was found there, but generated bundles/maps must be excluded before broad staging. Access T027. |
| C11 | LOW / partial | Access FR-013; delivery evidence | Parent spec still says planning next/branch not created; access-v1 header says implementation pending; quickstart local sequence still mentions only001+002. Later dated evidence describes the executor/003 correctly. Reconcile current status while keeping history labelled. Access T028. |

Tasks appended without rewriting existing entries: parent002 Phase8 T029-T033 and access003 Phase7 T023-T028. Follow-ups referring to open release tasks consolidate evidence; they do not approve or replace those tasks. Convergence outcome: tasks_appended, not converged. Implement the corrections through Spec Kit, then rerun convergence.

## Security review

C1 is an inherited public-rendering weakness that the candidate's legacy importer continues to expose; it is not a claim that West Bengal's strict canonical renderer accepts raw HTML. A state repository author or compromised state account could publish executable public-origin markup. The local reproduction used a nonexistent placeholder CDN package path and inspected generated HTML only; no external script was fetched/executed and no deployed malicious content was observed. Spec Kit grades this critical because it contradicts the constitution's untrusted-content security requirement.

C2 is a policy/contract mismatch, not a demonstrated unauthenticated or cross-state privilege escalation. Bearer identity, current grants and repository rights were still required. Mandatory Origin is defense in depth; it never replaces authentication because nonbrowser clients can forge headers. Access routes have the stronger mandatory-origin check already.

The local review/test matrix found no demonstrated bypass of explicit access ownership, state grants or national approval in the new strict APIs. Positive evidence includes fresh owner/main-admin checks, immutable human IDs and recipient permission revalidation, purpose-bound proofs/cursors, no automatic uncertain-write retries, current-grant rechecks, last-owner protection, atomic revision/audit transitions and one-statement guarded bootstrap. Tests cover stale actor/revision, both cross-owner race orderings, ignored/zero-row writes, audit failures, reused usernames, expired proofs, lost responses, server-clock expiry and status after revocation. National A remains unchanged when state B is published; withdrawal does not delete source/snapshot history.

Important boundary: a state user holding a sufficiently broad GitHub credential can bypass portal controls. Worker isolation cannot prove the scope of MAIN_REPO_PAT, external collaborators, branch protections, OAuth grants or repository-admin rights. Do not claim full isolation until those independent provider checks pass. Rollback must never restore state-selected national content.

Additional deployment hardening recommendation: admin-portal/.github/workflows/deploy.yml invokes unpinned npx wrangler in the credential-bearing deploy step and runs build without test/lint steps. Pin a reviewed deploy tool version and introduce a validation-only branch/PR path before main merges. This is a release-hardening recommendation, not a newly inferred product requirement or a claim that deployment credentials leaked.

The registry's100-entry validation and session's20 same-origin discovery bound are deliberately documented in editorial-v1; they were not misclassified as an authorization bug. Scaling beyond that session budget needs a separate design decision.

## Secrets and sensitive information

A read-only known-pattern scanner checked tracked and nonignored untracked working candidates, the staged index and all blobs reachable from locally available refs in cms, cms-backend, admin-portal, cms-karnataka, cms-kerala and cms-automation. Initial working inventory:783 files; reachable historical blobs:1,073. There were zero staged files. No remote refs were fetched, and this does not include unreachable/deleted Git objects or secrets stored in provider accounts.

Patterns covered GitHub/provider-style API keys, AWS keys, private-key headers, JWTs, credential-bearing URLs and literal secret/password assignments. Eleven matches across working/history were inspected: obvious synthetic fixture signing strings and the alphabetic dummy GitHub token in the publications log-redaction test. **No apparent live credential was identified.** This is not a guarantee that arbitrary-format/high-entropy secrets cannot exist; the scanner is a focused local check, not a provider credential validator or dedicated entropy-scanner certification.

No real grant lists, database dumps, private bootstrap target/plan/result files or local Wrangler/.dev.vars configs were among the commit candidates. Example environment/secret files contained placeholders. Existing public contact/content data and configured public service endpoints are not themselves authentication secrets. cms-automation's stricter sanitization/policy checker also passed working files, staged index and committed history:251 working files, two commits/121 unique blobs. It checks provider identifiers, personal paths/contact information, forbidden archives/configs and graph provenance as well as secret patterns.

Keep ignored local runtime/recovery files excluded. The generated backend .tmp bundles are a hygiene finding even though their current contents showed no credential match. Repeat the scan on the exact staged patch before commit; there is no staged patch to approve yet. Scan reports never printed candidate credential values. Temporary reproducer/scanner files remain outside the six source repositories under workspace .tmp and are not release artifacts.

## Dependency audit

npm audit queried the current registry after sandbox DNS restrictions were explicitly lifted. Full portal audit: four moderate affected-package entries, zero high/critical; all in development tooling. npm audit --omit=dev: zero findings. Installed affected transitive minimatch is10.2.5 under @ts-morph/common0.27.0, through ts-morph26.0.0 and shadcn4.23.0. Do not use an untested major override just to clear the report.

Primary advisory: [minimatch GHSA-g3hv-75wg-m249](https://github.com/isaacs/minimatch/security/advisories/GHSA-g3hv-75wg-m249). It describes pattern-amplification denial of service and a11.0.1 patch. The registry reports a broader affected range than the maintainer page's single-version entry; this review reports the actual npm result and does not assert the deployed browser bundle is vulnerable. Backend and automation package manifests introduce no npm runtime dependency tree to audit; the globally installed Wrangler/Miniflare environment was used for local tests, not certified by this portal audit.

## Validation

| Check | Outcome |
|---|---|
| cms-backend npm test |151 passed,0 failed,0 skipped |
| Actual disposable local D1: access repository/routes plus bootstrap planner/executor tests |47 passed,0 failed,0 skipped; all external provider calls simulated |
| admin-portal npm test |80 passed across19 files |
| admin-portal npm run lint / npm run build |Both passed; PilotAccessPage lazy chunk24.13KiB,7.31KiB gzip |
| cms node --test tests/*.test.mjs |21 passed,0 failed,0 skipped; includes real Git/Hugo state/snapshot cases |
| cms hugo --gc --minify with isolated workspace destination |Passed,81 pages |
| cms node scripts/validate-publications.mjs |Passed, seven records |
| cms-automation npm test with application workspace and Python configured |20 passed,0 failed,0 skipped; initial default run skipped two optional integration tests, then both were explicitly enabled |
| cms-automation check-repository.mjs --history |Passed; working/index/history and graph-provenance policy checks |
| git diff --check across all six source repositories |Passed; line-ending notices only |
| Targeted boundary reproductions |Confirmed C1 generated script retention/CSP and C2 no-Origin authenticated session; these demonstrate gaps rather than passing security acceptance |

Manual browser/assistive review, real OAuth, external GitHub scope/permissions, remote schema/bindings/flags, provider recovery, static-artifact restoration and end-to-end deployed publication were not performed. Passing automated suites do not close these gates. No new paid service/dependency was introduced by this review.

## Specification consistency analysis

Requirement/task coverage is complete at the planning level: parent002 FR-001-015 and SC-001-007 map to T001-T028; access003 FR-001-014 and SC-001-006 map to T001-T022. Follow-up tasks above refine known incomplete gates and newly demonstrated defects. No unmapped original task or duplicated normative requirement was identified in the reviewed scope. Coverage100% does not mean delivery100%.

Two cross-artifact discrepancies require correction: declared exact-Origin enforcement versus optional implementation (C2), and current status/quickstart text versus implemented executor/migration003 (C11). Local-only sequencing exceptions are recorded and do not authorize contract consumers to merge before the authoritative owner or convert reviewer checkboxes into approvals. The strongest constitution conflict is C1. Performance/cost figures remain assumptions until C8 acceptance. No spec/plan/checklist or application code was rewritten as a side effect of analysis/convergence.

## Commit and push review

| Repository | Local branch | HEAD reviewed | Candidate |
|---|---|---|---|
| cms |pilot/west-bengal-editor |04ef7c0df64024c50fcb04899c5ef547a879ea8b |Build/rendering/contracts/spec work; security fixes required |
| cms-backend |pilot/west-bengal-editor |f5603a17ea6b777a0de71c1cd9fb2149939b8850 |API/migrations/bootstrap/contracts; Origin/hygiene review required |
| admin-portal |pilot/west-bengal-editor |0ef84eeac81165e444b7a5e7558e7e0f5a5b846a |National/access UI and clients; development dependency review required |
| cms-karnataka |main |c1c2daa8fd3d77fbcbf45f072d3e951c205f5588 |Clean; no feature change to push |
| cms-kerala |main |836d609372575c25d600e43b7ce0b0dce0728c5b |Clean; no feature change to push |
| cms-automation |main |0ef01bda2dd4e82437856d84384bc2d3a7331890 |Tooling/context changes; create a review branch before publishing candidate work |

These HEADs are source baselines, not snapshots of uncommitted candidate work or newly verified remote heads. The workspace root is not a usable Git repository; its AGENTS.md/graph/temp tools will not be published by pushing the six repositories. Root Graphify was queried and critical findings verified against source. No application source changed during the review, so no AST rebuild was required. Existing graph snapshots are navigation evidence; they do not incorporate these new semantic review findings until a subsequent documented refresh/export.

Recommended sequence:

1. Implement C1/C2 with requirements/design clarification first; resolve C9/C10 and rerun affected checks. Reconcile C11. Re-run convergence on the resulting candidate.
2. Assemble explicit file-scoped commits, inspect staged diffs/secret checks, and capture candidate source refs. Do not broadly stage the workspace or generated bundles. Backend-owned contracts land before consumers.
3. Push review branches/PRs in backend -> CMS/portal -> sanitized automation-context order, with features disabled. Verify any branch-triggered workflows before publishing. A review-branch push is not authorization to deploy or enable the pilot.
4. Complete independent review/manual/provider recovery/isolation/notification/cost gates and review exact targets before deployment/bootstrap. Keep staged clients/flags disabled until their receiver/schema/permissions are verified.
5. Deploy the reviewed disabled candidate, bootstrap only under exact-target authorization, then perform controlled West Bengal end-to-end acceptance. Preserve the approved frozen-public-build rollback policy throughout.

No commit/push approval is implied by this report. There is no need to collect all editors' names before implementation: the portal handles subsequent grants once the initial verified owner and external repository permissions exist.
