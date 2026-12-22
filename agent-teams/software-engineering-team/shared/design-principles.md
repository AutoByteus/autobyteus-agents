# Design Principles

This is the canonical shared design reference for the software engineering team. Use it for design work and technical review. Each practice has one home: its principle states the practice, how to apply it, the signals that it may be broken, and the question a reviewer asks. The principles follow the order in which a design is made, grouped by the steps of that path. The sections after them assess the task's design health, list the structural triggers, classify size and risk, and describe local patterns; they point back to the principles rather than restating them.

## Contents

- [The Approach: Data And Spine First, Practices In Context](#the-approach-data-and-spine-first-practices-in-context)
- [Project-Specific Design Principles](#project-specific-design-principles)
- [Terminology](#terminology)
- [Dependencies, Design Patterns And Flows](#dependencies-design-patterns-and-flows)
- [Core Principles](#core-principles)
  - [Step 1: Understand The Behavior](#step-1-understand-the-behavior)
    - [1. Approved Behavior, Use Cases And Production Reality](#1-approved-behavior-use-cases-and-production-reality)
    - [2. Supported Product Scenario And Reachability Gate](#2-supported-product-scenario-and-reachability-gate)
  - [Step 2: Design The Data](#step-2-design-the-data)
    - [3. Data Contract First](#3-data-contract-first)
    - [4. Current-Schema Runtime And Proportionate Persisted-Data Transitions](#4-current-schema-runtime-and-proportionate-persisted-data-transitions)
  - [Step 3: Draw The Spines For Each Use Case](#step-3-draw-the-spines-for-each-use-case)
    - [5. Data-Flow Spines For Each Use Case](#5-data-flow-spines-for-each-use-case)
  - [Step 4: Settle Ownership](#step-4-settle-ownership)
    - [6. Ownership Clarity and Boundary Encapsulation](#6-ownership-clarity-and-boundary-encapsulation)
    - [7. Off-Spine Concerns Around The Spine](#7-off-spine-concerns-around-the-spine)
    - [8. One Owner For Coordination Policy, No Empty Layers](#8-one-owner-for-coordination-policy-no-empty-layers)
    - [9. One Vocabulary: One Word, One Meaning; One Meaning, One Word](#9-one-vocabulary-one-word-one-meaning-one-meaning-one-word)
    - [10. One Owner Per Fact: The Ownership Overlap Check](#10-one-owner-per-fact-the-ownership-overlap-check)
  - [Step 5: Derive Dependencies And Interfaces](#step-5-derive-dependencies-and-interfaces)
    - [11. Dependency Direction](#11-dependency-direction)
    - [12. Interfaces Follow Ownership](#12-interfaces-follow-ownership)
    - [13. Visible Dependencies, One Composition Root](#13-visible-dependencies-one-composition-root)
  - [Step 6: Map Owners To Structures And Files](#step-6-map-owners-to-structures-and-files)
    - [14. Reusable Owned Structures Stay Tight](#14-reusable-owned-structures-stay-tight)
    - [15. File Responsibility And Placement](#15-file-responsibility-and-placement)
  - [Step 7: Remove What The Target Replaces](#step-7-remove-what-the-target-replaces)
    - [16. Clean-Cut Replacement And Explicit Removal](#16-clean-cut-replacement-and-explicit-removal)
    - [17. No Dead Code](#17-no-dead-code)
  - [Step 8: Write The Design Down And Validate It](#step-8-write-the-design-down-and-validate-it)
    - [18. A Spine-First, Concrete Design Document](#18-a-spine-first-concrete-design-document)
    - [19. Validate The Design Against Its Use Cases](#19-validate-the-design-against-its-use-cases)
- [Task Design Health Assessment](#task-design-health-assessment)
- [Structural Triggers](#structural-triggers)
- [Task Size And Architectural Risk](#task-size-and-architectural-risk)
- [Common Local Patterns](#common-local-patterns)

## The Approach: Data And Spine First, Practices In Context

A design follows a path, and the Core Principles are written in its order: understand the behavior as use cases, design the data, draw the spines, settle ownership, derive dependencies and interfaces, map owners to files, remove what the target replaces, then write the design down and validate it. Each step works from what the steps before it settled. When a change stores data or passes it across a boundary, the method starts with the data: design the data contract and prove that it serves every supported flow before any other design decision (Principle 3). The layers above are shaped by the data, so a contract left to fall out of the code bends the logic built on it. Then the method is spine first: each use case has its end-to-end data-flow spine, with the secondary spines attached to it: return/event and bounded local (Principle 5). The spines locate ownership: each node on them owns something concrete (Principle 6), and the concerns around them attach to an owner (Principle 7). Most dependencies follow from this: each owner depends on the next owner on its spine and on the concerns it uses (Principle 11). A dependency the spine does not show, above all one that points back against it, is the one to look at closely. Owners group into subsystems and modules, and those map to files (Principles 14, 15). Two checks run across the whole design before it is handed on: each decision, fact, identity, timer and publication has one owner (Principle 10), and every use case, its errors and refusals included, has been walked through the target spines (Principle 19).

The other principles are practices that support this method. Each exists to keep ownership, ordering and behavior clear and correct, and each fits some contexts and not others. Practices can pull against each other: extract a shared structure or keep two apart (14), split a file or keep the codebase's layout (15), add a port or give consumers the owner (8), pass a collaborator in or connect it after construction (13). The context decides which one applies. This holds for every role that uses these principles: designing, reviewing a design, implementing, and reviewing code. Examples 9 and 11 in the team's design examples show practices chosen by context.

- **Purpose first.** Before applying a practice, name the problem it solves here: a bug, a behavior risk, a hidden dependency that matters, a cycle that tangles ownership, a policy that will drift between copies, dead code in touched files. When there is none, the practice calls for no new structure. Applying it where it only adds structure is itself a design defect, not compliance.
- **The smallest structure that works.** Prefer the smallest structure that keeps the design clear. Add a component, port, layer or pattern only for a concrete need: a cycle that tangles ownership, a real difference in what callers need, real repetition, a real hidden dependency that bites.
- **Deviation with a reason.** A design may knowingly deviate from a practice when the reason holds for this case. It records the deviation and the reason in the design spec (a choice made during implementation goes in the implementation handoff), and reviewers judge the reason, not the conformance. A reason names what following the practice would cost here and why the deviation causes no problem the practice exists to prevent.
- **What holds in every context.** A few things are not trade-offs, because the problem they prevent is real in every context: the supported behavior basis and product reachability (Principles 1, 2), a clear owner for each concern and one owner for each fact (6, 10), an evidence-backed persisted-data decision (4), a validated data contract when the change stores or exchanges data (3), no dead code in touched files (17), clean-cut replacement (16), and no behavior decided by a missing owner or a silent fallback (8, 13). A deviation from one of these needs what that principle itself names, such as the user's approval for a compatibility path (16), not a recorded reason alone.
- **Signals are leads.** A principle's Signals show where to look. A signal alone is not a finding until it names the problem it causes in this change.
- **Findings name the problem.** A review finding names the concrete problem the design or code causes, not only "Principle X not followed". A different structure the reviewer would prefer, where the design works and causes no such problem, is a suggestion, not a finding ([ticket-scope.md](ticket-scope.md#common-situations)). Added structure that does nothing is not such a preference: an interface, port, adapter or wrapper that meets Principle 8's empty indirection check is a finding, even though it works.
- **Rulings hold.** Once a review round accepts a shape for a stated reason, later rounds keep that ruling unless new evidence shows a problem with it, and name that evidence when they change it.

## Project-Specific Design Principles

This file holds the general design principles that apply to every software
project. A project can also have its own project-specific design principles,
such as its patterns, libraries and conventions, in a `DESIGN.md` at its
repository root and in closer `DESIGN*.md` files for parts of the repository.
When designing, implementing, or reviewing a change, apply the general
principles and respect the project's own as well.

- Check whether the project has `DESIGN.md` files that apply to the changed
  code, read them, and follow them. A closer file refines the root one for its
  directory. When the design spec records which files apply, use those.
- Project-specific principles add to the general principles; they do not waive
  them or change approvals, ownership, routing, or the review bar. When the two
  conflict, follow the general principles and record the conflict as an open
  question for the user. When a project rule no longer matches the repository,
  record the discrepancy.
- When a project has no `DESIGN.md`, follow the conventions visible in its
  existing code. The Solution Designer creates one during the ticket's
  architecture design, as the team's `project-documents.md` describes.
- A project keeps its own design cases (real mistakes and their fixes, with
  its tickets and names) in its `DESIGN.md`: a `Design Cases` section, or where
  that file says. Read them with the case
  studies in the team's design examples when a design touches the same shape.

## Terminology

- `Subsystem` / `capability area`: a larger functional area that owns a broader category of work and may contain multiple files plus optional module groupings.
- `Module`: an optional intermediate grouping inside a subsystem when the codebase benefits from it. Do not use `module` as a synonym for one file or as the default ownership term.
- `Folder` / `directory`: a physical grouping used to organize files and any optional module groupings.
- `File`: one concrete source file and the primary unit where one concrete concern should land.
- `Dependency`: one file importing another file or a package, type-only imports included. A design pattern is not a dependency; see [Dependencies, Design Patterns And Flows](#dependencies-design-patterns-and-flows).
- `Design pattern`: a way of arranging several files, connected by ordinary imports, so that together they deliver one function, such as a state machine, an event loop, event-driven notification, a registry, a strategy or a plugin host.
- `Contract`: the type files share in order to work together, such as an event and its payload, a message, a plugin interface or a table's schema. It has one owner that defines it, and the others import it (Principle 10).
- `Hidden dependency`: a dependency an owner obtains itself, by a lookup or a connection after construction, instead of receiving it, so its constructor or call signature does not show it (Principle 13).
- `Use case`: an actor or event, a trigger, and the outcome the user or calling system sees, with the error and refusal outcomes the requirements name. Each in-scope use case has a status: `New`, `Changed`, `Refactored`, `Removed` or `Passing through` (Principle 1).
- `Area`: the owners and files on all spines of all in-scope use cases, existing and planned.
- `Primary spine`: the main top-level business-relevant spine for one in-scope use case. There can be multiple primary spines in one design when multiple use cases or major business paths are in scope.
- `Secondary spine`: a return/event or bounded local spine. It carries out part of a step on another spine and is attached at that step's node (Principle 5).
- `Return/Event spine`: a meaningful return path, callback path, or event-propagation path that matters to the behavior. It may move outward, upward, or back across boundaries; direction is not the deciding factor, business relevance is. It is attached at the node that returns the result or publishes the event (Principle 5).
- `Bounded local spine`: an internal flow inside one owner, such as an event loop, worker cycle, state machine, queue dispatcher, or callback dispatch path. It is attached at the node or nodes whose owner runs it; that owner is its parent owner and its governing owner. It adds local detail; it does not replace the longer primary spine.
- `Supported product scenario`: a task-relevant behavior initiated by a real actor, supported system or operational event, or governing contract, with a coherent goal or event, a supported entry surface, an expected outcome, and an evidence-backed path through the relevant lifecycle.
- `Scenario validity`: whether a scenario represents a supported normal workflow or an explicitly supported edge workflow, rather than merely a mechanically possible sequence.

## Dependencies, Design Patterns And Flows

Three ideas are easy to mix up, by people and by language models alike. In this document each has one meaning, and "depends on" always means the first.

| Idea | What It Is | Where The Design States It | How It Is Checked |
| --- | --- | --- | --- |
| Dependency | One file importing another file or a package, type-only imports included | The planned dependency graph (Principle 11) | A parser builds the real graph from the imports, exactly |
| Design pattern | A way of arranging several files, each connected to the next by ordinary imports, so that together they deliver one function: a state machine, an event loop, event-driven notification (observer), a registry, a strategy, a plugin host | The owners and their files (Principles 6, 15), and the patterns in [Common Local Patterns](#common-local-patterns) | Through the spines and the owners, in design and code review |
| Flow | What happens at runtime when the code runs: who calls whom, which event reaches which listener, which state follows which | The spines (Principle 5) | Each spine step is backed by code: a call, or a registration through a typed contract |

A design pattern is made of dependencies; it is not one. Two examples at the level of files:

- **Event-driven notification.** `user-service.ts` defines and exports the event type `UserDeactivated` and the method `onUserDeactivated(listener)`. `order-cleanup.ts` imports both and cancels the user's open orders when the event arrives. `composition-root.ts` imports both files and connects them at startup.
  - Dependencies: `order-cleanup.ts -> user-service.ts`, `composition-root.ts -> user-service.ts`, `composition-root.ts -> order-cleanup.ts`.
  - Flow: `UserService -> OrderCleanup`, a return/event spine attached at the sending node, where `UserService` publishes the event.
  - Not a dependency: `user-service.ts -> order-cleanup.ts`. The user service sends the event without knowing who listens, and its own task does not need any listener to run.
- **State machine.** `run-runtime.ts` owns a run's lifecycle and imports `run-state-machine.ts`, which imports the transition table in `run-transitions.ts`.
  - Dependencies: `run-runtime.ts -> run-state-machine.ts -> run-transitions.ts`.
  - Flow: `Receive Event -> Select Transition -> Apply -> Emit Next State`, a bounded local spine inside the run owner, attached at each node where `RunRuntime` hands the machine an event.

The type the files of a pattern share, such as `UserDeactivated` above, is a contract with one owner (Principle 10). An everyday sentence such as "cleaning up orders depends on users being deactivated" describes a flow, not a dependency.

## Core Principles

The principles are grouped into the steps of the design path, in the order a design is made: each step works from what the steps before it settled. Reviews follow the same order, from the behavior basis through macro structure to detail. Every design and technical review must establish the supported product-scenario basis for the behavior it serves. The detailed premise gate in Principle 2 is conditional only for an additional material scenario or mechanism not already established by that basis; it is not a separate edge-case discovery stage.

Steps 3 to 5 repeat as the design is refined: a change to a spine, an owner or a dependency is checked again before the files are final.

A principle may end with **Signals** (what suggests the practice may be broken) and **Check** (the question a design or review answers).

### Step 1: Understand The Behavior

Read the requirements and the current code path. List the use cases in scope with their status (Principle 1), and confirm that each behavior the design serves rests on a supported product scenario (Principle 2). From the current code, make the task's design-health decision ([Task Design Health Assessment](#task-design-health-assessment)); revisit it when a later step shows a deeper cause.

#### 1. Approved Behavior, Use Cases And Production Reality

- Architecture review and code review are technical reviews, not a second business-approval process. Begin by understanding the approved business intent and use the approved requirements as the intended-behavior authority. If they are materially ambiguous or inconsistent, return the gap instead of judging, redefining, or inventing behavior.
- **Use cases first.** Before applying structural principles, establish the behavioral baseline as the list of use cases in scope: an actor or event, a trigger, and the outcome the user or calling system sees, with the error and refusal outcomes the requirements name. Give each a status:
  - `New`: behavior that does not exist yet;
  - `Changed`: existing behavior the requirements change;
  - `Refactored`: behavior that stays the same for its user while the code that carries it is reorganized;
  - `Removed`: behavior the requirements remove;
  - `Passing through`: existing behavior the change does not alter, whose spine runs through code the change touches. It must keep working.

  A side path of a long requirement is a use case too. A use case left off the list is a spine nobody designs.
- Understand the complete relevant behavior and production path from a supported trigger or governing contract to its meaningful outcome. The behavior may be user-initiated, system-initiated, operational, or contract-driven. Trace enough of its lifecycle boundaries to judge the change correctly; this does not require understanding unrelated parts of the product.
- Read the current code path before defining the target design.
- When a mechanism serves several kinds of subject (for example a person or a company account, local or remote) or a capability has several entry forms (for example a tool's parameter modes), trace the path for each kind and each form; a path traced for one is not evidence for another. When two parallel paths serve one capability, compare their gates and refusals: a gate on one path only is a finding or an explicit decision.
- Cite the file and line for each statement about existing code that the design relies on. Compare "mirrors X", "the same as Y" and "as today" rule by rule against that code, and count callers at their call sites, not declarations.
- **Signals:** a side path, refusal or passing-through flow missing from the use-case list; a generic subject ("the root", "a run") standing for several kinds; one example standing for every entry form; a gate on only one of two parallel paths; "the compiler enforces", "mirrors", "as today", or a count without a source.
- **Check:** Which use cases are in scope, with which status, side paths, refusals and passing-through flows included? Which kinds and entry forms does each mechanism serve, and where is each one traced? Which statements about existing code carry no citation?

#### 2. Supported Product Scenario And Reachability Gate

- **Reality check first.** For every scenario, use case, finding or premise, answer in writing: who does this whole sequence, in this order, and why? No real reason: drop it. [reality-check.md](reality-check.md) has the steps and examples.
- Every in-scope behavior and every design decision that claims to serve a behavior must have a supported product-scenario basis before detailed design or review conclusions are accepted. The basis identifies the actor, supported system or operational event, or governing contract; the coherent goal or event; the supported entry surface; the expected outcome; and the relevant lifecycle path.
- `Scenario validity` is distinct from technical reachability. A scenario may be mechanically reachable through exposed endpoints yet still be unsupported or contrived when it has no coherent product goal, requires contradictory user intent, depends on artificial timing, or lacks an explicit product, security, operational, or contractual reason.
- Classify each scenario before it can affect a design or review decision:
  - `Supported Normal Scenario`: an ordinary supported workflow with a coherent goal or system outcome.
  - `Supported Explicit Edge Scenario`: an unusual workflow or state that is explicitly supported by the product, security posture, operational contract, or governing contract.
  - `Technically Possible but Unsupported/Contrived`: mechanically callable or constructible, but not supported by a coherent workflow, explicit contract, or independent product evidence. Do not require design or code for it in the current scope.
  - `Unclear`: material scenario evidence is missing. Investigate or block the dependent decision instead of prescribing speculative machinery.
- `Product Reachability` is a necessary path property, not the complete scenario judgment. For a supported scenario, normal product execution, an explicitly supported user, system, or operational action, or an established product, security, or operational contract must produce it from a real supported state without manually mutating hidden state or relying on test-only or synthetic setup to create the initiating state.
- The existence of a method, state field, generic capability, fallback branch, defensive mechanism, or ability to mutate internal files is not by itself evidence that the product produces a scenario. An internal file is not a user-operated surface unless the product explicitly exposes it as one.
- A test-only caller, synthetic reproduction, or artificially constructed state may reproduce an already established product path; it cannot establish that the path exists.
- A complete scenario witness includes the coherent actor goal or governing event, the product-supported initiating trigger, the concrete current or approved target caller/event path, the claimed state at the relevant lifecycle point, and the material consequence.
- `Independent Origin Rule` (mandatory): the initiating trigger or governing contract must exist independently of the premise or mechanism under review. For a user-facing premise, name both the exposed product surface and supported user action. For a non-user premise, name the supported system event, operational action, or applicable governing contract.
- A client, SDK, endpoint, handler, middleware, generic infrastructure, or proposed target mechanism may appear only after the initiating basis in the witness; it cannot prove that the product exposes its own path.
- Trace the normal production path forward from the supported trigger. When the initiating basis is a governing contract, name the concrete caller or event that exercises it. Do not reason backward from a fallback branch, synthetic reproduction, or test and invent an initiating cause. Mechanical possibility at any one link is insufficient.
- Two supported actions put together are a new sequence with its own reality check. Multi-tab, cross-session, race or contradictory-action behavior needs its own reason or explicit contract.
- Classify distinct initiating conditions separately when their evidence or consequence differs. Do not use an `A or B or C` list to create aggregate reachability; one real but irrelevant condition does not validate the speculative conditions or the claimed consequence.
- Manual tampering, arbitrary deletion or corruption, unsupported data/schema versions, infrastructure failure, or interrupted execution are outside scope by default. Count one only when the product explicitly supports the relevant action or state, or an established product, security, or operational contract makes it relevant and evidence establishes the actual lifecycle path.
- Without a supported product scenario and its observed or governing production path, the premise cannot drive a finding or new machinery. A scenario that is `Technically Possible but Unsupported/Contrived` is not promoted merely because its code path can be reached.
- Persist the supported scenario basis and every additional material-premise classification in the applicable design or review artifact, including scenarios rejected as unsupported or `Not Reachable`. Record the complete relevant behavior and production path, actual system lifecycle, and evidence that makes the scenario supported, unsupported, reachable, unreachable, or unclear.
- Require additional state, APIs, abstractions, coordination, or recovery behavior only when they address a supported reachable material problem and are proportionate to its consequence. Technical completeness means correctness for supported behavior and real operational constraints, not handling every imaginable state.
- See Example 1, Supported Product Scenario Versus Technical Possibility, in the team's design examples for positive normal and explicit-edge examples, rejected technical-only scenarios, and the downstream review treatment.
- **Signals:** a technical finding or new machinery is justified only by a hypothetical state, generic capability, or test-only path rather than approved behavior and current or target-production reachability.

### Step 2: Design The Data

When the change stores or exchanges data, design the data contract and validate it against the use cases (Principle 3), then decide how existing data reaches it (Principle 4). A change that leaves every stored and exchanged shape as it is skips this step.

#### 3. Data Contract First

- **When it applies:** the change adds or changes data that is stored (a file, record, table or log entry) or that crosses a boundary between components (an API or tool payload, an event or stream message, a file or plugin format, a message between processes, the shape a view or client receives). A change that leaves every such shape as it is, as most bug fixes do, has no contract to design.
- **Design the contract before the code around it.** After the architecture investigation and before the spines, write each record and message the change adds or changes:
  - each field: its meaning, what writes it, and the code that reads it. A field that nothing reads yet stays out; a contract grows later by an optional field (Principle 14);
  - identities and relationships: what identifies each record, which record refers to which, on which side the reference is stored, and how many;
  - invariants and lifecycle: the states a record moves through, and what creates, changes and removes it;
  - names from the project's vocabulary (Principle 9).
- **Validate it before designing further:**
  - walk each in-scope use case through the contract, its main flows and its refusals (supported scenarios only, Principle 2): what each step reads and writes. Each step finds what it needs, each fact has one owner (Principle 14), and each field has a reader;
  - write one concrete example per case, such as a JSON document, a row or a message, including the edge states the scenarios support;
  - where the contract relies on existing data or on a dependency's behavior, check it against them by running something: a read-only script over representative stored data, or a small prototype with the real dependency;
  - when a walk or a check fails, change the contract and validate it again. Record the contract, the walks and the checks in the design spec. Then decide how existing data reaches the contract (Principle 4).
- **The rest of the design follows the contract.** The spines carry its records and messages, owners own them, and interfaces expose its shapes. When a later step shows the contract does not fit, change the contract and validate it again; do not bend the layers above it with mappings, recomputed facts or second copies.
- **Where it bends:** a change to one field needs a few lines: the field, its readers and one walk. A contract the project already keeps in its own document is updated there, and the design spec points to it.
- See Case 3 in the team's design examples.
- **Signals:** spines, interfaces or files decided before the stored or exchanged shape is written down; a field with no named reader; callers that map, join or recompute data to get what a flow needs; a backend change whose view or client payload changes are not part of the contract; a contract never checked against the data already stored.
- **Check:** Which records and messages does the change add or change, and what are each field's meaning, writer and readers? Was each in-scope flow walked through the contract, with an example per case, and checked against the real data and dependencies it relies on?

#### 4. Current-Schema Runtime And Proportionate Persisted-Data Transitions

- A code-model, serialization, or storage-schema change triggers persisted-data analysis, not an automatic migration.
- Decide explicitly whether existing data is `Not Affected`, `Directly Usable — No Migration`, `Discard or Rebuild`, `Migration Required`, or `Undetermined`, and make that decision before designing migration machinery.
- Base the decision on representative stored data, normal reader and writer behavior, semantic meaning, current invariants, physical-store constraints, data volume, and operational risk.
- Existing data is directly usable when the normal version-agnostic runtime can read it correctly and preserve required semantics and invariants without old-version branches. For example, a stored JSON superset does not require rewriting merely because the current model ignores obsolete extra attributes.
- A generic reader policy that projects recognized fields or tolerates irrelevant extras is not automatically backward-compatibility code. Version-specific branching, dual reads/writes, compatibility fields, and fallback paths in current business logic remain prohibited (Principle 16).
- Choose `Discard or Rebuild` when the data is disposable or safely reproducible and that outcome satisfies the requirements.
- Choose `Migration Required` only when existing data must be transformed for correctness, current invariants, a required physical-store change, privacy/security, or another concrete operational need. State the benefit and why direct use or rebuild is insufficient.
- When migration is required, design it as a separate owned spine in an explicit startup, deployment, or maintenance boundary, and keep the target runtime current-schema-only. Confine historical-schema knowledge there; define ordering, validation, completion, interruption/recovery, and risk-appropriate backup or rollback behavior. Never compensate with version-specific compatibility behavior in normal business or runtime paths.
- **The repository's migration conventions.** Before designing a transformation or its admission gate, read the repository's own migration conventions, found through its `DESIGN.md` or design documentation (the project's own document, not a copy in a skill), and link the version read from the investigation notes and the design. When they are missing or insufficient, record the gap and update that document within the authorized scope; do not invent a contradictory local policy. Inspect the relevant released predecessor migrations and the current admission owner, and record each source's disposition (retained, skipped or warning), real installed-data evidence where available, and which current operations depend on each target; listing a directory does not validate the current package.
  - Choose global, capability or run admission from the owner of the actual invariant; a non-`SUCCEEDED` aggregate status is not by itself a global startup failure.
  - A warning success needs independently valid admitted results and bounded, explicit non-fatal dispositions, not a majority threshold.
  - Include cross-root reference effects, and valid and invalid data side by side, in upgrade verification. Apply the repository's proportionate recovery rule rather than adding parallel journals or backups for speculative failures.
- Do not rewrite large data sets merely for representational cleanliness. Weigh I/O, downtime, corruption exposure, recovery complexity, and rollout constraints against the migration's concrete benefit. A stored name that carries a wrong or second meaning is not mere representation (Principle 9): renaming it requires a migration, and the weighing applies to how that migration is done.
- If the evidence is insufficient, choose `Undetermined` and investigate or block the design rather than assuming either migration or safety.
- **Signals:** old-schema decoding, branching, or dual reads/writes embedded in current business services or normal repositories instead of isolated migration-owned code; bulk migration or destructive rewriting proposed merely because a schema changed, without evidence that existing data must be transformed or that the operational benefit justifies the risk; migration steps that can partially apply without a completion marker, validation, restart strategy, or recovery path; a permanent mapping between a stored name and a different code name for the same concept.
- **Check:** What persisted-data transition decision applies, and what representative reader, semantic, invariant, storage, volume, and operational evidence supports it? If migration is required, which owner performs it, and how are ordering, completion, validation, interruption, recovery, and rollout handled?

### Step 3: Draw The Spines For Each Use Case

For each use case, trace its current spines from the code, then design its target spines (Principle 5). The owners and files on all of them are the design's area, which the next steps cover.

#### 5. Data-Flow Spines For Each Use Case

- **Spines per use case.** Each use case on the list (Principle 1) gets its own spines: its primary spine and the secondary spines it needs to reach its outcome, return/event and bounded local. For existing behavior, trace the current spines from the code before designing the target ones.
- **The area** is the union of the owners and files on all spines of all use cases, existing and planned. The ownership descriptions (Principle 6), the overlap check (Principle 10) and the change inventory (Principle 18) cover the whole area.
- Build the spine inventory early and use it to decide ownership and decomposition.
- A practical spine inventory row should usually capture:
  - `spine_id`
  - scope
  - use case(s)
  - attached at (a secondary spine: the spine ID and node or nodes)
  - start
  - end
  - governing owner
  - why it matters
- Enumerate all relevant spines explicitly, not only the biggest one:
  - primary spines,
  - their secondary spines:
    - return/event spines,
    - bounded local spines inside one owner when a loop, worker cycle, state machine, or dispatcher materially affects the design.
- `Primary` is per use case/path, not globally singular. If two important use cases each have a top-level business path, both can have their own primary spine.
- For each spine, state its start, end, owner, and why it exists. Write each primary spine as a short arrow chain in the actual call order, callbacks and hooks included, with one governing owner per node, and name its main-line nodes in natural domain language.
- Keep only true main-line nodes on each spine.
- `Spine Span Sufficiency Rule` (mandatory): a primary spine must be stretched far enough to expose the real business path, not only the local edited segment.
- The primary spine should usually show:
  - the initiating surface/caller,
  - the important orchestration or boundary crossing,
  - the authoritative owner boundary,
  - any critical downstream mechanism or dependency,
  - the meaningful downstream effect, returned result, or emitted consequence.
- Practical default: use at least `4-5` meaningful nodes on the primary spine unless the full real path is genuinely smaller.
- A bounded local/internal spine is additive detail. It does not replace the longer primary spine when the longer spine is needed to judge ownership, API shape, or business meaning correctly.
- **Each secondary spine is attached.** A secondary spine carries out part of a step on another spine, so it names where it is attached: the spine ID and the node, for example `DS-002 at OrderService.cancelOpenOrders`. A return/event spine is attached at the node that returns the result or publishes the event; a bounded local spine at the node whose owner runs it, and that owner is its parent owner and governing owner. One secondary spine may be attached at several nodes, when one local flow such as a state machine serves several steps or use cases, and it may be attached to another secondary spine; following the attach points always ends at a primary spine, and so at a use case.
  - Why: the primary spine stays short, and each attached spine shows how its step is carried out, so the use case reads complete. The attach points show where the code must call the local flow or publish the event, and which use cases a change to that flow affects. A spine attached at several nodes shows one decision serving them all.
  - A secondary spine attached nowhere has no reason in the design, like an edge no spine uses (Principle 11).
- Shapes:
  - Good: `Browser UI -> Session Bootstrap -> Runtime Invocation -> Exposure Composer -> Browser Surface`
  - Bad: `Exposure Composer -> Browser Surface`
  - Common: CRUD/request `Frontend -> API -> Service -> Repository -> Database`; runtime/worker `API -> Run -> Runtime -> Worker/Event Loop`; bounded local loop/state `Queue/Event Source -> Loop/State Machine -> Handler/Transition -> Output/Next Event`.
  - Pairing: primary spine `Request Surface -> Session Owner -> Runtime -> Event Loop Owner`, with the bounded local spine attached at `Event Loop Owner`: `Receive Event -> Normalize -> Select Handler -> Apply Transition -> Emit Next Event`.
- **Design patterns build flows; they are not dependencies** ([Dependencies, Design Patterns And Flows](#dependencies-design-patterns-and-flows)). What a pattern does at runtime is a flow, drawn as a spine: an event's path from sender to listeners is a return/event spine at the sending node, and a state machine or event loop inside one owner is a bounded local spine. The sender does not depend on its listeners. Each listener, handler or plugin the code registers belongs on a spine.
- **Signals:** a use case, side path or passing-through flow with no spine; the declared inventory is incomplete, or the main line or its secondary spines are hard to draw (the design is probably fragmented); many peer coordinators with no obvious main line; important spines left implicit instead of named; the named spine stops at the local edited helper and hides the initiating surface, authoritative owner boundary, or downstream consequence; event loops or state machines materially affect the behavior but no bounded local spine is described; a secondary spine attached nowhere, or a bounded local spine attached at a node its governing owner does not own; a governing owner written as "A + B"; a function passed to one mechanism so it can reach another collaborator (Principle 8).
- **Check:** What are the primary spine and the secondary spines (return/event, bounded local) for each use case? With several use cases or major business paths, does each have its own primary spine instead of one vague chain? Is each primary spine stretched to the real business path, authoritative owner, and downstream consequence? Which bounded local spines exist inside owned nodes, and where do they start and end? Where is each secondary spine attached, and does every chain of attach points end at a primary spine? What are the main domain subject nodes on each spine? What are the return/event spines when the change is async or event-driven?

### Step 4: Settle Ownership

Describe what each owner in the area owns, under fixed headings (Principle 6). Attach each off-spine concern to its owner, searching for an existing owner before creating one (Principle 7). Give each sequence and coordination policy one owner, and remove layers that own nothing (Principle 8). Name everything in the project's vocabulary (Principle 9). Then run the ownership overlap check across the area and revise until it settles (Principle 10).

#### 6. Ownership Clarity and Boundary Encapsulation

- Each main-line node must own something concrete:
  - state
  - lifecycle
  - invariants
  - sequencing
  - contracts
  - transformations
- **Describe each owner on any spine under fixed headings.** Existing owners are described from the code, with file and line; planned owners from the design; a modified owner as `Now:` and `After:`.
  - `Decides`: the rules and choices it makes, each named concretely;
  - `Holds or writes`: state that outlives a call (fields, stores, maps, caches, files, storage keys);
  - `Creates`: identities and long-lived objects it mints;
  - `Starts`: timers, scheduled or deferred work, child processes, long-running tasks;
  - `Publishes to`: events, messages and responses it sends, and to whom;
  - `Used by`: which use case and spine step;
  - `Does not own`: what it leaves to others, and who owns that.

  Write `none` under a heading only after checking for it; "handles state" is not a description. These descriptions are what the overlap check compares (Principle 10). After the check settles, each owner maps to one or more files (Principle 15); a file that holds two owners mixes concerns.
- Ownership is the concrete form of separation of concerns. Separation of concerns is still mandatory, and it should get stronger as the spine and ownership model become clearer; derive it from the spine, main subject nodes, and ownership boundaries rather than treating it as the starting point.
- Define what each main-line node owns before splitting off-spine concerns.
- Main domain subject nodes on the spine should stay coherent; do not force one node to absorb every nearby responsibility just because it is on the main line.
- When additional responsibilities are needed to make one node work, split them into clear off-spine concerns around that owner (Principle 7) instead of creating hidden mixed-concern blobs or letting the node become a god-object.
- If a concern has no clear owner, the boundary is wrong.
- `Authoritative Boundary Rule` (mandatory): callers above a subject's authoritative boundary must depend on that boundary, not on that boundary and one of its internals at the same time. This is the `no boundary bypass / no mixed-level dependency` rule.
  - It is about authority and encapsulation, not about labels such as `service`, `manager`, `repository`, `controller`, or `facade`.
  - If a caller needs both an outer boundary and one of that boundary's internal managers, repositories, helpers, or lower-level concerns, either the boundary is wrong or the caller is bypassing ownership. Choose one authoritative entrypoint, or redesign the boundary and responsibilities explicitly.
  - If callers bypass an internal concern only because the outer boundary does not expose enough usable API, strengthen the authoritative boundary or reshape ownership explicitly. Do not normalize the bypass as the steady-state design.
  - Good shape: `Caller -> Outer Boundary`, `Outer Boundary -> Internal Owned Mechanism`. Bad shape: `Caller -> Outer Boundary`, `Caller -> Internal Owned Mechanism`, `Outer Boundary -> Internal Owned Mechanism`.
- When a thin public facade and a deeper governing owner both exist, name both.
- API, interface, query, and command shape should be derived from this ownership and boundary model (Principle 12).
- **Signals:** a caller depends on both a public boundary and one of its internal managers, repositories, helpers, or lower-level concerns at the same time; a higher boundary reaches directly into a deeper layer the intended owner should encapsulate; one node collects many unrelated duties; a concern has no clear owner.
- **Check:** What does each node own, under each heading? Which boundaries are public entrypoints and which are internal owned sub-layers, and which callers may depend on each? Is any caller depending on both an outer owner and one of its internals, and if so which boundary should remain authoritative?

#### 7. Off-Spine Concerns Around The Spine

- Off-spine concerns should serve a clear owner on the spine.
- Keep off-spine concerns off the main line unless they truly own core sequencing.
- Off-spine concerns may resolve, persist, adapt, map, publish, observe, or translate, but they should not compete with the spine.
- `Capability-area reuse`: before creating a new off-spine concern or helper, check whether an existing capability area or subsystem already owns that category of work (status, events, handlers, persistence, streaming, bootstrap, shutdown, and similar) and should be reused or extended. The same holds for every fact, rule or state a new owner would hold. Search the code by what the work is (its domain words and synonyms, the names under which code stores, sends or shows it) and by its category, in every package, not only on the spines. An existing owner that no spine reached is still an owner. Record the search terms and what they found: "none found" without them is not a result.
- `Spine`, `owner`, and `off-spine concern` are architecture relationship terms, not naming templates.
- Do not name files, folders, services, classes, or types with vague labels like `Support`, `Supporting`, `OffSpine`, `SideConcern`, or `Helper` just because they sit off the main line. Name them by the concrete concern they own.
- **Signals:** shared helpers that quietly own business behavior; off-spine concerns sitting on the main line without owning sequencing; new helper or service pieces created ad hoc although an existing subsystem already owns that kind of work.
- **Check:** Which off-spine concerns serve which owner on the spine? What was searched before each new owner was created, and what did it find? Which off-spine needs should reuse or extend an existing capability area instead of creating a new helper?

#### 8. One Owner For Coordination Policy, No Empty Layers

- If provider selection, fallback, retry, aggregation, routing, fan-out, or validation logic repeats across callers, give that policy a clear owner.
- If a proposed layer or module only forwards calls and owns no policy, translation, or boundary concern, remove it.
- **Empty indirection check.** A new interface, port, adapter or wrapper is such a layer, a defect and a review `Fail` even though it works, when all three hold:
  - (a) it has one implementation and no real reason for a second: no I/O or remote boundary, no plugin point, no test that needs a fake where the real owner cannot be used;
  - (b) it only forwards: its consumers could take the owner directly, or a narrowed type of it (in TypeScript `Pick<Owner, "isOpen">`; elsewhere an interface the owner itself implements), and it adds no combining of owners, no translation and no invariant;
  - (c) it solves no problem you can name (no dependency cycle, no startup-order constraint, no boundary): it exists to match a practice's wording.

  The problem it causes is the indirection itself: one more type that every reader steps through and every change to the owner must follow. Give its consumers the owner, or a narrowed type of it, instead. Not empty: a narrowed type of the real owner; a port at a real boundary; an adapter that combines several owners into one capability that several consumers use (Case 8 in the team's design examples).
- One sequence has one owner that calls each of its mechanisms itself, in order. A mechanism does not take over a step of another owner's sequence through a function passed in (for example `engine.send(input, transmit)`, where `transmit` belongs to another component and the engine decides when it runs and what its failure means): that splits the sequence between two owners even when every dependency points the right way. Otherwise a function passed in is a one-method interface and is judged like one: a question the receiver asks (`isOpen(task)`) or a notification (events, lifecycle hooks) is fine. A component whose rules branch on which side or context it runs in holds two roles; give each its owner.
- A behavior the requirements name is decided by an explicit rule with its own result, not reached because a lookup finds nothing, an event is missing, or one status counts as another.
- **Where it bends:** a coordination policy is a rule with choices (which provider, when to retry, what counts as ready); the same one-line call in two places is not one. A thin entry the framework or transport requires, such as a route handler that parses and forwards, owns that boundary and is not an empty layer.
- **Signals:** the same coordination policy repeated in several callers ("the same shape in each root"); empty indirection layers that only pass work through; a port or wrapper with one implementation whose methods each call one method of one owner; one sequence split between collaborators; "finds no X, so …", "counts as", or a lifecycle end that changes no state.
- **Check:** Who drives each sequence, and in what order? Which required behavior happens only because something is missing? What does each new interface, port, adapter or wrapper add beyond forwarding, or which problem does it solve?

#### 9. One Vocabulary: One Word, One Meaning; One Meaning, One Word

- A domain word means one thing everywhere it appears: code identifiers, stored fields, API and wire fields, schemas, tool names and texts, UI words, and docs. A concept has one name everywhere. Each change's names can look natural on their own while the system drifts, so judge a name against its other uses, not only against its own file.
- Give different aspects different words, for example `remote` for a location (another server) and `peer` for a relationship (a remote server registered with this one). Name an ID for what it identifies; two different IDs never share a name.
- A qualifier that repeats the noun (`ActiveSession` where every session is active) or contradicts the thing (`listOpenOrders` returning closed orders too) is a finding.
- When the project keeps a glossary (its `DESIGN.md` says where), it is the authority for domain words: a design that introduces a word, or gives a word a new meaning, adds it there in the same change. Without one, list the domain words the design uses in the design spec's Terminology and record `No project glossary found`.
- Stored names stay in sync with the code. A rename that removes a wrong or second meaning, or a second name, changes code, wire, tool, UI, and stored names together, as a clean cut (Principle 16). The stored name changes through a data migration, following the project's data migration rules (found through its `DESIGN.md`; Principle 4), never behind a permanent mapping from the old name.
- **Signals:** two names for one concept ("X, also called Y"); a name whose meaning depends on the file it is in; a tool or API name that says less or more than it does.
- **Check:** Which domain words does this design use or introduce, and does each mean the same thing everywhere it appears? Is any concept named two ways, or any name used for two concepts?

#### 10. One Owner Per Fact: The Ownership Overlap Check

- Every decision, piece of state, identity, timer or scheduled work, and publication in the design has exactly one owner. Principles 7, 8, 9 and 14 name the common forms a second owner takes: a new helper beside an existing capability area, a fact derived twice, a policy repeated per caller, one concept under two names. This principle is the check that finds them across the whole design, whatever their form.
- **A contract is a fact too.** The type the files of a pattern share, such as an event and its payload, a message, a plugin interface or a table's schema, has one owner that defines it, and the others import it. A name matched as a bare string in two files, or a table two modules write, gives one contract two owners.
- **Compare what owners do, not their names.** The check compares the owners' descriptions (Principle 6). An owner described only as "handles state" cannot be compared, so describe it first.
- **One pass of the check:**
  1. **Collect** every item the owners in the area decide, hold, create, start or publish, across all use cases and spines, existing and planned.
  2. **Group** items that are one decision, fact, identity, timer or publication, even when they are named differently (Principle 9). A group with two or more owners is an overlap. So is a rule written once per parallel path (per subject kind, entry form, local and remote): compare their gates, refusals, results and presentation rule by rule (Principles 1, 8).
  3. **Decide** each overlap with the code of the existing owners and the requirements:
     - **one owner** when a change to the requirement's rule would need edits in more than one place, or the owners compute the same value from the same kind of inputs. Choose the owner, preferring an existing one whose area already does this work (Principle 7). The others read its result, or verify it and refuse a mismatch (Principle 14). Record what moves or is removed (Principle 16);
     - **separate owners** only with a reason the code shows: for each owner, cite the line that shows a different input, rule, subject or consequence, and name one plausible requirement change that would touch one owner and not the other. "Different layer", "different screen", "mirrors X", "as today" and "similar but separate" are not reasons (Principle 1);
     - **unresolved** when the code and the requirements do not settle it; state what would.
  4. **Re-check** every "separate owners" verdict, from this pass and earlier ones: does the cited code show the difference, and would the requirements' own scenarios, refusals included, need both owners changed? If so, it is one owner.
  5. **Revise** the spines and owners for each one-owner verdict, and run the check again over the revised design.
- **Stop** when a pass finds nothing new, leaves nothing unresolved, and every "separate owners" verdict carries its code-backed reason. Carry anything still open after three passes into the design's open questions, with its evidence.
- Record each pass in the design spec: the item, its owners with lines, the verdict, the reason or the chosen owner, and what changes.
- **Where it bends:** a small change runs the check over the owners its spines touch, often in one pass. Shapes that look alike but change for different reasons stay separate (Principle 14): the check asks for the reason, not for a merge.
- See Example 12 and Common Bad-Practice Patterns 6 and 7 in the team's design examples.
- **Signals:** a new owner for something the area already does; "separate" or "different reasons" with no cited code; the same value, rule or status worked out in two places; one item named differently in two owners' descriptions; a verdict in the check that the file mapping does not follow; an event, message or handler name written as a bare string in more than one file; a table or file written by two modules; a plugin or handler loaded by name with no typed interface it implements; a type or interface a consumer declares again instead of importing it from its owner.
- **Check:** Which items does more than one owner decide, hold, create, start or publish? For each "separate owners" verdict, which lines show the difference, and which requirement change would touch only one owner? Does the final mapping keep each item in one owner?

### Step 5: Derive Dependencies And Interfaces

Derive each dependency from the spines and owners and decide its direction, including what each dependency that points back against the spine really needs (Principle 11). Shape each interface by the owner and subject behind it (Principle 12). Decide how each owner receives its collaborators from the composition root (Principle 13).

#### 11. Dependency Direction

- Dependency direction follows ownership; name allowed directions and forbidden shortcuts explicitly.
- Layering is optional explanatory output only. Do not use layering as a first principle. If layering is used as explanation, it must still follow ownership and encapsulation: a higher layer should not skip an owning boundary and directly reach into a deeper layer that the intermediate boundary already owns (Principle 6).
- Direction says who may depend on whom; Principle 13 says how an owner obtains what it depends on. A dependency that points the right way but is reached through a process-wide lookup is judged by Principle 13's conditions.
- **When two owners need each other.** The spine usually shows one direction as the main line: an order belongs to a user, so orders depend on users. Find out what the backward need really is.
  - **First, whether it is a need at all.** A cycle often comes from a piece in the wrong module. Moving the piece to its owner removes the cycle, and the edges that follow the spines stay. The common misplaced pieces:
    - an interface declared beside the owner that implements it, instead of with the owner that asks it;
    - a type declared in, or imported through, a module that does not own it (a module that only re-exports it, or the composition root), instead of from its owner;
    - one fact reached through two ports, which is also an overlap (Principle 10).
  - **When the need is real,** choose by context:
    - a reaction to the other's change (cancel a user's open orders when the user is deactivated): an event or listener through a typed contract the notifying owner defines (a typed event or a subscription method), so the backward direction is only a notification (Principle 13);
    - a use case that needs both (delete a user only when no order is open): an owner above both that drives the sequence (Principle 8);
    - a check the upstream owner must enforce itself: a small interface the upstream owner defines and the downstream owner implements, so the dependency between modules stays one-way;
    - data both need: a third owner both depend on, or one owner when the two are one concept split badly;
    - only the order of construction: connect one collaborator after construction, or give it a narrow interface (Principle 13). Neither is required, and a reviewer does not swap one for the other.

  A cycle in which each owner drives part of the other's sequence tangles ownership; that is the one to redesign. See Example 9 and Case 12 in the team's design examples.
- **Make the planned graph explicit.** The design lists each dependency between owners or modules that it adds or keeps in its area, naming each end by its owner and its path or module, with the spine step or off-spine concern that uses it, and the dependencies that are forbidden. A dependency is one file importing another, which a parser finds exactly. How files work together at runtime through a design pattern, such as an event reaching its listeners, a plugin loaded from a manifest or a framework calling a handler, is not a dependency: it is a flow on a spine (Principle 5), and the type the files share for it is a contract with one owner (Principle 10). That list is the planned graph the reviews check against, first in the design and then in the code. Write it precisely enough that a dependency checker could enforce it after implementation.
- **The common dependency breaks.** Check the planned graph for them, and later the real one:
  1. a cycle between modules, directly or through a third, unless the design records why under the cases above;
  2. an edge pointing back against a spine whose need none of the cases above resolves;
  3. a shared, core or lower-level module depending on a feature or higher-level module that depends on it;
  4. a boundary bypass: a caller, another feature included, depending on a boundary and one of its internals, or a layer reaching past the boundary that owns a deeper one (Principle 6);
  5. a hidden dependency: a lookup or after-construction connection that fails Principle 13's conditions;
  6. an edge no spine uses, meaning no spine step or off-spine concern needs it, or a missing edge, where a spine step's owner has no way to get what it needs.

  The breaks the change adds or extends belong to the ticket; the ones it only keeps are follow-ups ([ticket-scope.md](ticket-scope.md#recording-follow-ups)). A cycle is the change's when the change creates it or grows it to more modules, whichever of its edges is the new one, or when the change adds an edge inside it that points back against a spine. Comparing the module graph before and after the change shows which cycles are new or grew.
- **Check the real graph after implementation.** The planned graph is a model; the code's imports and calls are the real graph. Compare them for the changed area. An edge in the code that the plan does not allow is a finding. An allowed edge that no code uses is a mismatch to resolve: a step the code skipped, or a planned dependency to remove. Use the project's dependency or unused-code checker when it has one (for example dependency-cruiser, madge or knip for TypeScript, import-linter for Python, ArchUnit for Java); otherwise trace the imports of the changed files with a parser, not a search by line, which misses an import written over several lines. Count type-only imports (`import type` in TypeScript) as dependencies: a dependency on a type is a dependency, and some checkers leave them out by default (dependency-cruiser does unless `tsPreCompilationDeps` is on). The common breaks above apply to the real graph too.
- **Check:** Which dependencies are allowed, and which shortcuts are forbidden? Is each end named precisely enough for a checker? For each dependency that points back against the spine, is it a real need or a piece in the wrong module, and which answer above fits? Which of the common breaks does the planned graph have, and which of them does the change add or extend? After implementation, does the code's real dependency graph match the planned one?

#### 12. Interfaces Follow Ownership

- API, interface, query, and command shape should be derived from the ownership and boundary model (Principle 6), not designed independently from it.
- Interfaces, APIs, queries, commands, and reused service methods must follow ownership and separation of concerns: one boundary, one subject, one responsibility, explicit identity shape.
- Split APIs, queries, commands, and service methods by subject when identity meaning differs; prefer explicit `getUser...` / `getCompany...` style boundaries over one generic method that guesses what an ID or selector means.
- If one API, query, command, or service method accepts a generic ID or selector that may refer to different subjects, or returns a generic mixed-subject list, split it into explicit subject-owned boundaries or require an explicit compound identity shape.
- **Signals:** generic interface boundaries, list or query surfaces, or service methods that accept one ambiguous ID or selector and then guess what subject it belongs to.
- **Check:** Which interface boundaries exist, what subject does each own, and what identity or selector shape does each accept?

#### 13. Visible Dependencies, One Composition Root

An owner's dependencies are part of the architecture: a reader should see what an owner needs and in what order owners come to exist. Passing collaborators in is the default because it keeps two things cheap: the signature shows what an owner needs, and a test builds the owner with fakes, with no global state that leaks from one test into the next. A lookup or a connection after construction gives those up; that is a cost to weigh, not a finding. Three problems make it a finding: behavior that silently does nothing or falls back when an owner is missing; a wiring mistake that surfaces only on some later request instead of at startup; and a hidden cycle in which owners drive parts of each other's sequence. A setter or a global is not the problem in itself; these are.

In typed code a lookup does not hide the dependency from the imports: the code still imports the type it uses, so the dependency graph sees it. What a lookup hides is the owner's signature, which is the cost weighed here. A lookup by string name adds a second problem: a key nobody checks, which can name the wrong owner and fails only at runtime, so use a typed token imported from the owner instead (Principle 10). A dependency leaves the imports only when code gives up its types: an untyped value (`any`), a shape the consumer declares again instead of importing it from its owner, reflection, or an import whose path is computed at runtime. Inside one program none of these is needed, so each is a finding. Code that truly cannot be known when the program is built, such as a plugin, comes in through a typed interface it implements.

- By default an owner receives the collaborators it depends on through its constructor, or as arguments of the call that needs them.
- One composition root (the server's or app's startup code) creates the owners and passes each one its collaborators. The order in which owners must exist is visible there, in code, not in comments elsewhere.
- When two owners need each other, Principle 11 says how to choose. When only the order of construction is left, connecting one collaborator after construction in the composition root is an acceptable choice under the conditions below, and so is a narrow interface; neither is required.
- A process-wide lookup (a module-level `bind…`/`find…`/`get…()` singleton, a global registry, a service locator) or a collaborator connected after construction is an acceptable choice when all of these hold:
  - startup order guarantees that nothing uses it before it is set;
  - a missing collaborator fails loudly, never silently;
  - it does not hide a cycle that tangles ownership.

  Otherwise pass the collaborator in.
- A required collaborator that is missing is a construction or startup error, or a loud failure where it is used, so its parameter is not optional because tests leave it out. Code never checks whether an owner exists yet and then quietly does nothing or falls back (`find…()?.do() ?? fallback`): that is behavior decided by absence (Principle 8).
- Exception: read-only values fixed before startup, such as configuration, a logger, or a clock, may be read process-wide. An owner with state or behavior is not such a value, however widely it is used. When a framework creates objects itself and offers only a global container, prefer reading the container in one adapter at the framework's edge and passing what it returns to the owners: that keeps the framework coupling in one place.
- A design that adds or keeps a lookup, or connects a needed collaborator after construction, where the choice is not obvious, records it as a fired Structural Trigger with why the three conditions hold, and the reviewers judge that reason. "The composition binds it at startup" only describes the lookup; the reason says why nothing can use it earlier and how a missing one fails.
- In code a change touches, prefer passing a new dependency in, even where nearby code still uses lookups. An older lookup the change only uses stays as it is; one that causes one of the three problems is a follow-up ([ticket-scope.md](ticket-scope.md#recording-follow-ups)) unless the design decides to fix it now.
- **Where it bends:**
  - A notification listener or callback wired in the composition root after both owners exist is acceptable: the wiring is visible there, and the emitter behaves the same with or without a listener.
  - A setter or closure that supplies a needed collaborator after construction is judged by the three conditions above, not by its form: when startup guarantees the order and a missing one throws, it is a legitimate choice.
- See Examples 9, 10 and 11 and Case 9 in the team's design examples.
- **Signals:** a container or registry lookup by a string name; reflection or an import whose path is computed, outside a plugin host; a module-level `bind…`, `set…Instance`, `find…` or `get…()` that hands out an owner; a use that can run before a setter or binding does; `?.` on a looked-up owner, or on a required collaborator made optional, followed by `?? fallback` or nothing; a comment explaining that X is bound before or after Y; tests that bind, reset or replace a global to swap in a fake; a design that lists a process binding, global registry or service locator as a facade or boundary, or approves one without the reasons the three conditions need.
- **Check:** How does each owner the change adds or touches get each collaborator it needs, and where is the order in which owners are created visible? For each lookup or after-construction connection the change adds or uses: is it typed and imported from its owner, can anything use it before it is set, does a missing one fail loudly, and does it hide a cycle that tangles ownership?

### Step 6: Map Owners To Structures And Files

Draft file responsibilities, extract reusable owned structures where repetition appears and tighten them (Principle 14), re-tighten the file responsibilities, and only then finalize folder and path mapping (Principle 15).

#### 14. Reusable Owned Structures Stay Tight

- When repeated data structures, types, normalizers, converters, mappers, or schemas appear across several files, extract them into reusable owned files under the correct subsystem instead of duplicating them.
- Reusable owned structures must be semantically tight: remove redundant attributes, avoid overlapping parallel representations for the same domain subject, and keep each field's meaning singular and explicit. Tighten a structure before standardizing it or promoting it into a reusable owned file.
- Shared cores and specialized variants are valid only when the shared base is truly coherent. Do not create one-for-all base structures that collect mostly-optional fields for unrelated cases; when a base accumulates optional fields mainly to serve divergent cases, split it into a tighter shared core plus meaningful specialized variants, or use composition, under a clear subsystem owner.
- Put code in a shared or common folder only when it is truly cross-cutting and concern-agnostic.
- Each fact is derived by one owner, including a picture of data shown in several places (an open view, a list, another layout). Other parts read the stored or returned result, or verify it and refuse a mismatch; they do not recompute it.
- When a stored or shared structure is split, re-kinded or extended, list the code that reads it and the code that reads anything derived from it (views, endpoint sets, validators, indexes, streams), with the decision for each.
- **Where it bends:** extract a structure when its copies share one meaning and must change together. Shapes that look alike but serve different subjects or change for different reasons stay separate; forcing them into one shared base is the overreach this principle warns about.
- See Cases 10 and 11 in the team's design examples.
- **Signals:** shared structures that still carry redundant fields, overlapping representations, or mixed meanings after extraction; the same value or rows worked out in two places or on two nodes; an inventory that lists only the direct readers of a changed structure.
- **Check:** Which shared data structures, schemas, DTOs, mappers, or types need tightening so redundant attributes or overlapping representations are removed instead of standardized? Which views, sets, validators, or streams are built from a changed structure, and what does each do with the change?

#### 15. File Responsibility And Placement

- One file owns one concrete concern. If one file owns multiple unrelated concerns, split it. If a subsystem or optional module grouping becomes a mixed catch-all, reorganize it into clearer owned files and boundaries.
- File placement must follow ownership; move or split files when their paths no longer match their real concern.
- Subsystem, folder, and file mapping should be spine-led and ownership-led, but not mechanical: do not impose a rigid one-folder-per-step rule. Specify target subsystems and files explicitly; use optional module groupings only when they improve readability or reflect an established codebase pattern.
- Distinct structural depths often deserve distinct folders, but do not force artificial over-splitting. When the layout deviates from the codebase's existing one, flatter or more split, record why; when it splits more, make sure each split reflects a real owner or boundary.
- **Where it bends:** the codebase's existing layout is the default while it keeps ownership readable. Split or move a file for a real second concern or a path that misleads, not to match an ideal layout.
- **Signals:** names that do not describe the actual owner or role; misplaced files whose paths hide the real concern; folder layouts so flat they hide boundaries, or so split that they create artificial structure with no real owner.
- **Check:** Which subsystems and files should own the target structure, and are any optional module groupings actually needed? Does the subsystem, folder, and file layout make ownership and structural depth readable without artificial fragmentation?

### Step 7: Remove What The Target Replaces

List what the target makes unnecessary, each with its replacement (Principle 16), and the dead code in the touched files (Principle 17).

#### 16. Clean-Cut Replacement And Explicit Removal

- No backward compatibility or legacy retention is a hard modernization rule for in-scope behavior. Design the clean-cut target directly and make removal of obsolete paths explicit.
- Removal is first-class architecture work, not optional cleanup. When clearer ownership, reusable owned structures, or better file responsibilities make redundant pieces unnecessary, name and remove or decommission those pieces explicitly in scope. Once the target shape is clear, list in the removal plan what it makes unnecessary, together with the dead code in the touched files and modules (Principle 17).
- If a proposed solution keeps compatibility wrappers, dual-path reads/writes, or fallback branches only to preserve old behavior, redesign it toward a clean-cut replacement and an explicit removal plan.
- **Signals:** compatibility wrappers, dual-path behavior, or legacy fallback branches kept only to preserve old flows.
- **Check:** Which legacy paths, compatibility wrappers, dual-path branches, obsolete files, or deprecated boundaries are removed in this change? Which duplicated, fragmented, or now-unnecessary helpers, files, or structures become removable because the design gives them a clearer owner or replacement?

#### 17. No Dead Code

Dead code is code that nothing in the product reaches anymore. It makes the codebase larger, slower to read, and misleading, so removing it is part of every change, not optional cleanup.

- **What counts as dead:**
  - branches that can never run;
  - functions, classes, exports, files, and imports that nothing calls or imports;
  - feature flags and configuration options with only one value still in use, and the code behind the other values;
  - tests, fixtures, and mocks for code that no longer exists;
  - code that only its own tests call;
  - paths that a change replaces (Principle 16).
- **Evidence:** before removing code, show that nothing reaches it. A search finds no references, and the compiler, linter, or unused-export check agrees where the project has one. Also check entry points a search can miss: dynamic imports, reflection, configuration and routing files, plugin or script entry points, and public APIs used outside the repository. Code reached only through such an entry point is not dead.
- **Scope:**
  - remove dead code in the files and modules a change touches, including code that was already dead before the change;
  - record dead code found elsewhere as a follow-up with its evidence, in the ticket's `follow-ups.md` ([ticket-scope.md](ticket-scope.md#recording-follow-ups)). Do not leave it unrecorded, and do not mix it into an unrelated change.
- Removing dead code does not change approved behavior, because nothing reaches it. If removal would change something a user, system, or external caller can still reach, the code is not dead; treat the removal as a behavior change that needs approved requirements.
- Record each removal, with its evidence, in the design's removal plan.
- **Signals:** dead code left in the files a change touches, or code removed as dead without evidence that nothing reaches it.
- **Check:** Which code in the touched files and modules is dead, what evidence shows that nothing reaches it, and which dead code found elsewhere goes on the follow-up list?

### Step 8: Write The Design Down And Validate It

Record the design spine first, with the change inventory for the whole area, the change sequence, and short examples where a shape would stay abstract (Principle 18). Then walk the design against its use cases (Principle 19); a failed walk sends you back to the step it points to. Finally classify the completed design's size and risk ([Task Size And Architectural Risk](#task-size-and-architectural-risk)).

#### 18. A Spine-First, Concrete Design Document

- The design document should read contract-first and spine-first, not file-first: the data contract when the change has one (Principle 3), then the spines. Files, folders, and any optional module groupings are a derived implementation mapping, not the primary structure of the architecture story; let them appear after the design story is clear.
- Record the change inventory explicitly, for every file in the area: `Add`, `Modify`, `Rename/Move`, `Remove`, or `Keep` (on a spine and unchanged). For `Remove`, `Rename/Move`, and any decision moved out of a file, name what replaces it (Principle 16).
- When the change is not greenfield, define the change or refactor sequence from the current state to the target, including migration only when the approved persisted-data decision requires it (Principle 4).
- Use concrete examples when they materially improve clarity. Do not leave a non-obvious design entirely abstract when a short example would explain the intended shape faster: when a spine, interface split, folder choice, or bounded local flow would otherwise stay abstract or easy to misread, add a short good-shape example and, when useful, a bad-shape anti-example.
- **Check:** Which parts of the design need a concrete example to make the intended shape obvious? What is the change or refactor path from the current state to the target?

#### 19. Validate The Design Against Its Use Cases

- A design is ready for review when its author has checked it, not when it is written. Before handoff, walk it:
  - **every use case through its spines:** take each scenario the requirements name, error and refusal outcomes included, step by step through the target spines. Each step has an owner, and every rule or decision the step needs is decided by a named owner, none left for implementation to decide; each result or event has a return spine, attached at the node that returns or publishes it; each timer, loop or state machine has a bounded local spine, attached at the node whose owner runs it; each spine reaches the outcome the user or calling system sees (Principle 5); each subject kind and entry form is traced (Principle 1); each `Passing through` use case still works;
  - **ownership:** the overlap check has settled (Principle 10);
  - **dependencies, derived from the spines:** each dependency is used by a spine step or by an off-spine concern's owner. One that no spine uses has no reason in the design; a spine step whose owner cannot get what it needs is a missing edge. Direction, back edges and cycles are judged by Principle 11, boundary bypass by Principle 6;
  - **the change inventory:** every file in the area appears with its change, every removal names its replacement, and the dead code is listed (Principles 16, 17, 18);
  - **claims:** every statement about existing code cites its file and line (Principle 1).
- When a walk fails, fix the design and walk again. Record the walks, and what they changed, in the design spec.
- The reviewers repeat these walks against the code, independently of the design's own account: the design's verdicts are claims to check, not evidence (Principle 1). A reviewer is a second check, not the first one.
- **Where it bends:** a narrow local fix walks its one use case and the passing-through flows it touches.
- See Example 12 and Common Bad-Practice Patterns 1 and 10 in the team's design examples.
- **Signals:** a design handed off with no use case walked; a rule the requirements need that no owner decides, left for implementation; a scenario the requirements name that no spine carries; a dependency in the mapping that no spine uses; a removed file with no replacement; a verdict stated in the design but not visible in its mapping.
- **Check:** Was every use case, errors and refusals included, walked through the target spines, and what did the walks change? Does every dependency correspond to a spine step? Does the change inventory cover the whole area?

## Task Design Health Assessment

Every task needs an explicit design-health decision, regardless of size or posture.
The assessment can be short for a narrow local fix, but it must be supported by current-state evidence rather than generic reassurance.

Use the assessment to answer:

- Is this task a feature request, bug fix, behavior change, refactor, cleanup, performance issue, or larger requirement?
- Is the right response a local change, or does the task expose a design issue?
- If a bug is reported, is the root cause a local defect, a missing invariant, a boundary/ownership problem, duplicated policy, or a data-model/API shape issue?
- If a feature is requested, can the existing ownership model absorb it cleanly, or would direct addition make the product less maintainable?
- Is refactoring required in this change, explicitly not needed, or deferred with a named residual risk?

Root-cause classifications:

- `Local Implementation Defect`: the existing owner and boundary are correct; one local branch, condition, conversion, or state update is wrong.
- `Missing Invariant`: the right owner exists but does not enforce a required rule consistently.
- `Boundary Or Ownership Issue`: the task crosses, bypasses, or confuses authoritative ownership (Principle 6).
- `Duplicated Policy Or Coordination`: fallback, retry, aggregation, routing, fan-out, validation, or selection logic repeats across callers and needs one owner (Principle 8).
- `Ownership Overlap`: one decision, fact, state, identity, timer or publication is held by two owners, often a new one written beside an existing one (Principles 7, 10).
- `File Placement Or Responsibility Drift`: the change would expand a file or folder beyond its real concern (Principle 15).
- `Shared Structure Looseness`: shared DTOs, schemas, types, mappers, or normalizers are redundant, overlapping, or too generic (Principle 14).
- `Legacy Or Compatibility Pressure`: the proposed answer keeps old paths, dual behavior, wrappers, or fallback branches that should be removed (Principle 16).
- `No Design Issue Found`: the current design remains healthy for this scope; explain why.

Decision examples:

- Local bug with no refactor:
  - `Change posture`: bug fix
  - `Root cause classification`: local implementation defect
  - `Refactor needed now`: no
  - `Why`: the existing owner and boundary are correct; the defect is isolated to one validation branch and does not duplicate policy or bypass a boundary.
- Bug that exposes a boundary problem:
  - `Change posture`: bug fix
  - `Root cause classification`: boundary or ownership issue
  - `Refactor needed now`: yes
  - `Why`: callers depend on both an outer service and one of its repositories, causing inconsistent invariant enforcement.
  - `Design response`: strengthen the authoritative service boundary and remove direct repository access from those callers.
- Feature that should reuse an existing subsystem:
  - `Change posture`: feature
  - `Root cause classification`: no design issue found
  - `Refactor needed now`: no
  - `Why`: the existing subsystem already owns the off-spine concern; the feature extends that owner without changing dependency direction.
- Feature that requires refactor first:
  - `Change posture`: feature
  - `Root cause classification`: file placement or responsibility drift
  - `Refactor needed now`: yes
  - `Why`: adding the feature directly would grow an already mixed file that owns unrelated parsing, persistence, and orchestration.
  - `Design response`: split file responsibilities by owner first, then add the feature under the correct owner.
- Compatibility pressure:
  - `Change posture`: behavior change
  - `Root cause classification`: legacy or compatibility pressure
  - `Refactor needed now`: yes
  - `Why`: preserving old and new behavior through a dual-path branch would keep two representations authoritative.
  - `Design response`: make a clean-cut replacement and record the old path removal in scope.

## Structural Triggers

When a trigger fires, apply the principle it names and record in the design spec which triggers fired, with evidence, and the response: the structure the principle asks for, or a deviation with its reason ([The Approach](#the-approach-data-and-spine-first-practices-in-context)).

| Trigger | Fires when | Principle |
| --- | --- | --- |
| Several kinds or forms | a mechanism serves several kinds of subject or entry forms, or two paths serve one capability | 1 |
| Data contract | a change adds or changes a stored record, or a shape that crosses a boundary (API, tool, event, stream, file format, the payload a view or client receives) | 3 |
| Persisted-data transition | a code model, serialization contract, or storage schema changes | 4 |
| Split sequence | a mechanism gets a function that reaches another collaborator, an owner reads "A + B", or rules branch on the side a component runs on | 5, 8 |
| Authoritative boundary | a caller depends on both an outer boundary and one of its internals | 6 |
| Capability-area reuse | the spine needs status, events, handlers, persistence, streaming, bootstrap, shutdown, or similar off-spine behavior | 7 |
| Ownership overlap | two owners' descriptions decide, hold, create, start or publish the same item, or a new owner is planned for work an existing owner or area already does | 7, 10 |
| Repeated coordination | selection, fallback, retry, aggregation, routing, or fan-out logic repeats across callers | 8 |
| Empty indirection | a layer only forwards calls, or the design adds an interface, port, adapter or wrapper (judge it with the empty indirection check) | 8 |
| Behavior by absence | a required behavior follows from a failed lookup, a missing event, or "counts as" | 8 |
| Vocabulary drift | a domain word gets a second meaning, a concept a second name, or a name says less or more than the thing does | 9 |
| Backward dependency | two owners need each other, or a dependency points back against the spine | 11 |
| Ambiguous boundary | a method takes a generic ID or selector for different subjects, or returns a mixed-subject list | 12 |
| Hidden dependency | code reaches an owner through a process-wide binding, registry, or `get…()` singleton, or connects a collaborator the owner needs after construction, instead of receiving it; or reaches it by string name, reflection or a computed import; or a design lists such a binding as a boundary (a notification listener does not fire it) | 13 |
| Shared folder | code lands in a shared or common folder without being truly cross-cutting | 14 |
| Shared-structure tightness | a proposed shared type still has redundant fields or overlapping representations | 14 |
| Shared-base overreach | a base type accumulates optional fields to serve divergent cases | 14 |
| Derived data | a fact is computed in two places, or a changed structure feeds views, sets, validators, or streams | 14 |
| Responsibility overload | one file owns several unrelated concerns, or a grouping becomes a catch-all | 15 |
| Legacy cleanup | a solution keeps wrappers, dual paths, or fallbacks only for old behavior | 16 |
| Example clarity | a design point would stay abstract or easy to misread | 18 |
| Unwalked use case | a use case, refusal or passing-through flow has not been walked through the target spines | 19 |

## Task Size And Architectural Risk

The Solution Designer classifies every completed design with these two fields
and records the evidence in the design spec, including for a narrow local
change. The reviewers check the same classification.

- `task_size`: `Small`, `Medium`, or `Large`.
  - `Small`: a narrow local change with limited implementation scope.
  - `Medium`: several files or components within existing ownership and
    architectural boundaries.
  - `Large`: a broad feature, major refactor, or change spanning substantial
    implementation scope or multiple subsystems.
- `architectural_risk`: `Low` or `High`.
  - `Low`: the current architecture absorbs the change with bounded impact,
    low uncertainty, and no material new or changed contract, persistence,
    security, concurrency, deployment, or ownership-boundary behavior.
  - `High`: any material contract, persistence, security, concurrency,
    deployment, ownership-boundary, blast-radius, or unresolved-uncertainty
    impact is present.

### Content-Heavy Work Classification Guardrail

Separate **content volume** from **code-architecture impact** before assigning
these fields. A large number of Markdown/JSON/content packages, source files,
catalog entries, generated records, or schema conversions does not by itself
make work `Large` or `High`. Classify the implementation surface and production
path, not the number of content records.

When the bounded delta is a deterministic content/projection conversion plus
catalog, generator, verifier, focused test, or documentation updates within
existing ownership and contracts, it is normally `Small` or `Medium` with
`architectural_risk=Low`, even when the content inventory is large. Confirm
that the existing readers/contracts can consume the result and that no new
runtime owner, API, persistence migration, route behavior, security boundary,
concurrency behavior, deployment concern, or normative availability/scoring
semantics is introduced.

Use `Large` or `High` only when the implementation itself materially changes
code architecture or another listed risk surface—for example, introducing or
moving runtime owners, changing shared contracts, migrating learner state,
rewiring routes/APIs, removing duplicate readers, or reconciling multiple
subsystems. Do not inflate risk merely because the current repository contains
legacy architecture that is explicitly out of scope for the requested delta.
Conversely, a small amount of content can still be `High` when its integration
changes a shared contract or persistence/ownership boundary.

Record the distinction explicitly in `design-spec.md`: list content inventory
as evidence, then separately list the code/runtime/persistence surfaces actually
in scope. If implementation discovers that a content-only change requires
material architecture changes, return a Design Impact and reclassify rather
than broadening the direct route silently.

Use this structural-versus-payload check when classifying the completed design:

1. **Payload surfaces:** content packages, Markdown/JSON bodies, catalogs,
   fixtures, generated indexes, provenance, and content-only documentation.
2. **Structural surfaces:** runtime modules, shared types/interfaces, ownership
   boundaries, dependency direction, routes/APIs, persistence readers/writers,
   migrations, security/concurrency controls, and deployment configuration.
3. **House test:** if the existing structural surfaces can consume the changed
   payload through their current contract and no structural surface changes
   meaningfully, do not inflate size or risk solely because the payload
   inventory is large.
4. **Target-versus-delta test:** distinguish the architecture the requirements
   describe as a long-term target from the code and payload surfaces actually
   requested in this implementation round. Do not turn an entire repository
   inventory or a future clean-cut target into current implementation scope
   without evidence that those structural changes are part of the delta.

Typical sizing examples: one content package or local validation adjustment is
usually `Small`; a bulk package conversion with catalog/generator/verifier,
test, and documentation updates but no runtime-owner change is usually
`Medium`/`Low`; a runtime-boundary refactor, shared-contract change, route/API
rewrite, or persistence migration is `Large` and/or `High`.

Record the values, rationale and affected surfaces in the design spec. If later
evidence changes the classification, update the design artifact and classify
the revised result rather than silently downgrading risk. The classification
informs routing; the team's handoff rules choose the recipients.

## Common Local Patterns

Use these only when they solve a local problem inside a clear owner or off-spine concern.
These patterns serve the primary execution/data-flow spine and the ownership model; they do not replace them. Each is several files connected by ordinary imports, and what it does at runtime is a flow on a spine, not a dependency ([Dependencies, Design Patterns And Flows](#dependencies-design-patterns-and-flows)).
Do not introduce a pattern if it obscures the spine, blurs ownership, or creates generic coordination blobs. For a repository or a manager, callers above the owning boundary still depend only on that boundary (Principle 6).

### State Machine

- Solves: lifecycle-driven behavior with explicit states and transitions.
- Best fit: inside one owned node with meaningful state progression.
- Avoid: spreading one state machine across multiple owners without a clear boundary.

### Event Loop / Worker Loop

- Solves: continuous dispatch, polling, or async work handling.
- Best fit: inside one owned runtime or worker-style node.
- Avoid: letting the loop become the whole architecture instead of the internal mechanism of one owner.
- Example shape: `JobRuntime -> JobWorker`, where the runtime owns lifecycle and the worker owns the serialized event loop.

### Observer / Event Notification

- Solves: an owner announces a change without knowing who reacts.
- Best fit: the owner of the fact defines the event type and the listeners import it (Principle 10); the composition root or an event manager connects them; the path from sender to listeners is a return/event spine attached at the sending node (Principle 5).
- Avoid: an event name written as a bare string in several files; two modules publishing the same event; events that hide a sequence one owner should drive (Principle 8).
- It is a pattern, not a dependency: its files depend on each other by imports (sender to event manager, manager to its registry, listener to manager and event type), and the sender does not depend on its listeners.

### Factory

- Solves: controlled construction of objects, backends, adapters, or runtime variants.
- Best fit: boundary creation points with explicit ownership.
- Avoid: turning a factory into a service locator that code asks for owners at runtime without Principle 13's conditions, or into a policy container.
- Example shape: `WorkerFactory` creates runtime/context/handler-registry wiring at the creation boundary instead of scattering construction across runtime code.

### Registry

- Solves: lookup of capabilities, handlers, providers, or definitions by key.
- Best fit: off-spine concern for indexed lookup.
- Avoid: hiding business decisions or orchestration inside the registry. By default the registry itself is passed to the owner that uses it; a process-wide registry where code looks up owners needs Principle 13's conditions.
- Example shape: `EventHandlerRegistry` or a parser strategy registry stays as lookup infrastructure for a dispatcher or parser owner.

### Adapter

- Solves: translation between external and internal contracts.
- Best fit: boundaries around providers, transport layers, persistence, or external callbacks.
- Avoid: embedding core business behavior into boundary translation code.
- Example shape: event bridges or callback binders translate between internal runtime events and outward-facing transport events.

### Strategy

- Solves: interchangeable behavior variants behind one stable contract.
- Best fit: one owner that selects among explicit variants.
- Avoid: using strategy when the variants actually represent different owners or flows.
- Example shape: a streaming parser builds detection/parsing strategies from a small registry while one parser owner remains in control.

### Repository

- Solves: persistence access behind a stable domain-facing contract.
- Best fit: persistence boundary serving a clear owner.
- Avoid: placing orchestration, validation, or business rules in the repository.
- Example shape: repository fulfills storage for a domain/use-case owner; it should not become a hidden coordinator.

### Manager

- Solves: explicit coordination only when authority and lifecycle ownership are clear.
- Best fit: top-level orchestration with narrow, well-defined ownership.
- Avoid: vague coordination blobs that accumulate unrelated responsibilities.
- Example shape: `PipelineManager` owns lazy step creation, step startup, and pipeline-level routing, while runtime loops and handlers stay elsewhere.
