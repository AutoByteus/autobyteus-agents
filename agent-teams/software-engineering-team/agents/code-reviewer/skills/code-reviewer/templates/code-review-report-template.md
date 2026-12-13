# Code Review Report

Write this artifact to `code-review-report.md` in the assigned task workspace before any handoff message.

Use the approved requirements as the intended-behavior authority and the canonical shared design guidance plus this report's criteria as the technical-review authority. Earlier technical design artifacts are context, not immunity from independent implementation review.
If the review shows that an earlier design artifact was weak, incomplete, or wrong, classify that as `Design Impact`.
Keep one canonical code review report path across reruns.
Do not create versioned copies by default.
For every completed review round, first confirm the affected behavior and production-path basis, then recheck applicable prior unresolved findings, complete the current review, update this report to the latest complete result, and create or append the corresponding entry in `code-review-revision-record.md`. The initial result receives `CRR-001` with prior result `N/A`.
The latest canonical report is authoritative; the revision record is the concise chronological history for all completed review results.

Use the full report for `Implementation Review`. For `API/E2E Failure-Origin Review`, record the failure context in the review meta and scope, update only affected findings or score rationale when needed, classify the cause, and route it without repeating the full source audit or scorecard.

Do not record successful API/E2E test-code review here. Use the separate `api-e2e-test-review-report.md` template for that result.

## Review Round Meta

- Review Entry Point: `Implementation Review` / `API/E2E Failure-Origin Review`
- Requirements Doc Reviewed As Context:
- Investigation Notes Reviewed As Context:
- Solution Revision Record Reviewed As Context:
- Design Spec Reviewed As Context: `N/A — not applicable` when no design was produced for the package
- Supplemental Task Artifacts Reviewed As Context:
- Relevant Solution Revision IDs:
- Design Review Report Reviewed As Context:
- Architecture Review Revision Record Reviewed As Context:
- Relevant Architecture Review Revision IDs:
- Implementation Handoff Reviewed As Context:
- Implementation Revision Record Reviewed As Context:
- Relevant Implementation Revision IDs:
- Code Review Revision Record:
- Current Code Review Revision ID: `N/A` / `CRR-*`
- Current Review Round:
- Review Scope: `Full Review` / `Targeted Delta Review` / `Full Re-Audit` / `N/A` (failure-origin round)
- Review Scope Evidence (round >1):
- Trigger:
- Prior Review Round Reviewed:
- Latest Authoritative Round:
- Coverage Investigation Reviewed (failure-origin entry point):
- Execution Coverage Report Reviewed (failure-origin entry point):
- API/E2E Revision Record Reviewed (failure-origin entry point):
- Relevant API/E2E Revision IDs:
- Delivery Revision Record Reviewed (delivery re-entry only):
- Relevant Delivery Revision IDs:
- Failing Case IDs (with their acceptance-criteria IDs):
- Exact Failing Commands / Execution Mode:
- Failure Evidence Paths:

## Routing Classification Review

- Task size (`Small`/`Medium`/`Large`):
- Architectural risk (`Low`/`High`):
- Selected route (`Implementation Review`/`API/E2E Failure-Origin Review`):
- Independent source review required by the classification: `Yes` / `No` / `Failure-origin exception`
- Classification evidence or correction required:

Round rules:
- Reuse the same finding IDs across reruns for the same unresolved issues.
- Create new finding IDs only for newly discovered review findings.
- Keep the full scorecard current on every implementation-review round, within the `Review Scope` recorded above. Do not repeat the scorecard for a failure-origin-only round.
- Set `Current Review Round` to `1` when no prior canonical result exists. If a prior report exists without a revision record, record that result as an unrecorded baseline and create `CRR-001`; never infer a prior `Pass` from missing history.

## Review Scope

- Changed implementation and behavior reviewed:
- Files / areas reviewed:
- Explicit exclusions:

## Use Cases And Behavior Basis

