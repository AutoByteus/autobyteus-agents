# Design Spec

Write this artifact to a canonical file path in the assigned task workspace before any handoff message.

## Solution And Approval Basis

- Current solution revision ID: `SR-*`
- Approved requirements baseline / revision, who approved, and approval reference:
- Behavior-defining supplements and their approval references:
- User approval of the design, when the direction requires it: `Not required` / `Obtained` (who, when, reference) / `Pending`
- Design status: `Draft` / `Ready` / `Needs Revision` / `Blocked`
- Canonical investigation-notes path:
- Authorities read (design reading gate; file and date): `references/design-principles.md`, applicable project `DESIGN.md` path(s) (`Created: <path>` when the project had none); `references/design-examples.md` sections, if used:
- Project design-principle conflicts with the general principles, or discrepancies (for the user, with your reasoning and recommendation):

Changed intended behavior requires renewed approval (Solution Designer skill, step 3) before affected design is authoritative. An evidence-only or technical-design revision does not itself invalidate unchanged requirements approval.

## Current-State Read

Summarize the relevant current flow and lifecycle, ownership boundaries, verified coupling or fragmentation problems when any exist, and constraints that the target design must respect. Reference investigation evidence and the use cases below instead of duplicating their complete production paths here. Do not imply that every task has a structural problem.

## Task Size And Architectural Risk (Mandatory)

Complete this section after the architecture design is developed and before
the forward handoff. These fields describe the completed solution and provide
inputs to the configured handoff rules; they do not select recipients.

- Task size (`Small`/`Medium`/`Large`):
- Size rationale and supporting evidence (file/component scope, affected surfaces, or other concrete basis):
- Architectural risk (`Low`/`High`):
- Risk rationale and supporting evidence:
- Escalation trigger if implementation or validation discovers new impact:

## Architecture Investigation Evidence

Link the architecture-level evidence gathered after requirements approval from the canonical investigation notes. Those notes own both product and technical observations; this section maps evidence to design decisions without duplicating the raw log. Every statement in this spec about existing code cites a row here or its file and line (Principle 1).

| Source / Command / Probe | Exact Path / Reference | Observation | Design Decision Supported | Remaining Uncertainty |
| --- | --- | --- | --- | --- |
|  |  |  |  |  |

## Intended Change

A short statement of the intended delta, written at the start of design. The final boundary goes in Change Scope.

## Change Scope (Mandatory)

Write this last, once the design is decided; it appears early so readers see the boundary first. Reviewers use it with the requirements doc's Scope Guardrail to tell this ticket's findings from follow-ups.

- In scope: the Scope Guardrail use-case IDs this design covers, and the areas this change modifies (the file list stays in Target Subsystem / Folder / File Mapping):
- Derived consumers, when a stored or shared structure changes: the views, sets, validators, or streams built from it, with the decision for each (Principle 14), or `N/A`:
- Deliberately left alone: nearby areas, components or behaviors this change does not touch, and why:
- Follow-ups: the `follow-ups.md` IDs ([ticket-scope.md](../references/ticket-scope.md)) of problems found during design that this ticket does not fix, such as dead code elsewhere and refactors the Task Design Health Assessment defers, or `None`:

## Terminology

Define only task-specific terms needed to interpret this design. Do not repeat the shared design glossary unless this task requires a narrower meaning or an explicit deviation.

## Section Fill Order

The sections after this one follow the steps of the design path in [design-principles.md](../references/design-principles.md#core-principles); fill them in order. Change Scope and Task Size And Architectural Risk appear above so readers see them first, but are written last, from the completed design.

1. Understand the behavior: Current-State Read, Architecture Investigation Evidence and Intended Change above; Use Cases And Production Paths; Relevant Supplemental Task Artifacts; Task Design Health Assessment.
2. Design the data: Data Contract; Persisted Data / State Transition Decision.
3. Draw the spines for each use case: Data-Flow Spine Inventory (and the area) through Spine Actors / Main-Line Nodes.
4. Settle ownership: Ownership Map through Ownership Overlap Check, repeated until it settles.
5. Derive dependencies and interfaces: Ownership Boundaries through Interface Boundary Check.
6. Map owners to structures and files: Subsystem / Capability-Area Allocation through Derived Layering.
7. Remove what the target replaces: Legacy Removal Policy, Removal / Decommission Plan, Backward-Compatibility Rejection Log.
8. Write the design down and validate it: Concrete Examples through Risks, then the Design Walk (a failed walk sends you back to the step it points to), then Guidance For Implementation; finally Change Scope and Task Size And Architectural Risk.

Steps 3 to 5 repeat as the design is refined. Complete every mandatory section, but keep the written detail of each mapping proportionate to the actual change. For a genuinely inapplicable section, write `N/A` with a short reason. Do not invent spines, subsystems, interfaces, abstractions, or risks merely to populate the template.

## Use Cases And Production Paths (Mandatory)

Map each use case to the production path that carries it before making structural design decisions. Use the requirements doc's `UC-*` IDs and statuses ([Principle 1](../references/design-principles.md#1-approved-behavior-use-cases-and-production-reality)): the requirements own the use case, and this map adds its current and target production paths. A passing-through use case found in the area during design gets the next ID and is added to the requirements doc as preserved behavior. Do not invent rows for unsupported technical possibilities.

| UC ID | Status | Current Production Path / Lifecycle (Evidence) | Target Production Path / Lifecycle | Spine IDs |
| --- | --- | --- | --- | --- |
| UC-001 |  |  |  |  |

This map says which real behavior the design must serve; the spine sections say how the target structure carries it.

## Relevant Supplemental Task Artifacts

List every still-relevant supplement used as design evidence or context and explain its relationship to this design. Keep the complete canonical supplement inventory in the investigation notes. If none apply, write `None`.

| Artifact Path | Purpose | Related Requirement / Acceptance-Criteria IDs (When Applicable) | Relationship To This Design | Status / Approval Applicability |
| --- | --- | --- | --- | --- |
|  |  |  |  |  |

## Task Design Health Assessment (Mandatory)

This section is required for every task: feature request, bug fix, behavior change, refactor, cleanup, performance issue, or larger requirement.
Do not fill it with ritual text. Tie the decision to current-state evidence from the investigation notes and the real current code path.
Apply [Task Design Health Assessment](../references/design-principles.md#task-design-health-assessment) and [Structural Triggers](../references/design-principles.md#structural-triggers). This section records the result of applying them; it does not replace them.

- Change posture (`Feature`/`Bug Fix`/`Behavior Change`/`Refactor`/`Cleanup`/`Performance`/`Larger Requirement`):
- Current design issue found (`Yes`/`No`/`Unclear`):
- Structural triggers that fire, each with evidence and the response (the principle's structure, or a deviation listed below); if none fire, name the triggers this change could plausibly hit and the evidence ruling each out:
- Deliberate deviations from a principle ([The Approach](../references/design-principles.md#the-approach-data-and-spine-first-practices-in-context)), each with the principle, what the design does instead, and why the reason holds for this case, or `None`:
- Root cause classification (`Local Implementation Defect`/`Missing Invariant`/`Boundary Or Ownership Issue`/`Duplicated Policy Or Coordination`/`File Placement Or Responsibility Drift`/`Shared Structure Looseness`/`Legacy Or Compatibility Pressure`/`No Design Issue Found`/`Unclear`):
- Refactor needed now (`Yes`/`No`/`Deferred`/`Unclear`):
- Evidence:
- Design response:
- Refactor rationale:
- Intentional deferrals and residual risk, if any:

Rules:
- `No refactor needed` is valid only when the existing owner, boundary, API shape, file placement, and changed data structures remain healthy for this scope.
- `Refactor needed now` must be reflected in the removal/decommission plan, final file responsibilities, dependency rules, and change/refactor sequence.
- `Deferred` must name the residual risk and explain why the current task can still leave the in-scope behavior in a coherent state.

## Data Contract (Mandatory When The Change Stores Or Exchanges Data)

Design and validate it with [Principle 3](../references/design-principles.md#3-data-contract-first) before the sections that follow. If no stored or exchanged shape changes, write `Not Affected` with a brief reason. When the project keeps the contract in its own document, update it there and link it here.

- Contract location: this section / project document path:
- Shown to the user (the message that carried it: the result, or the approval request), and the user's answer when needed:

| Record / Message | Stored Where, Or Boundary It Crosses | Field | Meaning | Written By | Read By |
| --- | --- | --- | --- | --- | --- |
|  |  |  |  |  |  |

- Identities and relationships (what identifies each record, which refers to which, on which side the reference is stored, how many):
- Invariants and lifecycle (the states, and what creates, changes and removes each record):
- One example per case (JSON, rows or messages), including the edge states the scenarios support:

### Data Contract Validation

| UC ID | Flow Step (Refusals Included) | Reads | Writes | Served By The Contract? (`Yes` / `No`: the change made) |
| --- | --- | --- | --- | --- |
|  |  |  |  |  |

- Checks run against existing data or real dependencies (what ran, read-only, result, evidence path), or `None needed` and why:
- Contract changes the validation caused:

## Persisted Data / State Transition Decision (Mandatory When Persisted Data May Be Affected)

Decide with [Core Principle 4](../references/design-principles.md#4-current-schema-runtime-and-proportionate-persisted-data-transitions). If no persisted data is affected, write `Not Affected` with a brief reason.

- Stored subject, location, representative shape, and approximate volume:
- Relevant code-model, serialization, semantic, or physical-store change:
- Normal reader/writer behavior and representative evidence:
- Required semantics and invariants under direct use:
- Physical-store, privacy/security, disposal/rebuild, and operational constraints:
- Decision (`Not Affected`/`Directly Usable — No Migration`/`Discard or Rebuild`/`Migration Required`/`Undetermined`):
- Decision rationale, including concrete benefit versus I/O, downtime, corruption, recovery, and rollout cost:
- Acceptance criteria or design constraints supported by this decision:

For `Directly Usable — No Migration`, explain why current version-agnostic runtime behavior is sufficient. A stored superset with obsolete extra fields may qualify when representative evidence proves those fields are ignored safely and required meaning remains intact.

For `Discard or Rebuild`, identify the authoritative source or rebuild mechanism and why loss of the stored copy is acceptable.

For `Undetermined`, identify the missing evidence and block dependent design decisions.

### Migration Plan (Only When Decision Is `Migration Required`)

- Current canonical schema / version:
- Older persisted schema version(s) that require transformation:
- Why direct use and discard/rebuild are insufficient:
- Migration trigger (`Startup`/`Deployment`/`Maintenance Command`/`Other`):
- Migration owner and file / subsystem location:
- Normal business/runtime path that remains current-schema-only:
- Historical-shape types or decoders confined to migration-owned code:
- Completion marker / version ledger:
- Restart-safety or idempotency strategy:
- Validation before current runtime proceeds:
- Backup / rollback / quarantine / operator-recovery strategy:
- Concurrent old/new application access risk and cutover / maintenance / deployment-sequencing decision:
- Historical migration retention decision:

| Migration Step | Source Shape / Version | Target Shape / Version | Transformation Owner | Validation | Failure / Recovery Behavior |
| --- | --- | --- | --- | --- | --- |
|  |  |  |  |  |  |

When migration is required, complete or gate it before affected current runtime behavior consumes incompatible data. Keep historical-schema knowledge inside migration-owned files and out of current business services and normal repositories.

## Data-Flow Spine Inventory

List every relevant spine that matters to understanding the design, per use case: each use case's primary spine and the secondary spines it needs, return/event and bounded local. For existing behavior, trace the current spine from the code first. When a mechanism serves several kinds of subject or entry forms, give each its row or name it in Scope (Principle 1). Each secondary spine names where it is attached: the spine ID and the node or nodes whose step it carries out (Principle 5).

| Spine ID | Scope (`Primary End-to-End`/`Return-Event`/`Bounded Local`) | Use Case(s) | Attached At (`Return-Event`/`Bounded Local`: Spine ID At Node(s); `Primary End-to-End`: `-`) | Start | End | Governing Owner | Why It Matters |
| --- | --- | --- | --- | --- | --- | --- | --- |
| DS-001 |  |  |  |  |  |  |  |

**Area:** list the owners and files on all spines of all use cases, existing and planned. The ownership descriptions, the overlap check and the change inventory cover the whole area.

## Primary Execution Spine(s)

Write each primary execution spine as a short arrow chain in the actual call order, callbacks included, with one governing owner per node that calls each mechanism itself (Principles 5 and 8), for example:
`Input -> Manager -> Run -> Backend -> Engine / Client -> Provider`

## Return Or Event Spine(s) (If Applicable)

Write the return or event flow on the same principle as the execution spine. Name the node it is attached at: the node that returns the result or publishes the event (`DS-001 at <node>`).

## Bounded Local / Internal Spines (If Applicable)

Use this section when an event loop, worker loop, state machine, dispatch cycle, or callback flow materially shapes one owner's behavior.
For each one, name:
- attached at: the spine ID and the node or nodes whose owner runs it (`DS-001 at <node>`); that owner is its parent owner and its governing owner in the inventory
- short arrow chain
- why this bounded local spine matters

## Spine Narratives (Mandatory)

For each important spine, explain the end-to-end motion in prose so a reader can understand the design by following the flow instead of reconstructing it from files.
Keep off-spine concerns summary-level here only; use the detailed off-spine concerns section below for the full mapping.

| Spine ID | Short Narrative | Main Domain Subject Nodes | Governing Owner | Key Off-Spine Concerns |
| --- | --- | --- | --- | --- |
|  |  |  |  |  |

## Spine Actors / Main-Line Nodes

List only the nodes that directly advance the core request, command, or data.

## Ownership Map

Describe each owner in the area under the headings of [Principle 6](../references/design-principles.md#6-ownership-clarity-and-boundary-encapsulation). Existing owners are described from the code, with file and line; a modified owner as `Now:` and `After:`. Write `none` only after checking.

```text
<owner> (<path>; existing | planned | existing, modified)
- Decides:
- Holds or writes:
- Creates:
- Starts:
- Publishes to:
- Used by: <use case, spine step>
- Does not own: <what, and who owns it>
```

If a public facade or entry wrapper exists, say explicitly whether it is only a thin boundary or whether it is also a governing owner.

## Thin Entry Facades / Public Wrappers (If Applicable)

| Facade / Entry Wrapper | Governing Owner Behind It | Why It Exists | Must Not Secretly Own |
| --- | --- | --- | --- |
|  |  |  |  |

## Off-Spine Concerns Around The Spine

Use this as the full off-spine concern inventory.
Do not repeat the same mapping again in another section.

| Off-Spine Concern | Related Spine ID(s) | Serves Which Owner | Responsibility | Why It Exists | Risk If Misplaced On Main Line |
| --- | --- | --- | --- | --- | --- |
|  |  |  |  |  |  |

## Existing Capability / Subsystem Reuse Check

When an off-spine need appears, do not create a new helper immediately.
First check whether an existing capability area or subsystem already fits that responsibility. Do the same for every fact, rule or state a new or modified owner would hold: search by what it is and by its category, in every package ([Principle 7](../references/design-principles.md#7-off-spine-concerns-around-the-spine)). An existing holder found this way joins the area.

| Need / Item | Search Terms | Places Searched | Existing Holder(s) Found (`path:line`) | Decision (`Reuse`/`Extend`/`Create New`) | If New, Why Existing Holders Are Not Right |
| --- | --- | --- | --- | --- | --- |
|  |  |  |  |  |  |

## Main Domain Subject Naming Check

| Node / Subject | Current / Proposed Name | Name Is Natural And Self-Descriptive? (`Yes`/`No`) | Same Meaning And Name Everywhere It Appears, Per The Glossary? (`Yes`/`No`; Principle 9) | Naming Drift Risk | Corrective Action |
| --- | --- | --- | --- | --- | --- |
|  |  |  |  |  |  |

## Ownership Overlap Check (Mandatory)

Run [Principle 10](../references/design-principles.md#10-one-owner-per-fact-the-ownership-overlap-check) across the area: collect what the owners decide, hold, create, start and publish; group the same item under different names; decide each overlap with the code; re-check every `Separate owners` verdict; revise and repeat until a pass finds nothing new. One subsection per pass.

| Pass | Item | Owners (`path:line`) | Verdict (`One owner`/`Separate owners`/`Unresolved`) | Owner Chosen, Or The Code-Backed Reason And A Requirement Change That Touches Only One | What Changes |
| --- | --- | --- | --- | --- | --- |
| 1 |  |  |  |  |  |

## Ownership Boundaries

Explain where authority changes hands and what must stay encapsulated inside each owner.
Name which boundaries are authoritative public entrypoints versus internal owned mechanisms that should stay behind them.

## Boundary Encapsulation Map

| Authoritative Boundary | Internal Owned Mechanism(s) It Encapsulates | Upstream Callers That Must Use The Boundary | Forbidden Bypass Shape | If Boundary API Is Too Thin, Fix By |
| --- | --- | --- | --- | --- |
|  |  |  |  |  |

## Dependency Rules

List the planned dependency graph of the area ([Principle 11](../references/design-principles.md#11-dependency-direction)): each dependency between owners or modules that the change adds or keeps, with the spine step or off-spine concern that uses it, and the forbidden shortcuts and cross-boundary dependencies. Name each end by its owner and its path or module, precisely enough that a dependency checker could enforce the rule. Code review compares the code's real imports with this list.

| From (Owner: Path Or Module) | To (Owner: Path Or Module) | Used By (Spine Step Or Off-Spine Concern) | `Allowed` / `Forbidden` (Shortcut, Back Edge, Cycle, Boundary Bypass) |
| --- | --- | --- | --- |
|  |  |  |  |

These rules are imports between files. Where files work together through a design pattern at runtime (an event, a plugin loaded from a manifest, a framework callback), draw that flow on its spine ([Principle 5](../references/design-principles.md#5-data-flow-spines-for-each-use-case)) and list here the contract the files share, with its one owner ([Principle 10](../references/design-principles.md#10-one-owner-per-fact-the-ownership-overlap-check)). Write `None` when there is none.

| Contract (Event, Message, Plugin Interface, Handler Key) | Owner: Path | Files That Import It | Spine And Step |
| --- | --- | --- | --- |
|  |  |  |  |

Make boundary-bypass rules explicit when one public boundary is supposed to encapsulate a lower-level concern.
State how each owner this change adds or touches receives its collaborators (constructor or call argument, from the composition root), and list each process-wide binding, registry, or singleton, and each collaborator connected after construction, that the design adds or uses to reach an owner, with why Principle 13's conditions hold (nothing uses it before it is set, a missing one fails loudly, it hides no loop that tangles ownership), or `None` (Principle 13).

## Interface Boundary Mapping

| Interface / API / Query / Command / Method | Subject Owned | Responsibility | Accepted Identity Shape(s) | Notes |
| --- | --- | --- | --- | --- |
|  |  |  |  |  |

Rule:
- Do not use one generic boundary when the subject or identity meaning differs.
- Split boundaries by subject or require an explicit compound identity shape.
- For each interface, port, adapter or wrapper this design adds, say what it adds beyond forwarding (a real boundary, a second implementation, owners it combines, a translation or invariant) or the problem it solves. One that only forwards to one owner and solves no problem fails Principle 8's empty indirection check; give its consumers the owner or a narrowed type of it.

## Interface Boundary Check

| Interface | Responsibility Is Singular? (`Yes`/`No`) | Identity Shape Is Explicit? (`Yes`/`No`) | Ambiguous Selector Risk (`Low`/`Medium`/`High`) | Corrective Action |
| --- | --- | --- | --- | --- |
|  |  |  |  |  |

## Subsystem / Capability-Area Allocation

Use this section to show which broader functional areas own which parts of the target behavior before you map concrete concerns into files.

| Subsystem / Capability Area | Owns Which Concerns | Related Spine ID(s) | Governing Owner(s) Served | Decision (`Reuse`/`Extend`/`Create New`) | Notes |
| --- | --- | --- | --- | --- | --- |
|  |  |  |  |  |  |

## Draft File Responsibility Mapping

Draft the concrete file responsibilities after the spine and subsystem allocations are clear.
Treat this as the first concrete pass, not the final answer.

| Candidate File | Owning Subsystem / Capability Area | Owner / Boundary | Concrete Concern | Why This Is One File | Reuses Shared Structure? |
| --- | --- | --- | --- | --- | --- |
|  |  |  |  |  |  |

## Reusable Owned Structures Check

When repeated data structures, types, normalizers, converters, mappers, or schemas appear across several files, decide whether they should be extracted into reusable owned files under the correct subsystem.

| Repeated Structure / Logic | Candidate Shared File | Owning Subsystem | Why Shared | Redundant Attributes Removed? (`Yes`/`No`) | Overlapping Representations Removed? (`Yes`/`No`) | Must Not Become |
| --- | --- | --- | --- | --- | --- | --- |
|  |  |  |  |  |  |  |

## Shared Structure Tightness Check

Use this section to verify that extracted shared structures are not only reusable, but also semantically tight.

| Shared Structure / Type / Schema | One Clear Meaning Per Field? (`Yes`/`No`) | Redundant Attributes Removed? (`Yes`/`No`) | Parallel / Overlapping Representation Risk (`Low`/`Medium`/`High`) | Corrective Action |
| --- | --- | --- | --- | --- |
|  |  |  |  |  |

## Final File Responsibility Mapping

Re-tighten the file responsibilities after extracting reusable owned structures and before final folder/path placement.

| File | Owning Subsystem / Capability Area | Owner / Boundary | Concrete Concern | Why This Is One File | Reuses Shared Structure? |
| --- | --- | --- | --- | --- | --- |
|  |  |  |  |  |  |

## Applied Patterns (If Any)

Name any local patterns used, where they live, what problem they solve, and which owner or off-spine concern they belong to.

## Target Subsystem / Folder / File Mapping

Name the folders and files that should be created, changed, moved, or deleted, and explain what belongs in each one. This is the change inventory ([Principle 18](../references/design-principles.md#18-a-spine-first-concrete-design-document)): every file in the area appears, unchanged ones as `Keep`. This is the most concrete projection of the earlier spine, subsystem, and file-responsibility decisions. If the codebase benefits from an intermediate module grouping, name it explicitly but treat it as optional structure rather than the default ownership term.
This mapping should be spine-led and ownership-led, but not mechanical. The goal is readability, not a rigid one-folder-per-spine-step rule.

| Path | Kind (`Folder`/`Module`/`File`) | Change (`Add`/`Modify`/`Rename/Move`/`Remove`/`Keep`) | Owner / Boundary | Responsibility | Why It Belongs Here | Must Not Contain | Replaced By (for `Remove`, `Rename/Move`, or a decision moved out) |
| --- | --- | --- | --- | --- | --- | --- | --- |
|  |  |  |  |  |  |  |  |

Rules:
- If the design has meaningful structural depth, usually reflect it in folders rather than flattening everything into one mixed directory.
- Do not place transport entrypoints, main-line domain/control nodes, persistence, adapters, and unrelated off-spine concerns in one flat folder when that hides ownership or structural depth.
- A compact layout is acceptable when it remains easy to read for the scope. If you keep it flatter, state why that is the clearer tradeoff.
- Folder boundaries should make ownership and structural depth easier to read, not hide them.
- Shared-layer, feature-oriented, runtime-oriented, and hybrid projections can all be valid when they make the intended ownership and flow easier to understand.

## Folder Boundary Check

| Path / Folder | Intended Structural Depth (`Transport`/`Main-Line Domain-Control`/`Persistence-Provider`/`Off-Spine Concern`/`Mixed Justified`) | Ownership Boundary Is Clear? (`Yes`/`No`) | Mixed-Layer Or Over-Split Risk (`Low`/`Medium`/`High`) | Justification / Corrective Action |
| --- | --- | --- | --- | --- |
|  |  |  |  |  |

## Derived Layering (If Useful)

Describe the layer shape only after the spine inventory, ownership model, and interface boundaries are clear.

## Legacy Removal Policy (Mandatory)

Apply the design principles' [Principle 16, Clean-Cut Replacement And Explicit Removal](../references/design-principles.md#16-clean-cut-replacement-and-explicit-removal); record removals in the Removal / Decommission Plan below.

- Obsolete legacy paths and files in this scope:
- Compatibility wrappers, dual paths, or legacy fallbacks this design keeps: `None` / <item and why; the design is invalid unless the user approved it>

## Removal / Decommission Plan (Mandatory)

Use this section to make removal first-class instead of leaving the design as addition-only.

Include dead code in the touched files and modules ([Core Principle 17](../references/design-principles.md#17-no-dead-code)): in `Why It Becomes Unnecessary`, write `Dead:` and the evidence that nothing reaches it. Dead code found elsewhere, and anything else to remove later, is a follow-up in `follow-ups.md`, not a row here.

| Item To Remove / Decommission | Why It Becomes Unnecessary | Replaced By Which Owner / File / Structure | Notes |
| --- | --- | --- | --- |
|  |  |  |  |

## Backward-Compatibility Rejection Log (Mandatory)

| Candidate Compatibility Mechanism | Why It Was Considered | Rejection Decision (`Rejected`/`N/A`) | Clean-Cut Replacement / Removal Plan |
| --- | --- | --- | --- |
|  |  |  |  |

Hard block:
- Any design that depends on backward-compatibility wrappers, dual-path behavior, or retained legacy flow for in-scope replaced behavior fails review.

## Concrete Examples / Shape Guidance (Mandatory When Needed)

Use short examples when they make the design easier to understand.
Examples can explain:
- a spine shape
- an interface-boundary split
- a subsystem, optional module grouping, folder, and file mapping choice
- a bounded local spine such as a loop or state machine
- a bad-practice shape that this design is intentionally avoiding

| Topic | Good Example | Bad / Avoided Shape | Why The Example Matters |
| --- | --- | --- | --- |
|  |  |  |  |

Use this section when the design would otherwise remain too abstract.

## Change / Refactor Sequence

Describe the order of change from current state to target state, including any temporary seams and what obsolete paths, compatibility-only boundaries, or legacy code must be removed at the end. Include migration sequencing only when the approved persisted-data decision is `Migration Required`.

## Key Tradeoffs

## Risks

## Design Walk (Mandatory)

Before handoff, walk the design ([Principle 19](../references/design-principles.md#19-validate-the-design-against-its-use-cases)): every use case, errors and refusals included, through the target spines; the overlap check settled; each dependency used by a spine step (no hidden or missing edges); the change inventory covering the area, every removal with its replacement.

| Walk (UC ID, or check) | Result (`Pass`/`Fixed`) | What Failed And What Changed |
| --- | --- | --- |
|  |  |  |

## Guidance For Implementation

- Reproduction to start from, from the investigation notes: `None` / path and command (the fix must turn it green):
