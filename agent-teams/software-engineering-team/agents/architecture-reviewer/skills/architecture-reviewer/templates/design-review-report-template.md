# Design Review Report

Write this artifact to a canonical file path in the assigned task workspace before any handoff message.

Keep one canonical design-review report path across reruns.
Do not create versioned copies by default.
For every completed review round, first confirm the affected behavior and production-path basis, then recheck applicable prior unresolved findings, complete the current review, update this report to the latest complete result, and create or append the corresponding entry in `architecture-review-revision-record.md`. The initial result receives `ARCH-REV-001` with prior decision `N/A`.
The latest canonical report is authoritative; the revision record is the concise chronological history for all rounds.

## Review Round Meta

- Upstream Requirements Doc:
- Upstream Investigation Notes:
- Upstream Solution Revision Record:
- Reviewed Design Spec:
- Supplemental Task Artifacts Reviewed:
- Relevant Solution Revision IDs:
- Architecture Review Revision Record:
- Current Architecture Review Revision ID: `N/A` / `ARCH-REV-*`
- Current Review Round:
- Trigger:
- Prior Review Round Reviewed:
- Latest Authoritative Round:
- Current-State Evidence Basis:

## Routing Classification Review

- Task size (`Small`/`Medium`/`Large`):
- Architectural risk (`Low`/`High`):
- Classification rationale reviewed:
- Independent Architecture Review required by the classification: `Yes` / `No` / `Routing inconsistency`
- Classification evidence or correction required:

Round rules:
- Reuse the same finding IDs across reruns for the same unresolved design-review issues.
- Create new finding IDs only for newly discovered issues.
- Keep the current structural verdicts complete. Revalidate affected and previously failing checks, and preserve still-valid evidence for unaffected checks instead of repeating the review solely to rewrite unchanged content.
- Set `Current Review Round` to `1` when no prior canonical result exists. If a prior report exists without a revision record, record that result as an unrecorded baseline and create `ARCH-REV-001`; never infer a prior `Pass` from missing history.

## Review Order And Weight