Complete this understanding and alignment foundation before the implementation structural checks. For normal implementation review, understand the approved business intent and relevant existing behavior, then start from the design spec's use cases and production paths and the architecture review's confirmation, verify them against the implementation, and record status plus implementation evidence instead of restating unchanged content. For a failure-origin-only round, use the approved requirements, implementation handoff, coverage reports, and observed failure evidence; do not reconstruct a missing design spec. This is not a review or reapproval of the business decision. Update only the affected behavior and material premise.

- Approved requirements basis understood:
- Design spec's use cases and production paths verified against the implementation:
- Design review report and round confirmed:
- Behavior-basis status: `Confirmed` / `Contradicted` / `Unclear`
- Changed or newly discovered behavior, if any:
- Remaining material ambiguity, if any:

| UC ID | Current Status (`Confirmed`/`Contradicted`/`Unclear`/`Newly Discovered`) | Current Implementation Path And Lifecycle Evidence | Contradicting Or Newly Discovered Supported Behavior Evidence (Only When Applicable) |
| --- | --- | --- | --- |
|  |  |  |  |

Reuse the use-case IDs from the design spec for normal implementation review or
from the requirements document for failure-origin review on a direct route.
Assign a provisional ID only when concrete evidence reveals a
supported use case missing upstream; route it through the handoff rules and do
not pass until the owning upstream artifact is corrected. Do not create a
behavior from technical possibility alone. `Contradicted`, `Unclear`, or
`Newly Discovered` behavior prevents an implementation-review pass.

After the initial review result, complete the applicable prior-finding resolution table in `code-review-revision-record.md` after confirming this behavior basis and before finalizing prospective new findings.

## Supported Product Scenario And Reachability Gate (Mandatory)

Complete this gate after the upstream behavior basis and before structural
checks, score deductions, findings, classifications, or prescribed machinery.
Technical observations may be collected provisionally, but they cannot affect
the review result until the candidate gate below promotes them. Do not search
for hypothetical edge cases as a separate completeness exercise.

Record the supported scenarios or contracts that the review actually relies
on. `Product reachability` is only one part of this basis: a callable product
surface does not prove that every combination of its actions is a coherent or
supported workflow.

| Scenario ID | Related Use-Case / Contract IDs | Kind (`User`/`System`/`Operational`/`Contract`) | Actor / Initiator | Coherent Goal Or Governing Event | Supported Entry Surface / Event | Scenario Shape (`Normal`/`Explicit Edge`) | Forward Production Path / Lifecycle | Expected Outcome / Consequence | Independent Evidence | Scenario Validity (`Supported Normal Scenario`/`Supported Explicit Edge Scenario`/`Technically Possible but Unsupported/Contrived`/`Unclear`) | Review Use (`Use`/`Investigate`/`Reject`) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
|  |  |  |  |  |  |  |  |  |  |  |  |

Use `Supported Normal Scenario` or `Supported Explicit Edge Scenario` only
when the scenario has a coherent product goal or governing event and an
evidence-backed supported path. Use
`Technically Possible but Unsupported/Contrived` when it is merely callable or
constructible, requires contradictory intent or artificial timing, or lacks an
independent product, security, operational, or contractual basis. Use `Unclear`
when material evidence is missing. A scenario that is unsupported or unclear
cannot support a finding, score deduction, or required mechanism.

### Candidate Finding And Mechanism Gate

Every observation that could become a finding, score rationale,
classification, defect attribution, or required implementation/recovery
mechanism must be recorded here or linked to a stable record with the same
fields. Pure structural, ownership, naming, or maintainability observations
may link to an approved design or engineering contract instead of a user
scenario; do not invent a user journey for them.

| Candidate ID | Observation Or Mechanism | Scenario / Contract ID | Independent Trigger | Forward Path / Lifecycle / Consequence | Evidence | Disposition (`Promote`/`Hold for Evidence`/`Reject`) | Scope, if promoted (`This ticket`/`Follow-up`/`Requirement Gap`) | Reason / Proportionate Response |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
|  |  |  |  |  |  |  |  |  |

- `Promote`: the scenario or contract is supported and the technical
  consequence is evidenced and proportionate; the candidate may become a
  finding or required mechanism.
- `Hold for Evidence`: material scenario or consequence evidence is missing;
  do not score, route, or prescribe machinery.
- `Reject`: the premise is technically possible but unsupported/contrived or
  not reachable; remove it from findings and do not deduct from the score.
- Two individually supported actions do not establish a supported concurrent
  workflow. Multi-tab, cross-session, race, or contradictory-action findings
  require an independent product goal or explicit contract.
- Tests, diffs, endpoints, callbacks, internal methods, and proposed
  mechanisms can confirm an already established path but cannot establish the
  product scenario by themselves.
- Apply the same gate to existing as well as newly introduced fallback,
  recovery, defensive, concurrency, lifecycle, and compatibility machinery.

## Structural / Design Checks

Required for implementation review only.
Use the mandatory structural checks below on every implementation review. Do not replace them with a smaller ad hoc checklist.
Apply these checks only after establishing the behavior basis and Supported Product Scenario Gate above; use only promoted candidates in findings or score rationale.
The rows follow the design path, from behavior through structure to detail and tests. The `Category` column names the scorecard category whose score a failing row's finding lowers.

**Where the weight is.** Categories 1 to 5 carry the review, as the skill's [Where The Weight Goes](../SKILL.md#where-the-weight-goes) says. Treat the `Authoritative Boundary Rule` as one of the highest-signal checks.

Review test structure proportionately when test files are relevant. Do not apply implementation-source size thresholds to tests, and do not fail a coherent test suite merely because its files are large.
Judge each check by its purpose ([The Approach](../references/design-principles.md#the-approach-data-and-spine-first-practices-in-context)). Where the design or the implementation handoff records a deviation from a principle, judge the reason: when it holds for this case, write `Pass — deviation recorded, reason holds` and where the reason is recorded. `Fail` needs a concrete problem the code causes, named in Evidence; a structure you would prefer is a suggestion, not a failure.

| Check | Category | Result (`Pass`/`Pass — deviation recorded, reason holds`/`Fail`/`N/A`) | Evidence | Required Action |
| --- | --- | --- | --- | --- |
| Runtime correctness: each confirmed use case's changed path, traced in the code, produces the approved outcome, its errors and refusals included; a passing test confirms the trace but does not replace it | 1 |  |  |  |
| Implementation matches approved behavior-defining supplemental artifacts | 1 |  |  |  |
| Data contract followed (Core Principle 3): each field is written and read as the design's contract says, with no mapping layer, recomputed fact, or second copy; `N/A` when no stored or exchanged shape changes | 2 |  |  |  |
| Approved persisted-data transition decision followed (Core Principle 4): no unnecessary migration work; no version-specific dual reads/writes or request-time old-shape fallback; migration mechanics match the reviewed design, checked only when the decision is `Migration Required` | 2 |  |  |  |
| Reusable owned structures check (repeated structures extracted into the right owned file instead of copied across files) | 2 |  |  |  |
| Shared-structure/data-model tightness check (no kitchen-sink base, no overlapping parallel shapes, specialization/composition used meaningfully) | 2 |  |  |  |
| Data-flow spine preserved: each use case's spine runs through the owners the design chose, in its order, and each secondary spine is reached where the design attaches it (a call, a publication or a registration at that node) | 3 |  |  |  |
| Off-spine concern clarity (off-spine concerns serve clear owners and stay off the main line) | 3 |  |  |  |
| Task design health assessment is present, evidence-backed, and preserved by the implementation | 4 |  |  |  |
| Ownership boundary preservation and clarity: each decision, fact, identity, timer and publication stays in the owner the design chose; the change adds no second owner for one that already has an owner (Core Principle 10) | 4 |  |  |  |
| Existing capability/subsystem reuse check (no fresh helper where an existing subsystem should own it) | 4 |  |  |  |
| Repeated coordination ownership check (shared policy has a clear owner instead of being repeated across callers) | 4 |  |  |  |
| No unjustified duplication of code or repeated structures in changed scope; logic that repeats an owner's logic is a second owner | 4 |  |  |  |
| Empty indirection check (Core Principle 8): no pass-through-only boundary; no new interface, port, adapter or wrapper with one implementation that only forwards to an owner and solves no problem you can name. It fails even though it works | 4 |  |  |  |
| Authoritative Boundary Rule check (callers do not depend on both an outer owner and that owner's internal manager/repository/helper/lower-level concern) | 4 |  |  |  |
| Dependency graph check (Core Principle 11): the changed area's real imports match the design's planned graph (Dependency Rules); the change adds or extends none of the common dependency breaks (a cycle, an edge pointing back against a spine, a shared or core module importing a feature, an edge no spine uses, a missing edge), found by comparing the module graphs of the base and the branch, built with the project's checker or an import parser, type-only imports included, with its output as evidence; a break the change only keeps is a follow-up | 5 |  |  |  |
| Visible dependencies check (Core Principle 13): each dependency the change adds is passed in, or reached through a lookup or an after-construction connection where nothing uses it before it is set, a missing one fails loudly, and no loop that tangles ownership hides behind it; no new `find…()?.… ?? fallback` lets a missing owner decide behavior; an older lookup the change only uses is a follow-up only when it causes one of those problems | 5 |  |  |  |
| Interface/API/query/command/service-method boundary clarity (one subject, one responsibility, explicit identity shape) | 6 |  |  |  |
| Scope-appropriate separation of concerns and file responsibility clarity (each file belongs to one owner) | 7 |  |  |  |
| File placement check (file/folder path matches owning concern or explicitly justified shared boundary) | 7 |  |  |  |
| Flat-vs-over-split layout judgment (layout is readable for the scope and not artificially fragmented) | 7 |  |  |  |
| Naming quality and naming-to-responsibility alignment check (files, folders, APIs, types, functions, parameters, variables); each domain word keeps one meaning and each concept one name across the system (Core Principle 9) | 8 |  |  |  |
| Patch-on-patch complexity control | 9 |  |  |  |
| Relevant test scenarios and assertions are clear and requirement-aligned | 11 |  |  |  |
| Test fixtures/helpers are reasonably reusable and test structure remains coherent | 11 |  |  |  |
| No stale, duplicated, or compatibility-only tests are retained in changed scope | 11 |  |  |  |
| Test Plan And Placement: tests changed outside the union of the picked groups in the handoff's Test Impact Plan (path, finding, or `None`); `N/A — no test catalog` when the project has none | 11 |  |  |  |
| Test Plan And Placement: each added, moved or renamed test is in its group's folder and its name says what it proves (path, folder right, name right) | 11 |  |  |  |
| Test Plan And Placement: catalog entries the change made or needs (a new group, a new folder line), and the catalog's check result | 11 |  |  |  |
| API/E2E readiness for the next workflow stage | 11 |  |  |  |

The source-file audit below belongs to category 7. In the legacy section, the compatibility and old-behavior rows belong to category 9; its dead-code row and the dead-items table belong to category 10.

## Source File Size And Structure Audit (If Applicable)

Complete this local source audit after the structural review above. It is required for implementation review only.
Use this section for changed source implementation files only.
Do not apply the source-file hard limit to unit, integration, API, or E2E test files.

| Source File | Effective Non-Empty Lines Before Change (base branch) | Effective Non-Empty Lines After | `>500` Hard-Limit Check (`Pass` / `Fail — this change takes it over or grows it` / `Already over, not grown — follow-up`) | `>220` Delta Check | SoC / Ownership Check | Placement Check | Preliminary Classification | Required Action |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
|  |  |  |  |  |  |  |  |  |

## Legacy / Backward-Compatibility Verdict

A general version-agnostic reader is not backward compatibility merely because it safely ignores irrelevant extra fields. Approved historical schema files confined to a required migration subsystem are also not current-runtime legacy behavior.

| Check | Result (`Pass`/`Fail`) | Notes |
| --- | --- | --- |
| No backward-compatibility mechanisms in changed scope |  |  |
| No legacy old-behavior retention in changed scope |  |  |
| Dead code removed in the touched files and modules (Core Principle 17) |  |  |

## Dead / Obsolete / Legacy Items Requiring Removal (Mandatory If Any Exist)

| Item / Path | Type (`DeadCode`/`ObsoleteFile`/`LegacyBranch`/`CompatWrapper`/`UnusedHelper`/`UnusedTest`/`UnusedFlag`/`ObsoleteAdapter`/`DormantPath`) | Evidence | Why It Must Be Removed | Required Action |
| --- | --- | --- | --- | --- |
|  |  |  |  |  |

## Docs-Impact Verdict

- Docs impact: `Yes` / `No`
- Why:
- Files or areas likely affected:

## Additional Material Premise Validation (When Required)

### Upstream Design-Review Material-Premise Decisions

| Premise ID | Current Status (`Confirmed`/`Reclassified`/`No Longer Relevant`) | Changed Evidence / Reason (Required For `Reclassified` Or `No Longer Relevant`) |
| --- | --- | --- |
|  |  |  |

Use this section only for additional or reclassified material premises that are
not already fully captured in the Supported Product Scenario Gate. Preserve
unchanged upstream decisions by ID instead of copying their reasoning. If none
are new or reclassified, write `None`; do not search for edge cases or other
hypothetical scenarios.

Use one record per distinct initiating condition when evidence, path, or consequence differs. Do not combine unrelated causes into one `A or B or C` premise.

For each new or reclassified premise, use this shape:

### `<premise-id>` — `<technical premise>`

- Origin: `New` / `Reclassified from <architecture-premise-id>`
- Related approved requirement or established contract:
- Relevant use case(s):
- Coherent product goal or governing event:
- Scenario validity: `Supported Normal Scenario` / `Supported Explicit Edge Scenario` / `Technically Possible but Unsupported/Contrived` / `Unclear`
- Initiating basis kind: `User` / `System` / `Operational` / `Contract`
- Independent product-supported initiating trigger or applicable governing contract:
- Support evidence: for `User`, name the exposed product surface and supported user action; for `System`, the supported runtime event; for `Operational`, the supported operator action; for `Contract`, why the governing contract applies:
- Forward current or approved target production caller/event path that exercises the initiating basis and reaches the claimed state:
- Lifecycle preconditions and material consequence at the claimed point:
- Reachability: `Reachable` / `Not Reachable` / `Unclear`
- Review consequence / proportionate response:

Reuse the architecture-review premise ID when reclassifying it; assign a new
stable ID only to a new premise. Apply the shared Supported Product Scenario
and Reachability Gate. A record is incomplete when its initiating basis is only
the downstream client, SDK, endpoint, handler, middleware, generic
infrastructure, diff, test, or proposed mechanism whose applicability is being
assessed. A `Reachable` premise must also be a supported normal or explicitly
supported edge scenario; unsupported/contrived or `Not Reachable` premises
cannot drive a finding, score deduction, defect attribution, or machinery;
materially `Unclear` evidence requires investigation or routing.

## Review Scorecard (Mandatory)

Complete this after the structural, local-source, legacy, cleanup, Supported Product Scenario Gate, and additional material-premise checks above, and after the findings. It is mandatory for implementation-review rounds; do not repeat it for a failure-origin-only round. Record the scorecard even when the review fails.

This scorecard is the code review's own: it scores the code in eleven categories, one for each concrete criterion, in the order of the checks above. The architecture review scores the design with different categories and its own bar.

**The score comes from the findings.** Each finding has a severity and lowers one category: the one named in the `Category` column of the check that found it. A category's score follows from its open findings by the score table, so anyone can recompute it, and a score below `10` always names something to fix. Write no score that a finding does not explain.

**Severity.** Choose it by the problem the code causes, not by the effort of the fix. When a finding sits between two severities, choose the higher.

- `High`: the code breaks approved or preserved behavior on a supported path (a bug), loses or corrupts data, opens a security problem in scope, does not follow the approved persisted-data decision, or adds in-scope machinery on an unsupported premise. A `Contradicted`, `Unclear`, or `Newly Discovered` behavior basis, or an open `Requirement Gap`, is `High` in category 1.
- `Medium`: a concrete problem that does not break behavior now but will cost later, because more code will be built on it:
  - category 2: a field written or read outside the data contract; a shared structure the change adds or extends with redundant fields or a second, overlapping representation of one subject; a structure copied across files instead of kept in one owned file;
  - category 3: a spine step placed with a different owner than the design chose, or run in a different order; an off-spine concern placed on the main line; a flow through a design pattern (an event, a plugin, a callback) that the design's spines do not show; a secondary spine the code reaches from a node other than the one the design attaches it to;
  - category 4: a second owner for a decision, fact, identity, timer, or publication, or logic that duplicates an owner's logic; a fresh helper where an existing capability owns the work; a coordination policy split across callers; an empty indirection; an event, message or handler name written as a bare string in more than one file, or a table two modules write (a contract with two owners); a caller that depends on an owner and one of its internals (Authoritative Boundary Rule). A boundary bypass is scored here, whichever check finds it;
  - category 5: a real edge the planned graph does not allow, or a cycle, back edge or shared-to-feature edge the change adds or extends in the real graph; a hidden dependency that fails Principle 13's conditions;
  - category 6: an interface, API, query, or command with more than one subject, or one that guesses its subject from a generic input;
  - category 7: a changed source file that this change takes over the `>500` line limit, or grows when it was already over it; a file that mixes two owners;
  - category 8: a domain word given a second meaning, or a concept given a second name, in code, stored, wire, or UI names (Principle 9);
  - category 9: a compatibility path, dual read/write, or old behavior kept that the user did not approve; a fix wrapped around an earlier fix instead of reshaping the code;
  - category 10: dead code left in the touched files or modules;
  - category 11: a test that does not prove the criterion it claims, or enters through a setup real use does not produce; a stale or compatibility-only test kept.
- `Low`: a problem that changes neither behavior nor structure: an unclear name, local readability, or an unclear comment (category 8); a misplaced file that mixes no owners, or an over-split layout (category 7); a comment or doc that still describes code the change removed or replaced (category 10); a small repetition in tests (category 11).
- Not a finding, so it cannot lower a score: a structure you would prefer where the code works and causes no problem; a recorded deviation whose reason holds; a candidate that is rejected, held for evidence, or `Not Reachable`; a follow-up outside this ticket.

| Score | Open findings in the category |
| --- | --- |
| `10` | none |
| `9.5` | one `Low` |
| `9.2` | two `Low` |
| `9` | three or more `Low` |
| `8` | a `Medium`, and no `High` |
| `7` | a `High` |
| `6` or lower | the category's basis is missing or contradicted (a `Contradicted` behavior basis, no design to compare the structure with); say which |

| # | Category | From (Checks And Principles) | Score | Open finding IDs |
| --- | --- | --- | --- | --- |
| 1 | `Runtime Correctness And Behavioral Fidelity` | Use Cases And Behavior Basis, Supported Product Scenario Gate, Additional Material Premise, checks marked 1 (1, 2) |  |  |
| 2 | `Data Contract And Data-Model Tightness` | checks marked 2: data contract, persisted data, shared and reusable structures (3, 4, 14) |  |  |
| 3 | `Data-Flow Spine Clarity And Preservation` | checks marked 3: spines, off-spine concerns (5, 7) |  |  |
| 4 | `Ownership Clarity And Boundary Encapsulation` | checks marked 4: design health, owners, reuse, coordination, duplication, empty indirection, Authoritative Boundary Rule (6–8, 10) |  |  |
| 5 | `Dependency Graph And Direction` | checks marked 5, with the checker's output (11, 13) |  |  |
| 6 | `API / Interface / Query / Command Clarity` | check marked 6 (12) |  |  |
| 7 | `Separation Of Concerns And File Placement` | checks marked 7, Source File Size And Structure Audit (15) |  |  |
| 8 | `Naming Quality And Local Readability` | check marked 8 (9) |  |  |
| 9 | `No Backward-Compatibility / No Legacy Retention` | check marked 9, Legacy / Backward-Compatibility (16) |  |  |
| 10 | `Cleanup Completeness` | dead-code row, Dead / Obsolete / Legacy Items (17) |  |  |
| 11 | `Tests And API/E2E Readiness` | checks marked 11 |  |  |

- **Pass bar: `9.2` in every category.** A `Pass` has no open `Medium` or `High` finding, and at most two `Low` per category. The handoff names each `Low` it passes with.
- Overall (`/10`): the average of the categories, one decimal, for the summary only.
- Raise a score only when a cited finding is resolved, verified in the current code; never because of the round count or a request to pass. On a later round, re-score the categories whose findings or code changed, within the `Review Scope` recorded above, and mark the others `carried from CRR-*`.
- If the `Authoritative Boundary Rule` is broken, call it out explicitly in findings and in category 4 instead of hiding it under vague dependency wording.

## Findings

If none, write `None`. Otherwise list each finding with:
- finding ID
- severity (`High` / `Medium` / `Low`, as the Review Scorecard defines them) and the one scorecard category it lowers
- use case (`UC-*`), approved requirement, or engineering contract it protects, and its candidate-gate record
- the concrete problem the code causes, with `path:line` evidence (and the checker's output for a dependency finding)
- required action and why it is proportionate
- classification and owner

Rules:
- Reuse the same finding ID when the same issue persists across rounds.
- Create a new finding ID only for newly discovered issues.
- After the initial result, mark resolved or obsolete earlier findings in the current `CRR-*` entry's prior-finding resolution table instead of silently dropping them.
- Tie every finding to affected approved behavior, relevant existing behavior, an established engineering contract, or a real supported operational constraint, and name the concrete problem the code causes (a bug, a behavior risk, a hidden dependency that matters, a cycle, dead code in touched files); a principle's name alone is not one.
- Every finding must link to a promoted candidate in the Supported Product Scenario Gate or to an approved engineering contract. When it depends on an additional production, failure, or lifecycle premise, cite its material-premise validation ID and include the independent trigger/path, evidence, material consequence, and why the required action is proportionate.
- Do not include a candidate marked `Hold for Evidence`, `Reject`, `Unclear`, or `Technically Possible but Unsupported/Contrived` as an actionable finding or score deduction.
- If dead/obsolete/legacy/compatibility issues exist, enumerate each one explicitly with the concrete file/path/item, evidence, and required removal or cleanup action.
- A promoted finding outside this ticket's Scope Guardrail goes under Follow-ups, not here (skill: Ticket Scope).

## Follow-ups

Findings outside this ticket go in the ticket's `follow-ups.md` ([ticket-scope.md](../references/ticket-scope.md#recording-follow-ups)). They do not fail the review, lower the score, or reopen implementation.

- Follow-ups this review added: <FU IDs, or None>

## Classification

- `Pass` is not a classification. Record pass/fail/blocked in `Latest Authoritative Result`, then use a classification below only when the review does not pass cleanly.
- `Local Fix`: bounded implementation, packaging, test, fixture, environment, execution, or report correction with no upstream design/requirement update needed
- `Design Impact`: structural issue in code or earlier design artifact was weak/wrong/incomplete
- `Requirement Gap`: missing or ambiguous intended behavior
- `Unclear`: cross-cutting issue that cannot be classified from available evidence
- Structural failures normally classify as `Design Impact`.

## Recommended Recipient

- Owner of the classified outcome (skill: Classification Rules) and the recipient `get_handoff_rules` returned for it:

Routing note:
- Implementation-owned fixes return through implementation review and API/E2E again.
- API/E2E-owned fixes return to API/E2E execution; a later pass returns for the separate proportional test-code review before delivery.

## Residual Risks

## Latest Authoritative Result

- Review Decision:
- Review Entry Point:
- Supported Product Scenario Gate (`Pass`/`Fail`/`Blocked`):
- Material-Premise Gate (`Pass`/`Fail`/`Blocked`):
- Score: overall `/10`; each category below `10`, with its finding IDs:
- Failure Origin (when applicable):
- Recommended Recipient (when applicable):
- Notes:
