# Implementation Handoff

Write this artifact to a canonical file path in the assigned task workspace before any handoff message.

## Upstream Artifact Package

- Upstream review applicability and handoff-rule result:
- Requirements doc:
- Investigation notes:
- Solution revision record:
- Design spec (required on every route):
- Supplemental task artifacts:
- Design review report: `N/A — not applicable` when independent architecture review was not selected
- Architecture review revision record: `N/A — not applicable` when independent architecture review was not selected
- Triggering rework report, revision record, or evidence, when applicable:

## Current Implementation Summary

Summarize the complete current implementation. For a post-initial delta, reference the applicable `IR-*` entry instead of turning this section into a revision log.

- Implementation cycle: `Initial` / `Rework`
- Implementation revision record:
- Current implementation revision ID: `IR-*`
- Related solution revision IDs: `SR-*` / `N/A`
- Related architecture-review revision IDs: `ARCH-REV-*` / `N/A`
- Related code-review revision IDs: `CRR-*` / `N/A`
- Related API/E2E revision IDs: `API-REV-*` / `N/A`
- Related delivery revision IDs: `DR-*` / `N/A`
- Triggering finding IDs: `N/A` / list

## Routing Classification (Mandatory)

Carry these values from the completed `design-spec.md` on every route. Confirm
them against the completed implementation before handoff.

- Task size (`Small`/`Medium`/`Large`):
- Architecture risk (`Low`/`High`):
- Design classification section / evidence reference:
- Classification confirmed or changed: `Confirmed` / `Changed`
- Evidence and rationale for confirmation or change:
- Selected route (`Direct API/E2E`/`Code Review`/`Solution Designer`):
- Lightweight implementation self-review completed for the direct route: `Yes` / `No` / `Not Applicable`
- New design impact or escalation trigger: `None` / describe

## Reviewed Behavior Implementation Trace

Reuse the use-case IDs from the design spec and approved requirements.
Record the actual implementation path and outcome without copying the full
upstream behavior narrative.

| UC ID | Approved Change / Preserved Outcome | Implemented Production Path / Key Files | Result / Notes |
| --- | --- | --- | --- |
|  |  |  |  |

- Changes stayed within the requirements doc's Scope Guardrail: `Yes` / `No (routed as Requirement Gap)`

## Key Files Or Areas

## Important Assumptions

## Known Risks

## Task Design Health Assessment Implementation Check

- Reviewed change posture:
- Reviewed root-cause classification:
- Reviewed refactor decision (`Refactor Needed Now`/`No Refactor Needed`/`Deferred`):
- Implementation matched the reviewed assessment (`Yes`/`No`):
- If challenged, routed as `Design Impact` (`Yes`/`No`/`N/A`):
- Evidence / notes:

## Legacy / Compatibility Removal Check

- Backward-compatibility mechanisms introduced: `None` / `List + redesign required`
- Legacy old-behavior retained in scope: `No` / `Yes (blocked)`
- Dead code in the touched files and modules removed (Core Principle 17): `Yes` / `No (blocked)`
- Dead code found elsewhere, added to `follow-ups.md`: <FU IDs, or None>
- Shared structures remain tight (no one-for-all base or overlapping parallel shapes introduced): `Yes` / `No (blocked)`
- Canonical shared design guidance was reapplied during implementation, and file-level design weaknesses were routed upstream when needed: `Yes` / `No (blocked)`
- Deviations from a design principle decided during implementation, each with the principle and why the reason holds for this case: `None` / list
- Changed source implementation files stayed within proactive size-pressure guardrails (no file taken over `>500` or grown while already over it by this change; files already over it and not grown added to `follow-ups.md`; `>220` assessed/acted on): `Yes` / `No (blocked)`
- Notes:

## Persisted Data Transition Check (When Applicable)

- Approved decision (`Not Affected`/`Directly Usable — No Migration`/`Discard or Rebuild`/`Migration Required`):
- Design-spec decision reference:
- Implementation follows the approved decision without an unapproved migration or version-specific runtime fallback: `Yes` / `No (blocked)`
- Direct-use evidence or discard/rebuild result, when applicable:
- Migration implementation and focused checks, only when `Migration Required`:
- Deviation from the reviewed transition decision: `None` / explain and reroute:

## Environment Or Dependency Notes

## Test Impact Plan

Write this before changing code, from the project's test catalog when its testing guideline has one, and update it when the change grows. API/E2E reads it only after recording its own Independent Group Pick; the code reviewer compares it with the diff. Without a test catalog, write `N/A — no test catalog` and keep the plan where the testing guideline says.

Picked groups: every group whose feature the change touches, and every group the catalog names for this kind of change.

| Group | Reason | Cross-cutting kind (or `—`) |
| --- | --- | --- |
|  |  |  |

Unaffected areas: the groups not picked, gathered under one reason each.

- <reason>: <group>, <group>

Search: every name the change removes or renames, and every owner it changes. A test found is a candidate whatever its group.

| Name Or Owner | Command | Tests Found |
| --- | --- | --- |
|  |  |  |

Coverage decisions: the picked groups' tests and the search's hits. A new test goes into its group's folder.

| Test Path Or Case | Group | Decision (`Still Valid`/`Needs Update`/`Replace`/`Stale / Remove`/`Add`) | Behavior / AC IDs | Reason |
| --- | --- | --- | --- | --- |
|  |  |  |  |  |

- Selected to run: <Check IDs in Checks Run>

### Group Evaluation

One row for every group where this change adds, changes or moves tests, groups that received files included; `None` when there is no such group. Fill it when the tests are in place.

| Group | Test Files Before → After | Answer (`Still one feature`, or what you changed: split, merged, renamed, files moved, new group) | Reason |
| --- | --- | --- | --- |
|  |  |  |  |

## Checks Run

The implementation-scoped checks you ran, such as build, typecheck, unit tests, narrow integration checks around the changed code, and the preview setup for frontend self-validation. Code review and API/E2E read this first and reuse a result instead of repeating it when the code it exercises has not changed, so record what lets them judge that. Evidence files follow [evidence-files.md](../references/evidence-files.md). These are not API/E2E sign-off: do not stand up broader downstream environments here or report API, E2E, or broader checks as passed.

| Check ID | Command Or Steps | Commit Tested | Environment | Code It Exercises | Behavior / Criteria IDs | Result (`Pass`/`Fail`) | Evidence Files | Look For |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| IMP-01 | <exact command> |  | <OS, runtime> | <paths or modules> |  |  |  | <the key line quoted exactly, or the count> |

- Base merged this round: `No` / the rerun plan ([reusing-test-results.md](../references/reusing-test-results.md#after-a-merge-or-rebase-of-the-base)): merged commit, commit validated before it, what each group reran (check IDs above), what stands

- Not run, and why (left to API/E2E, gated, needs a live system): `None` / list

## Frontend Rendered-Result Check (When Applicable)

For frontend-affecting work, summarize the implementation feedback loop without turning this into an API/E2E report:

- Affected surfaces / journeys:
- Approved UI/UX, interaction, requirement, or design references:
- Existing design system, shared components, and adjacent product surfaces reviewed:
- Testing guideline or development / preview instructions and rendered surface used:
- States, layouts, viewports, and interactions inspected:
- Visual or interaction issues found and corrected:
- Check IDs with the supporting evidence, and remaining unverified states or limitations:

If the change does not affect a rendered frontend, write `Not Applicable` with a short reason. This check records implementation self-validation and polish; it is not downstream API/E2E sign-off.

## Downstream Coverage Hints / Suggested Scenarios

Only scenarios that pass the [reality check](../references/reality-check.md), each with its reason.

## API / E2E / Executable Coverage Investigation And Execution Still Required