The sections below follow the steps of the design path in [design-principles.md](../references/design-principles.md#core-principles), the order the design spec was written in:

1. Understand the behavior: Use Cases And Behavior Basis, Supplemental Artifact Coherence, Task Design Health Assessment.
2. Design the data: Data Contract, Persisted-Data Transition.
3. Draw the spines: Spine Inventory.
4. Settle ownership: Boundary Encapsulation, Existing Capability / Subsystem Reuse, Ownership Overlap.
5. Derive dependencies and interfaces: Dependency Graph, Interface Boundary.
6. Map owners to files: Subsystem Allocation, Reusable Owned Structures, Shared Structure Tightness, File Responsibility, Placement.
7. Remove what the target replaces: Removal / Decommission, Legacy.
8. Write the design down and validate it: Change / Refactor Safety, Example Adequacy, Design Walk.

Then Material Premise Validation for a finding that rests on an assumed scenario, Unresolved Gaps, the Review Decision, Findings and the Review Scorecard.

**Where the weight is.** Ownership (step 4, with the owner-to-file mapping of step 6) and dependencies (step 5) carry the most, as the skill's [Where The Weight Goes](../SKILL.md#where-the-weight-goes) says; check dependencies as its Review Sequence describes. The Review Scorecard below sets the bar.

Apply the sections proportionately. If a whole section is genuinely inapplicable, write `N/A` with a short reason; do not invent a design concern to populate the template.

Judge each check by its purpose ([The Approach](../references/design-principles.md#the-approach-data-and-spine-first-practices-in-context)). Where the design records a deviation from a principle, judge the reason: when it holds for this case, the check passes as `Pass — deviation recorded, reason holds`, with where the reason is recorded. Fail a check for a concrete problem the design causes, not for a structure you would prefer; a preference goes under Residual Risks as a suggestion.

## Use Cases And Behavior Basis

Complete this understanding and alignment gate before applying the structural checks below. Understand the approved business intent and relevant existing behavior, then confirm the design spec's use cases and production paths against the approved requirements, investigation evidence, and real current code. This is technical validation of the architecture basis, not a review or reapproval of the business decision and not an invitation to reconstruct behavior from isolated code.

- Overall Basis Status (`Confirmed`/`Contradicted`/`Blocked`):
- Approved requirements / intended behavior understood:
- Relevant existing behavior and evidence confirmed:
- Scope guardrail confirmed (`In Scope` / `Out Of Scope` / `Preserved Behavior Boundary` / `Review Authority`):
- Approved change, preserved behavior, and outside scope understood:
- Every prospective blocking `Design Impact` finding is traceable to an approved requirement, acceptance criterion, or use-case ID (`Yes`/`No`):
- Remaining material ambiguity, if any:
- Use cases missing from the design, judged against the requirements, not the design's own account: side paths, refusals and passing-through flows in the area included (Principles 1, 5); each is a row below:
- Statements about existing code the design relies on, opened at their cited lines (an unsourced or false one is a finding; Principle 1):

| UC ID | UC Status | Design Alignment With Approved Intent (`Pass`/`Fail`) | Approved Trigger / Contract And Current-State Evidence (`Pass`/`Fail`/`Unclear`) | Has Its Spines; Target Outcome / Path / Spine Coherence (`Pass`/`Fail`/`Unclear`) | Review Status (`Confirmed`/`Needs Correction`/`Unclear`) | Required Action |
| --- | --- | --- | --- | --- | --- | --- |
|  |  |  |  |  |  |  |

Reuse the requirements' `UC-*` IDs. Assign a provisional ID only when concrete evidence reveals a supported use case missing upstream. A missing passing-through use case in the design's area is a `Design Impact`; a missing use case with intended behavior of its own is a `Requirement Gap` for the Solution Designer, not authoritative until the requirements basis receives any required user approval. Do not create a use case from technical possibility alone. An overall `Confirmed` status requires every relevant row to be `Confirmed` and every prospective `Design Impact` blocker to pass scope traceability.

After the initial review result, complete the applicable prior-finding resolution table in `architecture-review-revision-record.md` after confirming this behavior basis and before finalizing prospective new findings.

## Supplemental Artifact Coherence Verdict

If no supplemental task artifacts exist, write `None`.

| Artifact | Purpose And Scope Are Clear? (`Pass`/`Fail`) | Linked To Relevant Core Artifacts? (`Pass`/`Fail`) | Internally Complete? (`Pass`/`Fail`) | Consistent With Related Core Artifacts? (`Pass`/`Fail`) | Status And Approval Applicability Are Clear? (`Pass`/`Fail`) | Required Action |
| --- | --- | --- | --- | --- | --- | --- |
|  |  |  |  |  |  |  |

## Task Design Health Assessment Verdict

| Assessment Area | Result (`Pass`/`Fail`) | Evidence | Required Action |
| --- | --- | --- | --- |
| Assessment is present for the current task posture |  |  |  |
| Root-cause classification is explicit and evidence-backed |  |  |  |
| Refactor needed now / no refactor needed / deferred decision is explicit |  |  |  |
| Refactor decision is supported by the concrete design sections or residual-risk rationale |  |  |  |

## Data Contract Verdict

Judge the design spec's Data Contract with [Principle 3](../references/design-principles.md#3-data-contract-first) before the spines. Write `N/A` with a short reason when no stored or exchanged shape changes; fail it when one changes and the contract is missing.

| Record / Message | Each Field Has A Meaning, A Writer And A Reader? (`Pass`/`Fail`) | Identities, Relationships And Lifecycle Are Explicit? (`Pass`/`Fail`) | Each In-Scope Flow Walked Through It, With An Example Per Case? (`Pass`/`Fail`) | Checked Against Existing Data And Real Dependencies It Relies On? (`Pass`/`Fail`/`N/A`) | The Layers Above Follow It Without Mappings, Recomputed Facts Or Second Copies? (`Pass`/`Fail`) | Verdict (`Pass`/`Fail`) |
| --- | --- | --- | --- | --- | --- | --- |
|  |  |  |  |  |  |  |

## Persisted-Data Transition Verdict (When Applicable)

Review the approved decision and its evidence. A schema or model change alone is not proof that migration is required.

| Area / Stored Subject | Approved Decision | Representative Reader / Semantic / Invariant Evidence Is Sufficient? (`Pass`/`Fail`) | Direct Use, Rebuild, Or Migration Choice Is Proportionate? (`Pass`/`Fail`) | Migration Safety Is Complete If Required? (`Pass`/`Fail`/`N/A`) | Verdict (`Pass`/`Fail`) | Notes |
| --- | --- | --- | --- | --- | --- | --- |
|  |  |  |  |  |  |  |

For `Migration Required`, verify isolated ownership, ordering, validation, completion gating, interruption/recovery, and applicable rollout constraints. For other decisions, do not demand migration machinery.

## Spine Inventory Verdict

| Spine ID | Scope | Spine Is Readable? (`Pass`/`Fail`) | Narrative Is Clear? (`Pass`/`Fail`) | Facade Vs Governing Owner Is Clear? (`Pass`/`Fail`/`N/A`) | Main Domain Subject Naming Is Clear? (`Pass`/`Fail`) | One Owner Per Node, In Call Order? (`Pass`/`Fail`) | Off-Spine Concerns Stay Off Main Line? (`Pass`/`Fail`) | Verdict (`Pass`/`Fail`) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
|  |  |  |  |  |  |  |  |  |

## Boundary Encapsulation Verdict

| Boundary / Owner | Authoritative Public Entry Point Is Clear? (`Pass`/`Fail`) | Internal Owned Mechanisms Stay Internal? (`Pass`/`Fail`) | Caller Bypass Risk Is Controlled? (`Pass`/`Fail`) | Verdict (`Pass`/`Fail`) | Notes |
| --- | --- | --- | --- | --- | --- |
|  |  |  |  |  |  |

## Existing Capability / Subsystem Reuse Verdict

| Need / Concern | Existing Capability Area Was Checked? (`Pass`/`Fail`) | Reuse / Extension Decision Is Sound? (`Pass`/`Fail`) | New Support Piece Is Justified? (`Pass`/`Fail`/`N/A`) | Verdict (`Pass`/`Fail`) | Notes |
| --- | --- | --- | --- | --- | --- |
|  |  |  |  |  |  |

## Ownership Overlap Verdict

Check the design's overlap check against the code (Principle 10): for every new owner, search the code yourself for an existing holder; open the lines cited for every `Separate owners` verdict and name the requirement change that would touch only one owner; check that the file mapping follows each `One owner` verdict.

| Item | Owners (`path:line`) | Design's Verdict | Holds Against The Code? (`Pass`/`Fail`) | Problem It Causes, If Any |
| --- | --- | --- | --- | --- |
|  |  |  |  |  |

## Dependency Graph Verdict

The design's Dependency Rules are its planned dependency graph ([Principle 11](../references/design-principles.md#11-dependency-direction)). Check that the graph is explicit, then check it against the module graph of the current code for the common dependency breaks.

Module graph of the current code: the tool or parser, the commit, the module pairs that import each other, and each edge the design adds that closes or extends a cycle (carried from `ARCH-REV-*` when an earlier round built it and the base did not change):

The planned graph is explicit (`Pass`/`Fail`):
- each dependency the change adds or keeps in the area is listed, each end named by its owner and its path or module, precisely enough that a dependency checker could enforce it after implementation;
- each edge names the spine step or off-spine concern that uses it, and the forbidden shortcuts are listed;
- each dependency is one static imports show, in its explicit form where one fits (an event through a typed subscription or typed event, injection through the constructor, a choice by name through a typed map, data through its owner; Principle 13); each one they still do not show (a plugin loaded at runtime, a call or event between processes, a framework callback) is declared with the typed contract both sides import, where it is declared and wired, and why no explicit form fits;
- each owner the change adds or touches receives its collaborators from the composition root, and each process-wide binding, registry, singleton, or after-construction connection that reaches an owner meets Principle 13's conditions (nothing uses it before it is set, a missing one fails loudly, it hides no loop that tangles ownership); no missing collaborator becomes a silent no-op or fallback.

| Common Dependency Break (Principle 11) | The Change Adds Or Extends It? (`No`/`Yes`; only kept: follow-up ID) | Evidence (Edge, `path:line`) | Ownership Cause And The Move That Removes It | Verdict (`Pass`/`Pass — deviation recorded, reason holds`/`Fail`) |
| --- | --- | --- | --- | --- |
| A cycle between modules, directly or through a third |  |  |  |  |
| An edge pointing back against a spine whose need none of Principle 11's cases resolves |  |  |  |  |
| A shared, core, or lower-level module depending on a feature or higher-level module |  |  |  |  |
| A boundary bypass: a caller, another feature included, depending on a boundary and one of its internals, or a layer reaching past the boundary that owns a deeper one |  |  |  |  |
| A hidden dependency: a lookup or after-construction connection that fails Principle 13's conditions; a dependency static imports do not show where an explicit form fits; or one declared without its typed contract or why no explicit form fits |  |  |  |  |
| A hidden edge no spine step or off-spine concern uses, or a missing edge where a spine step's owner has no way to get what it needs |  |  |  |  |

Each claim in the design about imports ("imports only X", "a leaf module"), checked with the same tool or parser: `Pass` / `Fail` / `N/A`

## Interface Boundary Verdict

| Interface / API / Query / Command / Method | Subject Is Clear? (`Pass`/`Fail`) | Responsibility Is Singular? (`Pass`/`Fail`) | Identity Shape Is Explicit? (`Pass`/`Fail`) | Generic Boundary Risk (`Low`/`Medium`/`High`) | Verdict (`Pass`/`Fail`) |
| --- | --- | --- | --- | --- | --- |
|  |  |  |  |  |  |

Each interface, port, adapter or wrapper the design adds passes Principle 8's empty indirection check. One that has one implementation, only forwards to one owner and solves no problem you can name fails here, before code review would fail the code built from it: `Pass` / `Fail` / `N/A`

## Subsystem / Capability-Area Allocation Verdict

| Subsystem / Capability Area | Ownership Allocation Is Clear? (`Pass`/`Fail`) | Reuse / Extend / Create-New Decision Is Sound? (`Pass`/`Fail`) | Supports The Right Spine Owners? (`Pass`/`Fail`) | Verdict (`Pass`/`Fail`) | Notes |
| --- | --- | --- | --- | --- | --- |
|  |  |  |  |  |  |

A mechanism that gets a function reaching another collaborator (the owner should call each mechanism itself), a compound owner ("A + B"), or a kind or entry form the spine does not trace fails the row (Principles 1, 5, 8).

## Reusable Owned Structures Verdict

| Repeated Structure / Logic | Extraction Need Was Evaluated? (`Pass`/`Fail`) | Shared File Choice Is Sound? (`Pass`/`Fail`/`N/A`) | Ownership Of Shared Structure Is Clear? (`Pass`/`Fail`/`N/A`) | Verdict (`Pass`/`Fail`) | Notes |
| --- | --- | --- | --- | --- | --- |
|  |  |  |  |  |  |

## Shared Structure Tightness Verdict

| Shared Structure / Type / Schema | One Clear Meaning Per Field? (`Pass`/`Fail`) | Redundant Attributes Removed? (`Pass`/`Fail`) | Overlapping Representation Risk Is Controlled? (`Pass`/`Fail`) | Shared Core Vs Specialized Variant / Composition Decision Is Sound? (`Pass`/`Fail`/`N/A`) | Verdict (`Pass`/`Fail`) | Notes |
| --- | --- | --- | --- | --- | --- | --- |
|  |  |  |  |  |  |  |

Derived consumers of a changed structure listed with a decision for each (Principle 14): `Pass` / `Fail` / `N/A`

Each domain word the design uses or introduces keeps one meaning, and each concept one name, across code, data, wire, tools, UI, and docs (Principle 9): `Pass` / `Fail`

## File Responsibility Mapping Verdict

| File | Responsibility Is Singular And Clear? (`Pass`/`Fail`) | Responsibility Matches The Intended Owner/Boundary? (`Pass`/`Fail`) | Responsibilities Were Re-Tightened After Shared-Structure Extraction? (`Pass`/`Fail`/`N/A`) | Verdict (`Pass`/`Fail`) | Notes |
| --- | --- | --- | --- | --- | --- |
|  |  |  |  |  |  |

## Subsystem / Folder / File Placement Verdict

| Path / Item | Target Placement Is Clear? (`Pass`/`Fail`) | Folder Matches Owning Boundary? (`Pass`/`Fail`) | Mixed-Layer Or Over-Split Risk (`Low`/`Medium`/`High`) | Verdict (`Pass`/`Fail`) | Notes |
| --- | --- | --- | --- | --- | --- |
|  |  |  |  |  |  |

## Removal / Decommission Completeness Verdict

Include dead code ([Core Principle 17](../references/design-principles.md#17-no-dead-code)): fail the verdict when dead code in the touched files and modules is missing from the removal plan, or is listed without evidence that nothing reaches it.

| Item / Area | Redundant / Obsolete Piece To Remove Is Named? (`Pass`/`Fail`) | Replacement Owner / Structure Is Clear? (`Pass`/`Fail`/`N/A`) | Removal / Decommission Scope Is Explicit? (`Pass`/`Fail`) | Verdict (`Pass`/`Fail`) | Notes |
| --- | --- | --- | --- | --- | --- |
|  |  |  |  |  |  |

## Legacy / Backward-Compatibility Verdict

Do not classify a general version-agnostic reader as backward compatibility merely because it safely ignores irrelevant extra fields. When migration is approved, do not classify migration-owned historical schema files as runtime legacy retention when they remain isolated from current business paths.

| Area | Compatibility Wrapper / Dual-Path / Legacy Retention Exists? (`Yes`/`No`) | Clean-Cut Removal Is Explicit? (`Pass`/`Fail`) | Verdict (`Pass`/`Fail`) | Notes |
| --- | --- | --- | --- | --- |
|  |  |  |  |  |

## Change / Refactor Safety Verdict

| Area | Sequence Is Realistic? (`Pass`/`Fail`) | Temporary Seams Are Explicit? (`Pass`/`Fail`) | Cleanup / Removal Is Explicit? (`Pass`/`Fail`) | Verdict (`Pass`/`Fail`) |
| --- | --- | --- | --- | --- |
|  |  |  |  |  |

## Example Adequacy Verdict

| Topic / Area | Example Was Needed? (`Yes`/`No`) | Example Is Present And Clear? (`Pass`/`Fail`/`N/A`) | Bad / Avoided Shape Is Explained When Helpful? (`Pass`/`Fail`/`N/A`) | Verdict (`Pass`/`Fail`) | Notes |
| --- | --- | --- | --- | --- | --- |
|  |  |  |  |  |  |

## Design Walk Verdict

The design records its walk (Principle 19). Repeat the walks yourself with the code: each use case, errors and refusals included, through the target spines, with every rule it needs decided by a named owner and none left for implementation; each dependency used by a spine step; the change inventory covering the area: `Pass` / `Fail`

## Material Premise Validation (Only When Needed)

Complete this section only when a structural check, prospective finding, or proposed or existing mechanism depends on a material production, failure, or lifecycle scenario not already established by the behavior basis. Include premises rejected as `Not Reachable`; otherwise write `None`. Do not use this section to search for edge cases or other hypothetical scenarios.

Use one record per distinct initiating condition when evidence, path, or consequence differs. Do not combine unrelated causes into one `A or B or C` premise.

For each recorded premise, use this shape:

### `<premise-id>` — `<technical premise>`

- Related approved requirement or established contract:
- Relevant use case(s):
- Initiating basis kind: `User` / `System` / `Operational` / `Contract`
- Independent product-supported initiating trigger or applicable governing contract:
- Support evidence: for `User`, name the exposed product surface and supported user action; for `System`, the supported runtime event; for `Operational`, the supported operator action; for `Contract`, why the governing contract applies:
- Forward current or approved target production caller/event path that exercises the initiating basis and reaches the claimed state:
- Lifecycle preconditions and material consequence at the claimed point:
- Reachability: `Reachable` / `Not Reachable` / `Unclear`
- Review consequence / proportionate response:

Use a stable premise ID and apply the shared product-reachability rule. A record is incomplete when its initiating basis is only the downstream client, SDK, endpoint, handler, middleware, generic infrastructure, or proposed mechanism whose applicability is being assessed. `Reachable` requires the complete independent, forward-traced witness above; `Not Reachable` cannot drive a finding or in-scope machinery; materially `Unclear` requires investigation or a blocked decision.

## Unresolved Approved-Behavior Or Current-State Gaps

Record only concrete gaps discovered while validating the approved behavior basis or performing the structural review. Do not brainstorm missing use cases. If none remain, write `None`.

| Item | Why It Matters | Required Action | Status |
| --- | --- | --- | --- |
|  |  |  |  |

## Review Decision

- `Pass`: the behavior basis is confirmed, every applicable scorecard category is at least `9.5`, the design is ready for implementation, and no in-scope machinery or finding depends on an unsupported material premise.
- `Fail`: the design needs upstream rework before implementation should proceed.
- `Blocked`: the review cannot finish because required input, evidence, or clarification is missing.

## Findings

If none, write `None`.
Otherwise list actionable findings with:
- type
- finding ID
- severity (`High` / `Medium` / `Low`, as the Review Scorecard defines them) and the one scorecard category it lowers
- approved requirement, acceptance criterion, or use-case ID protected
- scope status (`Within Approved Scope` / `Requirement Gap — User Approval Required` / `Out-of-Scope Recommendation`)
- whether the required update changes approved behavior (`Yes`/`No`); if `Yes`, record user-approval status
- affected approved behavior, relevant existing behavior, journey, or established contract
- the concrete problem the design causes (a bug, a behavior risk, a hidden dependency that matters, a cycle, dead code in touched files); a principle's name alone is not one
- evidence
- material-premise validation ID and its supporting production trigger/path evidence when the finding depends on an assumed production, failure, or lifecycle scenario
- required update
- why the required update is proportionate to the verified consequence
- recommended recipient

Rules:
- A blocking `Design Impact` finding must have scope status `Within Approved Scope` and cite its approved authority. A `Requirement Gap — User Approval Required` may block progression while clarification is unresolved, but it must not prescribe the proposed new behavior as a mandatory design correction before approval.
- An `Out-of-Scope Recommendation` is non-blocking. A problem that should become its own Task is a follow-up: add it to the ticket's `follow-ups.md` ([ticket-scope.md](../references/ticket-scope.md)) and cite its ID; a risk that needs no Task stays under Residual Risks.
- A reachable technical premise proves that a state can occur; it does not prove that the ticket authorizes changing that behavior.
- A structure you would prefer, where the design works and causes no such problem, and a recorded deviation whose reason holds, are not findings ([ticket-scope.md](../references/ticket-scope.md#common-situations)).
- Reuse the same finding ID when the same issue persists across rounds.
- Create a new finding ID only for newly discovered issues.
- After the initial result, mark resolved or obsolete earlier findings in the current `ARCH-REV-*` entry's prior-finding resolution table instead of silently dropping them.

## Review Scorecard

Score after the findings, on every completed review round, including a `Fail`. This scorecard is the architecture review's own: it scores the architecture in eleven categories, one for each concrete criterion, in the order of the verdicts above. The code review scores code with different categories and its own bar.

**The score comes from the findings.** Each finding has a severity and lowers one category: the one whose verdicts above found it. A category's score follows from its open findings by the score table, so anyone can recompute it, and a score below `10` always names something to fix. Write no score that a finding does not explain.

**Severity.** Choose it by the problem the design causes, not by the effort of the fix. When a finding sits between two severities, choose the higher.

- `High`: the design breaks approved or preserved behavior on a supported path, leaves out a decision implementation cannot make safely (a required data contract, a persisted-data decision, a removal or transition), or rests in-scope machinery on an unsupported premise. An open `Requirement Gap` is `High` in category 1.
- `Medium`: any other real problem in the architecture. These are the criteria this review pushes hardest, so none of them is `Low`:
  - category 1: a use case in the area missing from the design, or one without its spines; a refactor the area needs that the health assessment leaves undecided;
  - category 2: a field without one meaning, a writer and a reader; a fact stored twice;
  - category 3: a spine that skips an owner, has two owners at one step, or cannot be followed in call order;
  - category 4: a caller planned to depend on an owner and one of its internals (Authoritative Boundary Rule); a boundary that does not offer what its callers need, so they would bypass it;
  - category 5: a decision, fact, identity, timer, or publication with two owners; a new owner where an existing one should be reused; an overlap verdict that does not hold against the code; a coordination policy split across callers; a word with two meanings; a resource that grows with no owner;
  - category 6: any of the common dependency breaks the change adds or extends; a planned graph too vague to check, or missing when the change adds dependencies; a dependency static imports do not show where an explicit form fits, or one the design does not declare with its typed contract and why no explicit form fits;
  - category 7: an interface, API, query, or command with more than one subject or an implicit identity shape; an empty indirection (Principle 8);
  - category 8: a shared structure with redundant fields or two overlapping representations of one subject; a structure copied across files instead of kept in one owned file;
  - category 9: a file mapped to two owners; an owner placed in a subsystem or folder that does not own its kind of work;
  - category 10: dead code in the touched files missing from the removal plan; a removal without its replacement; a compatibility path the user did not approve;
  - category 11: a rule a use case needs that is left for implementation to decide; a use case the design walk cannot carry through the target spines; a change sequence that leaves a use case broken between its steps.
- `Low`: only a problem in how the design is written that changes neither what is built nor how it behaves: an unclear sentence, a stale reference, a name used inconsistently in the document, a missing example where the design is otherwise unambiguous.
- Not a finding, so it cannot lower a score: a structure you would prefer where the design works and causes no problem; a recorded deviation whose reason holds; a premise that is `Not Reachable` or unsupported; a follow-up outside this ticket.

| Score | Open findings in the category |
| --- | --- |
| `10` | none |
| `9.5` | one `Low` |
| `9` | two or more `Low` |
| `8` | a `Medium`, and no `High` |
| `7` | a `High` |
| `6` or lower | the category's basis is missing or contradicted (a spine that cannot be drawn, a required data contract absent, a `Contradicted` behavior basis); say which |

| # | Category | From the verdicts above (Principles) | Score | Open finding IDs |
| --- | --- | --- | --- | --- |
| 1 | `Use Cases And Behavior Basis` | Routing Classification, Use Cases And Behavior Basis, Supplemental Artifacts, Task Design Health, Material Premise, Unresolved Gaps (1, 2) |  |  |
| 2 | `Data Contract And Persisted Data` | Data Contract, Persisted-Data Transition (3, 4); `N/A` when no stored or exchanged shape changes |  |  |
| 3 | `Data-Flow Spines` | Spine Inventory (5, 7) |  |  |
| 4 | `Boundary Encapsulation` | Boundary Encapsulation (6) |  |  |
| 5 | `Ownership Overlap And Reuse` | Existing Capability Reuse, Ownership Overlap (6–10) |  |  |
| 6 | `Dependency Graph` | Dependency Graph (11, 13) |  |  |
| 7 | `Interface Boundaries` | Interface Boundary (8, 12) |  |  |
| 8 | `Shared Structures` | Reusable Owned Structures, Shared Structure Tightness (14) |  |  |
| 9 | `Owner-To-File Mapping` | Subsystem Allocation, File Responsibility, Placement (15) |  |  |
| 10 | `Removal And Legacy` | Removal / Decommission, Legacy (16, 17) |  |  |
| 11 | `Design Walk` | Change / Refactor Safety, Example Adequacy, Design Walk (18, 19) |  |  |

- **Pass bar: `9.5` in every applicable category.** A `Pass` has no open `Medium` or `High` finding, and at most one `Low` per category. The handoff to implementation names each `Low` it passes with.
- Overall (`/10`): the average of the applicable categories, one decimal, for the summary only.
- Raise a score only when a cited finding is resolved, verified in the current artifacts. On a later round, re-score the categories whose findings or design sections changed, and mark the others `carried from ARCH-REV-*` when that round recorded a scorecard.

## Classification

- `Design Impact`: the design spec itself needs revision before implementation can proceed safely.
- `Requirement Gap`: intended behavior, scope, or acceptance criteria are still missing or ambiguous.
- `Unclear`: the issue is cross-cutting, low-confidence, or cannot yet be classified cleanly.

## Recommended Recipient

## Residual Risks

## Latest Authoritative Result

- Review Decision:
- Material-Premise Gate (`Pass`/`Fail`/`Blocked`):
- Score: overall `/10`; each category below `10`, with its finding IDs:
- Notes:
