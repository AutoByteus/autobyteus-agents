# API/E2E Coverage Investigation

The plan: what must be proven, how, the decisions about existing tests, and the planned cases. Results, confidence scores and the broader-validation decision go in the execution coverage report.

Write this artifact to a canonical file path in the assigned task workspace before final test execution, durable coverage edits, durable coverage removals, or failure rerouting.

Keep one canonical investigation path across reruns.
Do not create versioned copies by default.
Update this artifact whenever new evidence changes a test-validity or coverage decision.
Omit a section marked `(When Applicable)` when it does not apply. For any other table with nothing to record, write `None`.

## Investigation Meta

- Requirements Doc:
- Investigation Notes:
- Solution Revision Record:
- Design Spec (required on every route):
- Supplemental Task Artifacts:
- Design Review Report: `N/A — not applicable` when architecture review was not selected
- Architecture Review Revision Record: `N/A — not applicable` when architecture review was not selected
- Implementation Handoff:
- Implementation Revision Record:
- Code Review Report:
- Code Review Revision Record:
- Delivery Revision Record (delivery re-entry only):
- Relevant Delivery Revision IDs:
- API/E2E Revision Record (created after the first completed result):
- Current API/E2E Revision ID: `N/A` / `API-REV-*`
- Current Investigation Round:
- Trigger:
- Prior Investigation Reviewed:
- Latest Authoritative Investigation:

## Current Requirement And Design Basis

Summarize the current behavior that must be proven from the approved requirements, acceptance criteria, completed design spec with applicable review evidence, applicable supplemental task artifacts and revision records, implementation handoff, and applicable review artifacts. Record `N/A — not applicable` for independent architecture-review or source-review artifacts omitted by the direct route; the design spec remains required.

## Supported Scenarios And Real Usage

- Designer use cases covered (`UC-*`):
- Real-use scenarios added from investigating the implemented behavior (case IDs in Planned Cases):
- Scenarios that fit no listed use case (recorded under Ambiguities Or Reroute Triggers): `None` / list
- Scenarios the designer rejected as `Technically Possible but Unsupported/Contrived` (not tested):

## Changed Behavior Summary

One row per in-scope use case, with its status from the requirements doc, and a row for a changed boundary no use case covers. Coverage follows the status: `New` and `Changed` need proof of the new behavior; `Refactored` and `Passing through` need proof the behavior is unchanged; `Removed` needs proof it is gone and its tests removed or rewritten.

| UC ID / Boundary | Status (`New`/`Changed`/`Refactored`/`Removed`/`Passing through`/`Unclear`) | Upstream Evidence | Coverage Consequence |
| --- | --- | --- | --- |
|  |  |  |  |

## Changed Surface And Boundary Classification

| Surface / Boundary | Affected? (`Yes`/`No`) | Actual Changed Boundary | Repository Evidence Available | Material Risk Not Exercised By That Evidence | Candidate Broader Validation Mode |
| --- | --- | --- | --- | --- | --- |
| Domain / backend logic |  |  |  |  |  |
| API / transport / contract |  |  |  |  |  |
| Frontend component / state |  |  |  |  |  |
| Browser integration / user journey |  |  |  |  |  |
| Authentication / session / permissions |  |  |  |  |  |
| Desktop renderer / web-equivalent UI |  |  |  |  |  |
| Desktop shell / Electron-specific integration |  |  |  |  |  |
| Process / lifecycle |  |  |  |  |  |
| Persisted-data transition |  |  |  |  |  |
| Worker / queue / distributed coordination |  |  |  |  |  |
| External integration |  |  |  |  |  |

## Project Execution Discovery

- Assigned task worktree / workspace:
- Project type and runtime stack:
- Project testing guideline path(s), or `None found` and the `TESTING.md` you create (`Created: <path>`):
- Conflicting, missing, or unclear project instructions:
- Changed build-input paths (the guideline's list compared with `git diff --name-only <base>...HEAD`): `None` / list, and the fresh-start build case
- Required environment variables or secrets available: `Yes` / `No` / `N/A` (do not record secret values)

| Instruction / Configuration Path | Authority / Purpose | Commands, Setup, Or Constraints Learned |
| --- | --- | --- |
|  |  |  |

| Component / Dependency | Working Directory | Start / Setup Command | Runtime / Resource Notes | Readiness Check | Stop / Cleanup Method |
| --- | --- | --- | --- | --- | --- |
|  |  |  |  |  |  |

| Data / Fixture / Identity Need | Existing Project Mechanism Or Creation Method | Environment / Data-Safety Notes | Cleanup / Retention |
| --- | --- | --- | --- |
|  |  |  |  |

## Persisted Data Transition Coverage Basis (When Applicable)

- Approved decision (`Not Affected`/`Directly Usable — No Migration`/`Discard or Rebuild`/`Migration Required`/`Undetermined`):
- Design-spec and implementation-handoff references:
- Representative existing-data setup and required behavior:
- Evidence planned for the approved direct-use, discard/rebuild, or migration outcome:
- Migration-specific completion/recovery scenarios, only when `Migration Required`:
- Upstream ambiguity or reroute required:

## Independent Group Pick

Write this from the project's test catalog when its testing guideline has one, before you read the implementation handoff's Test Impact Plan. Then read that plan and work from the union of both picks: the inventory and planned cases below cover every group in it. Without a test catalog, write `N/A — no test catalog`.

Picked groups: every group whose feature the change touches, and every group the catalog names for this kind of change.

| Group | Reason | Cross-cutting kind (or `—`) |
| --- | --- | --- |
|  |  |  |

Union, after reading the Test Impact Plan:

| Group | In Which Pick (`Both`/`API/E2E only`/`Implementation only`) | What API/E2E Does With It |
| --- | --- | --- |
|  |  |  |

### Group Evaluation

One row for every group where the ticket adds, changes or moves tests, by you or by the implementation engineer; `None` when there is no such group. Fill it after your cases have run, before a `Pass`.

| Group | Test Files Now | Your Answer (`Still one feature`, or what needs to change) | Reason | The Plan's Answer | Where They Differ: What Decided, And What You Reorganized |
| --- | --- | --- | --- | --- | --- |
|  |  |  |  |  |  |

## Existing Durable Coverage Inventory

List relevant repository-resident API, E2E, integration, lifecycle, CLI, or executable coverage artifacts for the changed scope.

| Path / Test | Current Assertion Or Intent | Related Requirement / Acceptance Criteria / Design | Validity Decision (`Still Valid`/`Needs Update`/`Stale / Remove`/`Replace`/`Out Of Scope`/`Unclear`) | Evidence | Action |
| --- | --- | --- | --- | --- | --- |
|  |  |  |  |  |  |

Decision rules:
- `Still Valid`: the assertion still represents approved current behavior.
- `Needs Update`: the scenario remains useful, but setup, assertions, fixtures, or expected output must change.
- `Stale / Remove`: the scenario asserts obsolete behavior that is intentionally removed or no longer meaningful.
- `Replace`: the old scenario should be removed or retired because a different scenario now proves the current boundary better.
- `Out Of Scope`: the artifact is not relevant to this task's changed behavior.
- `Unclear`: upstream requirements or design do not decide the test's validity.

## Planned Cases

Every case you plan to run, repository checks and broader journeys alike, narrowest first. Write a case's row the moment you think of it, also during the run, with the reality check `Open`. Build and run it only when the check has passed; remove the row when it has not. The execution report's Cases table records each one under the same ID.

| Case ID | Use Case And Criteria (UC / AC / Requirement IDs) | Reality Check (`Open`/`Passed`/`UC-*, as written`/`No user sequence`) | Boundary / Surface | Kind (`Durable`/`Existing Test`/`Temporary Probe`/`Journey`/`Reused`) | Planned Command Or Steps (for `Reused`: the implementation check ID) | Why (Temporary Probe: why not durable; `Reused`: why it still holds) |
| --- | --- | --- | --- | --- | --- | --- |
|  |  |  |  |  |  |  |

- Test progress log needed (more than one case, or a long case): `Yes` / `No`

### Reality Checks

The [reality check](../references/reality-check.md) of every case that Planned Cases marks `Open` or `Passed`. Dropped cases stay here, so that nobody plans them again.

| Case ID | The Whole Sequence | Who Does It, And Why | Coincidences It Needs (each named, then the count) | What The Test Holds, Delays Or Scripts, And How Long That Takes In Real Use | Result (`Passed`/`Drop`) | For `Drop`: The True Observation Behind It |
| --- | --- | --- | --- | --- | --- | --- |
|  |  |  |  |  |  |  |

## Durable Coverage To Add

The case's criteria and boundary are in Planned Cases above.

| Case ID | Planned Test Path | Why Durable Coverage Is Needed |
| --- | --- | --- |
|  |  |  |

## Durable Coverage To Update

| Case ID | Existing Path / Test | Required Update | Notes |
| --- | --- | --- | --- |
|  |  |  |  |

## Durable Coverage To Remove

Complete this before deleting or disabling existing durable coverage.

| Existing Path / Test | Obsolete Assertion And Why | Requirement / Acceptance Criteria / Design Evidence | Replacement Coverage Or No-Replacement Rationale |
| --- | --- | --- | --- |
|  |  |  |  |

## Desktop Application Validation Plan (When Applicable)

- Desktop framework / shell:
- Testing guideline, README, or development instructions used:
- Web-equivalent behavior:
- Shell-specific or lifecycle behavior:
- Chosen validation approach and why it fits the project:
- Server/frontend setup when browser validation is used:
- How the run avoids disturbing an already-running desktop application:

## Live Environment And Fixture Plan (When Broader Validation Is Likely)

- Startup order and commands:
- Environment choices that materially affect the run:
- Health / readiness checks:
- Seed data / fixtures:
- Test identities, authentication, permissions, or session state:
- Requirement-linked journeys or scenarios:
- DOM, screenshot, log, API, process, or other evidence to capture:
- Owned processes and temporary state to clean up:

## Not Tested / Infeasible / Deferred

| Behavior / Boundary | Reason | Risk | Only The User Can Check? (`Yes`/`No`) | Required Follow-Up Or Escalation |
| --- | --- | --- | --- | --- |
|  |  |  |  |  |

## Ambiguities Or Reroute Triggers

| Issue | Classification (`Requirement Gap`/`Design Impact`/`Unclear`/`Local Fix`) | Evidence | Recommended Owner |
| --- | --- | --- | --- |
|  |  |  |  |

## Investigation Decision

- Proceed To API/E2E Execution: `Yes` / `No`
- Repository-Resident Durable Coverage Will Be Added / Updated / Moved / Removed: `No` / `Yes`
- Reroute Required Before Validation Execution: `No` / `Yes`
- Recommended Owner If Reroute Required:
- Notes:
