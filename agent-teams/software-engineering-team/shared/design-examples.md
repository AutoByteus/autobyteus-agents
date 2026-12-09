# Design Examples

Worked examples of clear designs and of the shapes to avoid, followed by short case studies of real design mistakes. Examples, patterns and case studies follow the steps of the design path in [design-principles.md](design-principles.md#core-principles). They are not templates: use them to recognize the shape of a clear design, and reuse the reasoning, not the names. Folder layouts are illustrative projections of the design, not universal conventions; respect the codebase's established style when it stays readable.

## Contents

- Step 1, understand the behavior: [Example 1: Supported Product Scenario Versus Technical Possibility](#example-1-supported-product-scenario-versus-technical-possibility); [Example 2: Rejecting An Unreachable Edge Case During Technical Review](#example-2-rejecting-an-unreachable-edge-case-during-technical-review)
- Step 2, design the data: [Example 3: Current-Schema Runtime With Required Data Migration](#example-3-current-schema-runtime-with-required-data-migration); [Example 4: Schema Contraction With No Data Migration](#example-4-schema-contraction-with-no-data-migration)
- Steps 3 and 4, spines and ownership: [Example 5: CRUD Request Flow](#example-5-crud-request-flow); [Example 6: Job Runtime With A Thin Facade And An Internal Worker Loop](#example-6-job-runtime-with-a-thin-facade-and-an-internal-worker-loop); [Example 7: Workflow With State Machine](#example-7-workflow-with-state-machine)
- Step 5, dependencies and interfaces: [Example 8: Related Subjects Keep Separate Interfaces](#example-8-related-subjects-keep-separate-interfaces); [Example 9: Two Services That Need Each Other](#example-9-two-services-that-need-each-other); [Example 10: Owners Wired In One Composition Root](#example-10-owners-wired-in-one-composition-root)
- Practices chosen by context: [Example 11: A Justified Deviation And A Rejected Over-Application](#example-11-a-justified-deviation-and-a-rejected-over-application)
- The whole path on one change: [Example 12: Use Cases, Ownership Descriptions, The Overlap Check And The Walk](#example-12-use-cases-ownership-descriptions-the-overlap-check-and-the-walk)
- [Common Bad-Practice Patterns](#common-bad-practice-patterns)
- [Case Studies](#case-studies)
- [How To Use These Examples](#how-to-use-these-examples)

## Example 1: Supported Product Scenario Versus Technical Possibility

### Situation

A product manages a hierarchy of Sites built from installable Plugins. Users
can edit the active hierarchy in the Editor and can remove a plugin from Settings. The
implementation also contains lower-level plugin loaders, fallback branches,
and test helpers that can construct states not normally created by the product.

The technical reviewer must decide whether an observed implementation behavior
is a review-relevant product scenario. The key question is not only “can some
code path be reached?” It is:

```text
coherent actor goal or supported event
-> supported entry surface or contract
-> forward production path
-> lifecycle state
-> material consequence
```

### Supported Normal Scenario: Edit The Active Site Hierarchy

The user wants to rename a Site and save the change through the Editor.

| Field | Evidence-backed basis |
| --- | --- |
| Use-case ID | `UC-SITE-EDIT-001` |
| Actor and coherent goal | A user edits the active Site hierarchy and wants the saved name to appear on the next load |
| Supported entry surface | Editor and its Save action |
| Forward production path | `Editor -> Site API -> authoritative hierarchy manager -> persisted Site definition -> reload/published hierarchy` |
| Lifecycle and consequence | The edit is claimed, persisted, and visible after reload; failure to preserve the name is material |
| Independent evidence | Approved requirement, Editor route, normal API caller, persistence code, and an end-to-end journey |
| Scenario validity | `Supported Normal Scenario` |

This scenario can support an implementation finding. For example, if the API
returns success but the authoritative hierarchy manager discards the renamed
field before persistence, the reviewer can promote that observation because the
actor, goal, entry surface, path, lifecycle, consequence, and evidence are all
independently established.

### Supported Explicit Edge Scenario: Retain A Detached Definition

The product explicitly supports temporarily removing a Site from the active
root hierarchy while retaining its authored Site definition for later reuse.

| Field | Evidence-backed basis |
| --- | --- |
| Use-case ID | `UC-SITE-DETACH-001` |
| Actor and coherent goal | A user temporarily detaches a Site from the active topology without deleting its authored definition |
| Supported entry surface | The documented topology-management action in the Editor |
| Forward production path | `Editor detach action -> topology manager -> active-root manifest -> definition library remains addressable -> later checkout/re-attach` |
| Lifecycle and consequence | The Site is inactive in the current topology but remains available for later reuse |
| Independent evidence | Approved product behavior and a normal save/reload or checkout journey that demonstrates retention |
| Scenario validity | `Supported Explicit Edge Scenario` |

This is an unusual workflow, but it is reviewable because the product
explicitly supports it. A code reviewer must not demand physical deletion of
the detached Site directory merely because the active manifest no longer lists
it. The topology and definition-library responsibilities are different.

### Negative Example: Two Exposed Actions Do Not Prove A Concurrent Workflow

Suppose a reviewer observes that:

1. the Editor can save a Site definition; and
2. Settings can remove the Plugin that supplied that Site.

The reviewer then imagines that a user opens two browser tabs, starts saving in
one tab, and deliberately removes the supplying plugin in the other tab during
the narrow interval before the save claims its ownership. The reviewer proposes
revision fencing, re-resolution, partial-admission behavior, and recovery
machinery.

| Field | Correct assessment |
| --- | --- |
| Use-case ID | None: a rejected scenario is not a use case |
| Observed technical facts | Both actions are individually callable |
| Missing product basis | No coherent user goal, collaboration requirement, or explicit concurrent-edit contract explains the contradictory timing |
| Missing independent path | The two action endpoints do not prove that this ordering is a supported workflow |
| Scenario validity | `Technically Possible but Unsupported/Contrived` |
| Review use | `Reject`; do not score, route, or prescribe machinery from it |

The fact that both actions exist in production is insufficient. If the product
later adds multi-user collaboration or explicitly documents concurrent plugin
removal during saves, record that contract and re-evaluate the scenario as a
supported edge case. Until then, the reviewer must not turn a mechanically
constructible race into a product defect.

### Negative Example: A Test Or Internal Method Cannot Create Product Validity

A unit test directly invokes a fallback method with a fabricated missing
snapshot and observes an exception. Or a reviewer finds an internal method that
can rebind a context and reasons backward from it to an imagined user journey.

These observations may show that the method or branch behaves a certain way,
but they do not establish:

- who has a supported goal that initiates the state;
- which product surface or independent system event creates it;
- that the normal production path reaches the state; or
- that the product promises the claimed recovery behavior.

| Scenario validity | Correct review treatment |
| --- | --- |
| `Technically Possible but Unsupported/Contrived` | Reject as a product finding; do not add recovery machinery |
| `Unclear` because the product contract or caller evidence is missing | Hold for investigation or route to the authority; do not score or prescribe machinery yet |
| Supported scenario already established, and the test reproduces it | Use the test as confirming evidence, not as the scenario's origin |

The test, endpoint, callback, internal method, diff, and proposed fix can be
evidence about a scenario. They cannot be the independent reason that the
scenario exists.

### Negative Example: A Compatibility Rule Must Be Checked Against Normal Data

An implementation rejects every symbolic link because symbolic links are
considered difficult to reason about. A reviewer verifies that the rejection
branch works and treats the rule as correct.

That is incomplete. If the normal installed Plugins contain legitimate
internal symbolic links, the rule breaks an established installation journey:

```text
normal installation -> plugin discovery -> plugin import -> Site publication
```

The reviewer must inspect representative normal plugin data before accepting
the restriction. The relevant scenario may be a supported system installation
event rather than a user clicking a button. A technically clean restriction is
not automatically a valid product rule when it rejects normal supported data.

### Decision Table

| Scenario classification | May affect finding, score, routing, or machinery? | Required action |
| --- | --- | --- |
| `Supported Normal Scenario` | Yes | Trace the path, lifecycle, consequence, and evidence; then review proportionately |
| `Supported Explicit Edge Scenario` | Yes | Cite the explicit product, security, operational, or contractual basis |
| `Technically Possible but Unsupported/Contrived` | No | Reject and keep it out of findings, deductions, routing, and prescriptions |
| `Unclear` | Not yet | Investigate or block the dependent conclusion; do not guess |

### How The Roles Use This Example

- The Solution Designer records the user's goal and approved behavior; it
  does not invent a technical race merely because an implementation detail is
  visible.
- The Solution Designer maps each approved scenario to its production
  path, ownership boundaries, and lifecycle, and records any explicit edge
  contract.
- The Architecture Reviewer checks whether the proposed design serves those
  supported scenarios without adding unsupported complexity.
- The Code Reviewer starts with the established scenario and path, treats code
  observations as provisional, and promotes only candidates that pass the
  scenario-and-mechanism gate.

### Design Lesson

Product scenario validity and technical reachability are related but different.
Reachability asks whether supported execution can produce the state; scenario
validity asks whether the state belongs to a coherent, supported product or
contractual workflow. Good design and review require both. This prevents
bottom-up reasoning from endpoints, fields, tests, or callbacks from creating
false defects and unnecessary architecture.

## Example 2: Rejecting An Unreachable Edge Case During Technical Review

### Situation

A desktop mail application manages settings for several mail accounts. Selecting an account opens or focuses a separate account window. During window bootstrap, the settings store is bound to that window's account and remains bound for the lifetime of the window.

A settings card saves several values through an existing per-setting update action. Elsewhere in the codebase, a separate background-sync flow can call `bindAccountContext(...)`, and the store contains a `bindingRevision` field.

A reviewer notices that each setting update can resolve the current client. From those local facts alone, the reviewer imagines that the window could switch from account A to account B in the middle of one save and proposes:

- a captured client for the whole save
- revision fencing
- rebinding state
- partial-result types
- new recovery behavior
- additional localization and tests

Those mechanisms are technically coherent, but the premise must be checked against the supported product journey before they become design requirements.

### Upstream Use Cases And Production Paths

The approved behavior is to edit settings for the account represented by the current account window. No requirement introduces in-place account switching for that window.

The solution designer records this basis before review:

| UC ID | Kind | Approved Requirement / Intent | Approved Trigger / Contract | Relevant Existing Behavior And Evidence | Approved Change / Preserved Outcome | Target Production Path / Lifecycle And Spine ID(s) |
| --- | --- | --- | --- | --- | --- | --- |
| `UC-SETTINGS-001` | User | Settings apply to the account represented by the current account window | User opens or focuses one account window | Window creation/focus, bootstrap binding, production callers of `bindAccountContext(...)`, and the settings action show that account identity remains stable for the window lifetime | Preserve account identity while saving the approved setting changes | `DS-SETTINGS-001`: `Account list -> account window -> bootstrap binding -> settings card -> existing setting action` |

The architecture reviewer validates this map against the approved requirements, investigation evidence, and current code before applying structural checks. The relevant evidence shows:

- ordinary account selection opens or focuses an account window
- bootstrap binds the store once for that window
- the settings card does not expose an in-window account-switch action
- the only normal `bindAccountContext(...)` caller belongs to a separate background-sync lifecycle
- `bindingRevision` protects that separate lifecycle; its existence does not prove window rebinding

### Material Edge-Case Record

#### `EDGE-SETTINGS-001` — Account binding changes during one multi-setting save

- Related approved requirement or established contract: settings apply to the account represented by the current account window.
- Relevant use case(s): `UC-SETTINGS-001`.
- Initiating basis kind: `User`.
- Independent product-supported initiating trigger or applicable governing contract: the user opens or focuses one account window.
- Support evidence: the Account list exposes that product surface and its window creation/focus path implements the supported user action.
- Forward current or approved target production caller/event path that exercises the initiating basis and reaches the claimed state: `Account list -> account window -> bootstrap binding -> settings card -> existing setting action`. No caller on that path invokes account rebinding during save.
- Lifecycle preconditions and material consequence at the claimed point: the window is already bound before the card becomes interactive and remains bound for its lifetime, so the claimed cross-account save consequence cannot occur. A generic binding method, revision field, and separate background-sync caller do not change this lifecycle.
- Scenario validity: `Technically Possible but Unsupported/Contrived`; the exposed setting action and unrelated background-sync binding capability do not establish a coherent cross-account save workflow or an explicitly supported concurrent product behavior.
- Reachability: `Not Reachable`.
- Review consequence / proportionate response: do not require a revision-fenced save protocol. Reuse the existing setting action, preserve truthful partial-persistence behavior, and stop on the first actual same-account failure when that is the approved behavior.

### Why The Initial Finding Is Invalid

Bad finding shape:

```text
The store can rebind and exposes bindingRevision.
Therefore a multi-setting save can cross accounts.
Add revision fencing and rebinding recovery.
```

This finding proves only technical possibility at the level of isolated methods and fields. It does not identify a supported trigger, production caller, or lifecycle path that can produce the state.

The correct review does not dismiss edge cases generally. It rejects this particular premise because the complete relevant journey cannot reach it.

### Do Not Aggregate Plausible Failure Causes

A reviewer evaluating snapshot recovery must not write:

```text
The snapshot can be absent after a new entity, manual deletion, schema reset,
invalid schema, filesystem failure, or an interrupted write.
Therefore archived history must enter recovery.
```

This combines conditions with different triggers, paths, and consequences without proving that any one of them reaches the claimed recovery behavior. Classify them separately. A new entity may be reachable but have no archive to recover; a real schema reset may not route archived history into continuation; malformed input may throw instead of entering the assumed fallback; manual deletion, corruption, infrastructure failure, or interrupted execution may have no supported in-scope journey or governing recovery contract. A synthetic reproduction that invokes the fallback proves only that the branch can run, not that a supported production journey reaches it.

For any condition that is material, prove the complete witness: supported trigger or contract -> actual production path -> claimed lifecycle state -> material consequence. One real but irrelevant condition cannot validate the other conditions or the proposed recovery machinery.

### When The Decision Would Change

Reclassify the premise if evidence shows that the current or approved target product supports any of the following:

- in-place account switching inside the settings window
- a production event that rebinds the same window while save is active
- concurrent lifecycle behavior that can replace the window's account context

If such a path exists, record its trigger, lifecycle, material consequence, and evidence. Then evaluate whether fencing or recovery is proportionate. Until that evidence exists, classify missing material evidence as `Unclear` rather than assuming either reachability or safety.

### Downstream Code-Review Use

The code reviewer receives the design spec's `UC-SETTINGS-001` map row and the design review report's `EDGE-SETTINGS-001` decision.

- If the implementation preserves the account window lifecycle, mark the behavior and edge-case decision `Confirmed` by ID without copying the full reasoning.
- If the implementation introduces a real in-window rebinding path, reuse `EDGE-SETTINGS-001`, record the changed evidence, and reclassify it.
- Do not recreate the rejected hypothetical merely because the implementation still contains `bindingRevision` or a generic binding method.

### Design Lesson

Technical review begins from approved behavior, a supported product scenario, and the complete relevant production path. Local capability is not proof of scenario validity or reachability. Persisting the behavior, evidence, and decision makes the reasoning auditable, prevents unsupported complexity, and lets downstream reviewers confirm or challenge the decision when later evidence changes.

## Example 3: Current-Schema Runtime With Required Data Migration

### Situation

An application already stores version-1 workspace settings. A new design replaces that persisted shape with version 2.

The existing user data must be preserved, but the current business logic must not carry version-1 branches, dual-shape repositories, or permanent fallback behavior.

### Transition Decision

| Question | Evidence |
|---|---|
| Can current runtime use version-1 records directly? | No; required values changed representation and meaning, and the current reader rejects the old shape |
| Can the data be discarded or rebuilt? | No; the records contain authoritative user settings |
| What does transformation provide? | Required semantic conversion while preserving user data |

Decision: `Migration Required`.

### Spine Inventory

| Spine ID | Class | User / System Trigger | Success Outcome | Owning Boundary |
|---|---|---|---|---|
| DS-401 | Startup / maintenance | Application startup or an explicit deployment migration step finds schema version 1 | All eligible records are validated as schema version 2 and the migration ledger records completion | Migration subsystem |
| DS-402 | Primary end-to-end | A current client reads or updates workspace settings | The request is processed and persisted using schema version 2 only | Settings domain |

### Migration Spine

```text
AppBootstrap
  -> SchemaVersionStore
  -> MigrationRunner
  -> V1ToV2SettingsMigration
  -> CurrentSchemaValidator
  -> MigrationLedger
  -> StartCurrentRuntime
```

### Current Runtime Spine

```text
UI / API
  -> SettingsService
  -> CurrentSettingsRepository
  -> SettingsSchemaV2Record
```

The two spines are deliberately separate. The migration spine may understand the historical source schema. The current runtime spine may not.

### Deployment / Cutover Constraint

This example assumes a controlled cutover: the old application version is stopped or otherwise prevented from accessing the settings store before the version-2 migration begins. The new application holds the migration/startup gate until validation and ledger completion succeed.

If the deployment environment cannot prevent old and new binaries from accessing the same store concurrently, that is an unresolved deployment/design constraint. It must be surfaced and resolved; it must not be hidden behind dual-schema business logic.

### Ownership

| Component | Responsibility | Explicit Non-Responsibility |
|---|---|---|
| `AppBootstrap` | Prevent the current runtime from starting until required migrations complete | Does not transform records or contain schema-version branches |
| `MigrationRunner` | Discover pending migrations, execute them in order, and coordinate checkpoints and recovery | Does not serve normal settings reads or writes |
| `V1ToV2SettingsMigration` | Decode version-1 records and deterministically transform them into version 2 | Is not imported by the settings service or current repository |
| `CurrentSchemaValidator` | Prove transformed records satisfy the current schema before completion is recorded | Does not accept version-1 records as valid current data |
| `MigrationLedger` | Record ordered migration completion only after validation succeeds | Does not make an incomplete migration appear complete |
| `SettingsService` | Implement current business behavior against version 2 | Does not detect, translate, or fall back to version 1 |
| `CurrentSettingsRepository` | Read and write version-2 records only | Does not dual-read or dual-write historical formats |

### Off-Spine Support

- A backup or snapshot mechanism protects the pre-migration state when the migration risk requires it.
- A quarantine path records malformed historical records that cannot be transformed automatically.
- Structured logs and metrics report migration progress and failure without becoming an alternate execution path.
- An operator recovery command may retry, restore, or resume the migration according to the approved recovery plan.

### Folder Mapping

```text
bootstrap/
  application-bootstrap.ts

migrations/
  migration-runner.ts
  migration-ledger.ts
  versions/
    v1-to-v2-settings-migration.ts
    v1-settings-record.ts

settings/
  current/
    settings-service.ts
    settings-repository.ts
    settings-schema-v2.ts
```

Historical schema types live under the migration-owned boundary. Their continued presence there supports ordered upgrades, fresh-install replay, recovery, or audit needs; it does not authorize current business code to depend on them.

### Completion And Failure Behavior

1. The runner checks the migration ledger and source schema version.
2. The migration reads version-1 records through its migration-owned decoder.
3. It deterministically writes version-2 records using a restart-safe strategy.
4. The current-schema validator verifies the migrated result.
5. Only after successful verification does the ledger record completion.
6. If transformation or validation fails, startup remains blocked and the documented restore, quarantine, retry, or operator-recovery path is used.
7. After completion, normal reads and writes travel only through the current runtime spine.

### Bad Practice

```text
SettingsService
  -> if record is version 1, translate it inline
  -> otherwise use version 2

CurrentSettingsRepository
  -> read version 1 or version 2
  -> write both formats for compatibility
```

This is bad because:

- historical data handling infects every current feature path,
- two schemas become competing authorities,
- failures can occur during arbitrary user requests rather than at a controlled boundary,
- migration completion is impossible to prove,
- compatibility branches become permanent and accumulate with each schema change,
- tests must preserve obsolete behavior instead of protecting the current design.

### Design Lesson

Preserving existing data does not require preserving an obsolete runtime contract. Transform the data at an explicit, owned, testable migration boundary; then keep the business path structurally clean and current-schema-only.

## Example 4: Schema Contraction With No Data Migration

### Situation

An application stores several gigabytes of JSON workspace records. The current stored documents contain a superset of attributes:

```json
{
  "workspaceId": "w-17",
  "displayName": "Research",
  "enabled": true,
  "obsoleteThemeHint": "warm",
  "deprecatedSortToken": "manual-v1"
}
```

The new application model removes `obsoleteThemeHint` and `deprecatedSortToken`. The normal JSON reader is version-agnostic, projects recognized fields into the current model, and safely ignores unknown attributes. The removed fields no longer influence behavior, no invariant depends on them, and no privacy, storage, or physical-schema requirement demands immediate deletion.

### Persisted-Data Transition Decision

| Question | Evidence |
|---|---|
| Can the current reader consume representative existing records? | Yes; direct-read tests load stored supersets through the normal reader without version checks or fallback branches |
| Are required semantics and invariants preserved? | Yes; all authoritative values remain present and the removed fields are behaviorally obsolete |
| Is the data disposable or cheaply rebuildable? | No, but rebuilding is unnecessary because direct use is correct |
| Does the physical store require modification? | No; JSON permits extra object attributes and the application does not require canonical byte-for-byte rewriting |
| What would bulk migration add? | I/O, duration, corruption exposure, recovery work, and rollout risk without a functional benefit |

Decision: `Directly Usable — No Migration`.

### Current Runtime Spine

```text
WorkspaceJsonFile
  -> CurrentWorkspaceReader
  -> CurrentWorkspaceModel
  -> WorkspaceService
```

`CurrentWorkspaceReader` has one general current-runtime contract: recognize current fields and ignore irrelevant extras. It does not inspect schema versions, branch on historical formats, dual-read, or translate old fields.

### Ownership And File Consequence

| Component | Responsibility | Explicit Non-Responsibility |
|---|---|---|
| `CurrentWorkspaceReader` | Project recognized JSON attributes into the current model | Does not contain a version-1 branch or migration transform |
| `CurrentWorkspaceModel` | Define the fields and invariants used by current behavior | Does not retain obsolete attributes for compatibility |
| `WorkspaceWriter` | Write the current representation on ordinary future updates | Does not scan and rewrite untouched files merely for cleanup |

No migration subsystem, ledger, startup gate, maintenance command, or bulk rewrite is added.

### Required Evidence

- Load representative real or production-shaped superset records through the normal reader.
- Prove current behavior and invariants use only the retained attributes.
- Prove removed attributes are not required for derived values, identity, authorization, ordering, or recovery.
- Confirm the storage/parser contract intentionally permits irrelevant extra attributes.
- Record any separate privacy, compliance, disk-cost, or canonicalization requirement; such a requirement could change the decision.

### Bad Practice

```text
ApplicationStartup
  -> scan several gigabytes of workspace JSON
  -> remove two ignored attributes from every record
  -> rewrite every file
  -> add checkpoints, rollback, recovery, and completion tracking
```

This is bad when no concrete requirement needs the rewrite. It converts a safe model contraction into a high-risk operational project, increases failure exposure, and creates migration machinery with no correctness benefit.

### Design Lesson

A stored representation does not need to be byte-for-byte identical to the current in-memory model. When the normal reader consumes the data correctly and required meaning is preserved, record the no-migration decision and its evidence instead of rewriting data for representational cleanliness.

## Example 5: CRUD Request Flow

### Situation

A user submits an order from a frontend.
The system validates the request, applies domain rules, persists the order, and returns the created result.

### Spine Inventory

| Spine ID | Scope | Attached At | Start | End | Governing Owner | Why It Matters |
| --- | --- | --- | --- | --- | --- | --- |
| DS-001 | `Primary End-to-End` | - | `Frontend` | `Database` | `OrderApplicationService` | Main request path for order creation |
| DS-002 | `Return-Event` | `DS-001 at OrderRepository` | `OrderRepository` | `Frontend` | `OrderApplicationService` | Main return path for response shaping |

### Primary Execution Spine

`Frontend -> OrderController -> OrderApplicationService -> Order -> OrderRepository -> Database`

### Return Spine

`OrderRepository -> OrderApplicationService -> Frontend`

### Main Domain Subject Nodes

| Node | Role | Ownership |
| --- | --- | --- |
| `OrderController` | request boundary | request parsing and transport handoff |
| `OrderApplicationService` | use-case owner | orchestration of order creation use case |
| `Order` | domain owner | invariants, business rules, state transitions |
| `OrderRepository` | persistence boundary | storage contract fulfillment |

### Off-Spine Concerns Around The Spine

| Off-Spine Concern | Serves Which Owner | Responsibility |
| --- | --- | --- |
| `AuthPolicy` | `OrderController` | request authorization |
| `RequestValidator` | `OrderController` | input validation |
| `AuditLogger` | `OrderApplicationService` | audit recording |
| `MetricsPublisher` | `OrderApplicationService` | metrics emission |
| `OrderResponseMapper` (optional) | `OrderController` or `OrderApplicationService` | output mapping when response shaping becomes non-trivial |

### Interface Boundary Mapping

| Interface | Subject Owned | Identity Shape | Note |
| --- | --- | --- | --- |
| `createOrder(customerId, orderDraft)` | `Order` | `customerId + orderDraft` | clear create boundary |
| `getOrder(orderId)` | `Order` | `orderId` | explicit order identity |

### Derived Subsystem / Folder / File Mapping

One valid conventional shared-layer projection:

```text
controllers/
  OrderController.ts
services/
  orders/
    OrderApplicationService.ts
domain/
  orders/
    Order.ts
persistence/
  repositories/
    OrderRepository.ts
  models/
    OrderRecord.ts
```

| Path | Owner | Responsibility |
| --- | --- | --- |
| `controllers/OrderController.ts` | request boundary | HTTP/API transport entry |
| `services/orders/OrderApplicationService.ts` | use-case owner | orchestration |
| `domain/orders/Order.ts` | domain owner | rules and invariants |
| `persistence/repositories/OrderRepository.ts` | persistence boundary | storage contract |
| `persistence/models/OrderRecord.ts` | persistence adapter | database-facing record/model |

Another valid feature-oriented projection:

```text
orders/
  OrderController.ts
  OrderApplicationService.ts
  Order.ts
  OrderRepository.ts
  OrderRecord.ts
```

This can also be good when the codebase is already feature-oriented and the folder still makes ownership readable.
If response mapping later becomes non-trivial, add an explicit `OrderResponseMapper` near the transport boundary rather than pushing that concern into the domain owner.

The point is not that one exact folder convention is always right.
The point is that the code layout should make the ownership and structural depth easy to read for that codebase.

### Why This Is Clean

- The request path is easy to draw.
- The domain aggregate owns business rules instead of helpers or repositories.
- The off-spine concerns help the main flow but do not replace it.
- The interfaces are subject-specific and identity-specific.

### Bad Practice To Avoid

`Frontend -> OrderController -> OrderService -> ValidationHelper -> PricingHelper -> PersistenceHelper -> Repository`

Why this degrades:

- helpers start owning real business behavior
- the main domain subject becomes hard to find
- ownership is fragmented across utility-style pieces
- the request path becomes harder to reason about

Flat folder shape that usually accompanies this smell:

```text
orders/
  OrderController.ts
  OrderService.ts
  ValidationHelper.ts
  PricingHelper.ts
  PersistenceHelper.ts
  Repository.ts
```

Why this folder shape also hurts:

- transport, orchestration, domain, and persistence boundaries are mixed together
- the next engineer cannot see the structural depth from the directory layout
- generic helpers accumulate because the folder no longer communicates boundaries
- it looks feature-grouped on paper, but the files themselves no longer reflect clear owned boundaries

## Example 6: Job Runtime With A Thin Facade And An Internal Worker Loop

### Situation

A client submits a job. The public `JobClient` surface stays thin. `JobRuntime` owns the job's lifecycle and event submission, and `JobWorker` owns the serialized event loop that consumes provider events and emits normalized job events back upward. Queues, dispatch, status, bootstrap, shutdown, and streaming serve that runtime instead of competing with it.

### Spine Inventory

| Spine ID | Scope | Attached At | Start | End | Governing Owner | Why It Matters |
| --- | --- | --- | --- | --- | --- | --- |
| DS-101 | `Primary End-to-End` | - | `API / Queue Input` | `Provider` | `JobRuntime` | main path from submission into runtime processing |
| DS-102 | `Return-Event` | `DS-101 at Provider` | `Provider Events` | `Stream / Callback Consumer` | `JobRuntime` | outward event and status visibility |
| DS-103 | `Bounded Local` | `DS-101 at JobWorker` | `Input Event Queue` | `Handled Event Or Follow-Up Event` | `JobWorker` | serialized worker loop that materially shapes runtime behavior |

### Spines

- Primary: `API -> JobClient -> JobRuntime -> JobInputQueue -> JobWorker -> WorkerEventDispatcher -> Event Handler -> Provider`
- Return/event, attached at `DS-101 at Provider`: `Provider Events -> Event Handler / Status Projection -> JobEventNotifier -> Stream / Callback -> Client`
- Bounded local, attached at `DS-101 at JobWorker`, parent owner `JobWorker`: `Input Event Queue -> JobWorker.run() -> WorkerEventDispatcher -> Event Handler -> Derived Event / Next Queue Item`

The bounded local spine is not a second architecture; it is the internal control flow of one owned node.

### Main Domain Subject Nodes

| Node | Role | Ownership |
| --- | --- | --- |
| `JobClient` | thin public facade | public entry convenience only; should not own runtime sequencing. A port at a real boundary, so not empty indirection (Principle 8) |
| `JobRuntime` | governing runtime owner | lifecycle, event submission, outward notifier wiring |
| `JobWorker` | bounded local owner | serialized worker loop and shutdown path |
| `WorkerEventDispatcher` | dispatch owner inside the worker flow | applies status projection and routes each event to a concrete handler |

### Off-Spine Concerns Around The Spine

| Off-Spine Concern | Serves Which Owner | Responsibility |
| --- | --- | --- |
| `JobInputQueue` | `JobWorker` | prioritized queue intake and delivery |
| `EventHandlerRegistry` | `WorkerEventDispatcher` | handler lookup by event type |
| `JobStatusProjector` | `JobRuntime` | runtime-visible status |
| `JobEventStore` | `JobWorker` | event history |
| `JobEventNotifier` | `JobRuntime` | outward event and status publishing |
| `JobBootstrapper`, `JobShutdown` | `JobWorker` | startup and cleanup sequencing |

### Derived Folder / File Mapping

```text
jobs/
  job-client.ts
  runtime/
    job-runtime.ts
    job-worker.ts
  events/
    job-events.ts
    job-input-queue.ts
    worker-event-dispatcher.ts
    job-event-notifier.ts
  handlers/
    event-handler-registry.ts
    provider-result-handler.ts
  status/
    job-status-projector.ts
  bootstrap/
    job-bootstrapper.ts
  shutdown/
    job-shutdown.ts
```

- `runtime/` keeps the governing owner and the loop owner together without hiding the distinction between them.
- `events/`, `handlers/`, `status/`, `bootstrap/`, and `shutdown/` are capability areas around the runtime: a new responsibility of one of those kinds should land there, not in a new ad hoc helper.
- The layout is a readable projection of ownership and depth, not one folder per spine step.

### Design Lesson

A real design can have several spines at once: a request spine, a return/event spine, and a bounded local loop. The first public class in the flow (`JobClient`) is not automatically the owner: a thin facade may forward to the governing owner (`JobRuntime`), and the loop owner (`JobWorker`) sits one level deeper.

### Bad Practice To Avoid

Generic coordinators on the main line:

`API -> RuntimeCompositionService -> SessionStore -> EventBridge -> SnapshotService -> ProviderClient`

- off-spine concerns sit on the main line instead of serving it, and there is no obvious main domain subject
- sequencing authority is blurred across generic coordination pieces
- the next engineer has to reconstruct the real flow from fragments

The flat folder that usually comes with it:

```text
jobs/
  JobClient.ts
  RuntimeService.ts
  QueueService.ts
  DispatchService.ts
  StatusService.ts
  StreamService.ts
  BootstrapService.ts
```

- facade, governing owner, loop owner, and off-spine concerns collapse into one directory
- generic `...Service` names blur authority, and queues, dispatch, and status start competing with the runtime
- the bounded worker loop becomes hard to see

## Example 7: Workflow With State Machine

### Situation

A workflow engine drives a multi-step approval process.
The overall business flow is still end to end, but one owner uses a state machine internally.

### Spine Inventory

| Spine ID | Scope | Attached At | Start | End | Governing Owner | Why It Matters |
| --- | --- | --- | --- | --- | --- | --- |
| DS-301 | `Primary End-to-End` | - | `API Request` | `Persistence + Notification Trigger` | `WorkflowInstanceService` | top-level business flow |
| DS-302 | `Bounded Local` | `DS-301 at WorkflowInstance` | `Current Workflow State` | `Next Workflow State` | `WorkflowInstance` | lifecycle transition logic |

### Primary Execution Spine

`API Request -> WorkflowController -> WorkflowInstanceService -> WorkflowInstance -> WorkflowRepository`

### Bounded Local Spine

Attached at `DS-301 at WorkflowInstance`, where the instance hands its current state and an event to the machine. Parent and governing owner: `WorkflowInstance`, which owns `WorkflowStateMachine`.

`Current State -> Transition Rule -> Next State -> Side-Effect Command`

### Main Domain Subject Nodes

| Node | Role | Ownership |
| --- | --- | --- |
| `WorkflowController` | request boundary | request parsing |
| `WorkflowInstanceService` | use-case owner | workflow orchestration |
| `WorkflowInstance` | domain owner | workflow data and invariants |
| `WorkflowStateMachine` | the state machine of `WorkflowInstance` (DS-302) | transition policy, for `WorkflowInstance` |
| `WorkflowRepository` | persistence boundary | state persistence |

### Off-Spine Concerns Around The Spine

| Off-Spine Concern | Serves Which Owner | Responsibility |
| --- | --- | --- |
| `NotificationAdapter` | `WorkflowInstanceService` | send notifications |
| `AuditTrailStore` | `WorkflowInstanceService` | audit persistence |

### Design Lesson

A state machine does not remove the need for a main spine.
It usually lives inside one owner and should be named as a bounded local spine when it materially shapes behavior.

### Bad Practice To Avoid

Spreading one workflow state machine across several generic services:

`WorkflowController -> WorkflowService -> TransitionHelper -> RuleRegistry -> ActionManager -> Repository`

Why this degrades:

- no single owner clearly owns transition policy
- state logic becomes distributed and harder to validate
- the state machine stops being a clear bounded local flow
- helper and registry structures quietly become business owners

## Example 8: Related Subjects Keep Separate Interfaces

### Situation

A system runs standalone jobs and pipelines. A pipeline coordinates several steps; each step runs as its own job, and the pipeline owns the higher-level orchestration and event multiplexing.

### Spines

- Primary: `API -> PipelineManager -> Pipeline -> step Jobs -> JobRuntime -> Provider`
- Return/event, attached at the primary spine's `step Jobs`: `step job events -> Pipeline multiplexes them into PipelineEvent -> Stream -> Client`

### Main Domain Subject Nodes

| Node | Role | Ownership |
| --- | --- | --- |
| `PipelineManager` | entry owner | pipeline creation and lookup |
| `Pipeline` | orchestration owner | pipeline lifecycle and step coordination |
| `Job` | step owner | one step's lifecycle |

### Interface Boundary Mapping

| Interface | Subject Owned | Identity Shape |
| --- | --- | --- |
| `startPipeline(pipelineId, definition)` | `Pipeline` | `pipelineId + definition` |
| `getPipelineStep(pipelineId, stepKey)` | step in a pipeline | `pipelineId + stepKey` |
| `getJobResumeConfig(jobId)` | standalone `Job` | `jobId` |
| `getPipelineResumeConfig(pipelineId)` | `Pipeline` | `pipelineId` |
| `getPipelineStepResumeConfig(pipelineId, stepKey)` | step in a pipeline | `pipelineId + stepKey` |

### Bad Practice To Avoid

A surface that started as `listRuns(filter)` and now returns standalone jobs, pipelines, and pipeline steps, with `getRun(runId)` and `getRunResumeConfig(runId)` beside it:

- the caller no longer knows what subject it is dealing with
- IDs and filters become ambiguous, and ownership drifts into mapping code and conditionals
- later logic grows around guessing which kind of run the caller meant

Better: split by subject (`listJobs(jobFilter)`, `listPipelines(pipelineFilter)`, `listPipelineSteps(pipelineId, stepFilter)`), or require an explicit compound selector (`listRuns({ subjectType, subjectFilter })`).

### Design Lesson

A pipeline and its steps are related, but they are not the same subject. Do not flatten a parent and its parts into one generic interface because it is convenient today.

## Example 9: Two Services That Need Each Other

Principles 8, 11 and 13.

### Situation

An online shop has a user service and an order service. Creating an order checks that the user exists and is active and reads the shipping address, so the order service needs the user service. Several needs seem to point back: deactivating a user must cancel the user's open orders; a user with an open order cannot be deleted; both sides read the user's credit limit.

### Read The Spine First

The main line is `Checkout -> OrderService -> UserService (active? address) -> OrderStore`: orders depend on users. Each need that points back is a different kind of need, with its own answer (Principle 11):

| Need that points back | What it really is | Answer |
| --- | --- | --- |
| Deactivating a user cancels the user's open orders | a reaction | `UserService` publishes `userDeactivated`; the composition root subscribes the order service. The user side knows nothing about orders. |
| Delete a user only when no order is open | a use case that needs both | `DeleteUserUseCase` asks the order service, then deletes through the user service. It owns the order of the steps. |
| The user service itself must refuse such a deletion, whoever calls it | a check the upstream owner enforces | `UserService` defines `OpenOrdersCheck { hasOpenOrders(userId) }`; the order side implements it. The modules stay one-way. |
| Both read the credit limit | shared data | A `CustomerAccount` owner that both depend on, or one owner if users and accounts turn out to be one concept. |

```ts
// server-composition.ts
const users = new UserService(userStore, userEvents);
const orders = new OrderService(orderStore, users);
userEvents.on("userDeactivated", (u) => orders.cancelOpenOrders(u.id)); // a reaction: a notification
const deleteUser = new DeleteUserUseCase(orders, users);                // a use case above both
```

### When Only Construction Order Is Left

Take the third row: `UserService` needs an `OpenOrdersCheck`, and the order service that implements it also needs `UserService`. Neither drives the other's sequence, so the cycle only fixes the order of construction. Two answers are fine (Principle 13):

- connect after construction: `users.setOpenOrdersCheck(orders)` in the composition root, before any request is served, with `UserService.delete` throwing when the check is unset;
- or a narrow implementation built from what exists first, such as one that reads the order store, passed to `UserService` in its constructor.

Neither is required, and a reviewer does not swap one for the other. The setter is a problem only if something can call `delete` before it is set and get no answer, or quietly do nothing, for example `this.check?.hasOpenOrders(id) ?? false`.

### Bad Shape

`UserService.deactivate` calls `orders.cancelOpenOrders(id)`, and while cancelling, the order service calls back `users.recordCancellation(...)`. Each drives part of the other's sequence, so retries, failures and a half-finished cancellation have no single owner. That cycle tangles ownership. A setter or a port only hides it; the fix is one of the answers above, here the reaction or a use case that owns the whole sequence.

### Design Lesson

A need that points back against the spine is a question, not a verdict. Name what the need is, and the answer usually removes the cycle. Only a cycle that fixes construction order is left to wiring, and there several choices are fine.

## Example 10: Owners Wired In One Composition Root

Principle 13.

### Situation

A server manages tasks and the runs that work on them. Closing a task must stop its runs, and archiving a run must be refused while a run it started is still working. So `TaskService` needs `RunControl`, and `ArchiveGuard` needs `ChildRunTree` and `RunControl`. The task side and the run side are separate subsystems, each with its own startup code.

### Good Shape

The startup code is the one composition root. It creates the owners in order and passes each one what it needs:

```ts
// server-composition.ts
const config = loadConfig();                               // read-only, fixed before startup
const taskStore = new TaskStore(config.dataDir);
const childRunTree = new ChildRunTree(taskStore);
const runRegistry = new RunRegistry();
const runControl = new RunControl(runRegistry);
const taskService = new TaskService(taskStore, runControl);
const archiveGuard = new ArchiveGuard(childRunTree, runControl);
startHttpServer({ taskService, archiveGuard });
```

```ts
// task-service.ts
class TaskService {
  constructor(private readonly store: TaskStore, private readonly runs: RunControl) {}
  close(task: TaskId) { /* … */ this.runs.stopForTaskClosure(task); }
}
```

A test builds the owner with fakes, without touching any global:

```ts
const runs = new FakeRunControl();
new TaskService(new InMemoryTaskStore(), runs).close(taskId);
expect(runs.stopped).toEqual([taskId]);
```

- `TaskService`'s constructor shows that closing a task depends on run control; the spine `Close action -> TaskService -> RunControl -> Run` reads the same in the design and in the code.
- The order in which owners exist is the order of the lines in `server-composition.ts`. If `RunControl` ever needed `TaskService` too, that cycle would show up here as code that cannot be written, and Principle 11 says how to choose (Example 9).

### Bad Shape

Each subsystem publishes its owner in a module-level slot, and callers look it up when they need it:

```ts
// run-control.ts
let current: RunControl | null = null;
export const bindRunControl = (control: RunControl) => { current = control; };
export const findRunControl = () => current;

// task-composition.ts — "the task side is composed before the run services"
const taskService = new TaskService(taskStore, {
  stop: (task) => findRunControl()?.stopForTaskClosure(task) ?? null,
});

// archive-guard.ts
const working = (findChildRunTree()?.openChildrenOf(run) ?? [])
  .filter((child) => findRunControl()?.status(child) === "running");
```

Why this degrades:

- The problem: the startup order lives in a comment, and until `bindRunControl` runs, closing a task does not stop its runs and archiving is allowed, with no error. The missing owner decides the behavior (Principle 8), and a wiring mistake shows up only on a later request.
- Costs on top: `TaskService` and `ArchiveGuard` do not show what they depend on (the run-control dependency is visible only inside a closure and a filter), and tests call `bindRunControl(fake)` and must remember to unbind, so one test's fake can leak into the next.
- Each new feature tends to add another `bind…`/`find…` pair, because that is how the code around it is reached. A design that lists such a binding as a facade, without the reasons Principle 13's conditions need, hides all of this.

### When The Decision Would Change

- **Read-only values fixed before startup.** Configuration, a logger, or a clock may be read process-wide: they hold no state the product changes and need no order beyond "before startup".
- **A framework that creates the objects.** When a framework instantiates handlers itself and offers only a global container, read the container in one adapter at the framework's edge and pass what it returns into the owners. The owners still receive their collaborators.
- **A recorded reason.** A lookup or a collaborator connected after construction is acceptable when startup order guarantees nothing uses it before it is set, a missing one fails loudly, and it hides no loop that tangles ownership (for example a callback a third-party library invokes without context). The design records it as a fired Hidden dependency trigger with that reason when the choice is not obvious. Example 11 shows a setter judged this way.

### Design Lesson

How an owner gets its collaborators is part of the design, not an implementation detail. Passing them in from one composition root keeps the dependencies and the startup order visible, makes a missing owner fail at startup, and lets tests build the owner directly.

## Example 11: A Justified Deviation And A Rejected Over-Application

The Approach: Data And Spine First, Practices In Context; Principles 8, 12 and 13.

### A Justified Deviation

- **Situation:** a change adds a run status badge. The run store already has `getRun(runId)`, which returns one-off, scheduled and batch runs alike. Principle 12 prefers subject-specific methods.
- **The design records:** "Kept `getRun(runId)`. Run IDs are unique across kinds, and every caller (status badge, list view, archive) treats all kinds the same; none branches on the kind. Three subject-specific methods would have identical bodies."
- **The review:** the reviewer checks the reason against the callers and finds none that guesses the subject. The check passes as `Pass — deviation recorded, reason holds`.
- **When the decision would change:** a caller that branches on the run's kind, or a kind whose ID can collide, is the problem Principle 12 exists to prevent; then the split is needed.

### A Rejected Over-Application

- **Situation:** the Task service emits "entries changed". The run view listens, so the composition root creates both owners and then registers the view's listener on the service: `taskService.onEntriesChanged(view.refresh)`.
- **The proposed finding:** "Late binding. Add a `TaskChangeNotifierPort`, split the service, and pass the listener through a constructor (Principle 13)."
- **Why it is not a finding:** the wiring is visible in the composition root, and the service behaves the same with or without a listener; it waits on no result. The finding names no bug, cycle or hidden dependency, only a structure the reviewer prefers. It is not a suggestion either: the port it asks for would have one implementation, only forward to the service, and solve no problem, so it meets conditions (a)–(c) of Principle 8's empty indirection check. A design that added it would fail review.

### Design Lesson

Judge a shape by what can actually go wrong, not by its likeness to a practice's wording. A recorded reason that holds passes. Added structure that solves nothing is a defect of its own, and Principle 8's empty indirection check says when it fails review: one implementation, it only forwards, and it solves no problem you can name. Case 8 shows a port that looked empty and was not.

## Example 12: Use Cases, Ownership Descriptions, The Overlap Check And The Walk

Principles 5, 6, 7, 10, 18 and 19. A small change worked through every step, to show what each record looks like when it is filled in.

### Situation

A library system lends books. Members borrow at the desk; `LoanPolicy` computes due dates; a nightly `OverdueScheduler` reminds members of overdue loans; members can place holds on books others have borrowed. The new requirement: a member can renew a loan from the phone app. A renewal extends the due date, unless another member has a hold on the book. The member sees the new due date, or why the renewal was refused.

### Use Cases

| UC | Actor / trigger → outcome | Status |
| --- | --- | --- |
| UC-1 | Member taps Renew → sees the new due date; refused with the reason when another member holds the book | `New` |
| UC-2 | Nightly run → members with overdue loans get a reminder | `Passing through`: it reads due dates, which renewals now change |
| UC-3 | Member borrows at the desk → loan with a due date; refused when another member holds the book | `Passing through`: its hold check is in the area |

### Spines

| Spine | Kind | UC | Attached at | Start | End | Governing owner |
| --- | --- | --- | --- | --- | --- | --- |
| DS-1 | Primary | UC-1 | - | Renew button | Result shown | `LoanService` |
| DS-2 | Return/event | UC-1 | `DS-1 at LoanService` | `LoanService` result | Renew button | `LoanService` |
| DS-3 | Primary | UC-2 | - | Nightly timer | Reminder sent | `OverdueScheduler` |
| DS-4 | Primary | UC-3 | - | Desk checkout | Loan saved | `LoanService` |

`DS-1`: Member asks to renew (RenewButton, `app/RenewButton.tsx`, planned) → Renewal requested (LoanApi, `api/loan-api.ts:40`) → Renewal decided (LoanService, `loans/loan-service.ts:15`) → Hold checked (HoldQueue, `holds/hold-queue.ts:40`) → Due date computed (LoanPolicy, `loans/loan-policy.ts:12`) → Loan saved (LoanRepository, `loans/loan-repository.ts:22`).

**Area:** the files on DS-1 to DS-4, plus `desk/desk-checkout.ts` and `loans/overdue-scheduler.ts`.

### Ownership Descriptions (two of the blocks)

```text
loans/loan-policy.ts (existing)
- Decides: loan period per item type and member type (dueDate, l.12–30)
- Holds or writes: none (checked: no fields, no storage)
- Creates: none
- Starts: none
- Publishes to: none
- Used by: UC-3 DS-4 step "due date computed"; UC-1 DS-1 (planned)
- Does not own: whether a loan may be made or renewed (LoanService), holds (HoldQueue)

desk/desk-checkout.ts (existing, modified)
- Now:   Decides: whether a book on hold may be lent (l.77, its own query of the holds table)
- After: Decides: nothing about holds; reads HoldQueue.hasWaitingHold
```

### Existing-Owner Search (before creating anything)

| Planned item | Search terms | Places | Existing holders found |
| --- | --- | --- | --- |
| a renewal's new due date | `due`, `dueDate`, `loan period`, `return by` | all packages | `loans/loan-policy.ts:12` |
| "another member holds the book" | `hold`, `reserve`, `waitlist`, `queue` | all packages | `holds/hold-queue.ts:40`, `desk/desk-checkout.ts:77` |

The first draft had planned a `RenewalService` computing "today + 14 days" and querying the holds table itself. The search found both rules already owned.

### Overlap Check

Pass 1:

| Item | Owners (lines) | Verdict | Reason or owner chosen | What changes |
| --- | --- | --- | --- | --- |
| due date | `RenewalService` (planned), `LoanPolicy` (l.12) | one owner | same value from the same inputs; a change to the loan period would need both edited → `LoanPolicy` | renewal calls `LoanPolicy.dueDate` |
| book held by another member | `RenewalService` (planned), `HoldQueue` (l.40), `DeskCheckout` (l.77) | one owner | three copies of one rule; a change to it ("holds expire after 3 days") needs all three → `HoldQueue` | desk checkout reads `HoldQueue`; its own query is removed |
| renewal notice and overdue reminder | `LoanService` (planned notice), `OverdueScheduler` (l.22) | separate owners | different trigger and consequence: the reminder is decided by a nightly comparison with the due date (l.22), the notice once by the member's action; "remind two days before the due date" would change only the scheduler | — |

A rejected reason, for contrast: "the notice and the reminder are on different screens". That says where they show, not why they change, so it is not a reason.

Pass 2: what is left in `RenewalService` is the sequence check hold → compute date → save → publish, and `LoanService` already owns the loan's lifecycle (borrow, return). The two would change for one reason, so they are one owner: renewal becomes a step of `LoanService`, and `RenewalService` is not created. Pass 3 finds nothing new.

### The Walk Before Handoff

- **UC-1, refused:** `HoldQueue` says held → `LoanService` returns `refused: held_by_other_member` → DS-2 → … The walk found that `LoanApi` mapped every refusal to a generic error, so the member could not see why. Fixed: `LoanApi` passes the refusal reason.
- **UC-2, passing through:** `OverdueScheduler` reads the due date from `LoanRepository`, so a renewed loan is not reminded early. There is no second copy of the due date.
- **Dependencies:** `LoanService → HoldQueue` is new and is used by DS-1's "hold checked" step; `DeskCheckout → HoldQueue` is used by DS-4. No edge without a spine step.

### Change Inventory

| File | Change | Owns after the change | Replaced by |
| --- | --- | --- | --- |
| `app/RenewButton.tsx` | Add | the Renew action and its result display | — |
| `api/loan-api.ts` | Modify | the renew endpoint, which passes the refusal reason | — |
| `loans/loan-service.ts` | Modify | the loan lifecycle, renewal included | — |
| `loans/loan-policy.ts` | Keep | the due-date rule | — |
| `holds/hold-queue.ts` | Keep | "has a waiting hold" | — |
| `desk/desk-checkout.ts` | Modify | the desk sequence; its own hold query is removed | `HoldQueue.hasWaitingHold` |
| `loans/overdue-scheduler.ts` | Keep | reminder timing | — |

### Design Lesson

Two of the three overlaps were new code planned beside existing owners, and only the search found them. One of them was an old copy (the desk's own hold query) that the change could now remove. The one "separate owners" verdict stands because it cites what differs in the code and names a requirement change that touches only one side. The walk found a gap that no overlap check would: a refusal that never reached the member.

## Common Bad-Practice Patterns

### 1. A Use Case Left Off The List

Bad shape:

- the design covers the main path of a long requirement, but a side path (a refusal, a notice, a status shown elsewhere) or a passing-through flow has no spine

Why it hurts:

- the decision on the side path is made later, in implementation, often twice
- a passing-through flow breaks without anyone having looked at it

Better direction:

- list every use case with its status, side paths and passing-through flows included, and give each its spines (Principle 5)

### 2. Fragmented Coordinator Chain

Bad shape:

- many coordination-style services sit on the main line
- no obvious main domain owner advances the flow

Typical symptoms:

- `CompositionService`
- `Bridge`
- `SessionStore`
- `Resolver`
- `Dispatcher`

Why it hurts:

- the spine is hidden
- off-spine concerns compete with the main flow
- debugging and change analysis become expensive

Better direction:

- restore a readable spine
- attach off-spine concerns to clear owners on that spine

### 3. Hidden Local Loop

Bad shape:

- a runtime loop, worker cycle, or state machine materially shapes behavior
- but the design never names it

Why it hurts:

- important behavior is invisible in the design
- validation scope becomes incomplete
- internal authority and sequencing stay unclear

Better direction:

- name it as a bounded local spine
- state where it is attached and its parent owner
- explain why it matters

### 4. Overloaded Main-Line Node

Bad shape:

- one main-line node keeps every concern because it is “central”

Why it hurts:

- the node becomes a god-object
- off-spine responsibilities stop being explicit
- the design looks spine-first on paper but is not truly decomposed

Better direction:

- keep the node as the owner of core sequencing
- split off-spine concerns around it under clear ownership

### 5. Mistaking A Thin Facade For The Governing Owner

Bad shape:

- the first public class in the call chain is treated as the true owner even though it mostly forwards

Why it hurts:

- ownership appears simpler than it really is
- runtime control or lifecycle authority gets hidden
- later off-spine concerns get attached to the wrong boundary

Better direction:

- name the thin facade explicitly; a public entry facade is a port at a real boundary, not empty indirection (Principle 8)
- name the deeper governing owner explicitly
- if a bounded local loop exists below that, name it too

### 6. A New Owner Created Without Searching For The Existing One

Bad shape:

- a new helper, store, service or rule for work or a fact the code already has an owner for: an established subsystem for that kind of job, or a holder of the same fact under another name
- the design's reuse check says "new X for a new fact" without listing what was searched

Typical symptoms:

- a new feature-named holder (`renewalDueDate()`, `mobileSettingsStore`) beside an existing general one
- "none found", with no search terms or places

Why it hurts:

- two holders of one fact drift apart, and users see two answers
- the old holder never gets the change, because nobody knows it is related
- responsibilities scatter, existing subsystem boundaries weaken, and the next engineer stops knowing where that kind of logic belongs

Better direction:

- before creating an owner, search by what the item is and by its category of work, in every package (Principle 7)
- record the terms and the places; reuse or extend the owner found when the fit is natural, or record why it cannot serve (Principle 10)
- create a new owner only when the current system truly lacks the right one

### 7. "Different Reasons" Without Evidence

Bad shape:

- two owners of what looks like one rule are kept apart with "different layer", "different screen", "mirrors X", "as today" or "similar but separate"

Why it hurts:

- the copies drift on the next change to the rule
- the verdict reads like an analysis, so a reviewer passes it

Better direction:

- for each owner, cite the line that shows a different input, rule, subject or consequence
- name one requirement change that would touch one owner and not the other
- without both, it is one owner (Principle 10)

### 8. Generalist Boundary

Bad shape:

- one API/query/command/service method tries to serve several subjects
- one generic ID or selector is used to guess the subject

Typical symptoms:

- `getThing(id)`
- `listThings(filter)`
- `resolveContext(id)`

Why it hurts:

- weak naming
- mixed ownership
- branching logic grows over time
- identity meaning becomes unstable

Better direction:

- split by subject
- or require an explicit compound identity shape

### 9. Flat Mixed-Layer Folder

Bad shape:

- one folder contains transport entrypoints, application sequencing, domain owners, persistence adapters, and generic utilities together

Why it hurts:

- structural depth disappears from the code layout
- folder names stop helping the reader reason about ownership
- later off-spine concerns pile up in the same directory because there is no visible boundary

Better direction:

- let folder structure reflect real architectural boundaries
- keep different structural depths in different folders when that makes ownership readable; the codebase's existing layout is the default unless it hides ownership (Principle 15)
- do this with judgment, not by mechanically copying every flow step into its own directory
- treat file placement as a readable projection of the spine and ownership model

### 10. A Design Handed Off Unwalked

Bad shape:

- the designer relies on the reviewer to find the gaps
- the overlap check says "one owner", but the file mapping still places the item in two files
- the mapping has dependencies that no spine uses

Why it hurts:

- each gap costs a review round, and some pass review
- the reviewer, reading the design's own account, inherits its blind spots

Better direction:

- before handoff, walk every use case, errors and refusals included, through the target spines; check that each dependency serves a spine step and that the change inventory covers the area (Principle 19)
- the reviewer is the second check, with its own reading of the code, not the first

## Case Studies

Real design mistakes and their fixes, written without the project they came from: the situation, the mistake, the better design, and the lesson.

### Case 1: Claims About The Code Taken On Trust

Principle 1.

- **Situation:** two designs justified their shape with statements about existing code.
- **The mistake:** one counted "14 readers" of a port method; it had exactly one. The inflated count kept a second method beside the new one, and a dead field. The other said a new idle shutdown "mirrors" an existing one, but it used the user's Stop, which interrupts work in progress.
- **The better design:** the new method replaces the old one on the port, its one reader moves, and the dead field is removed. The idle shutdown happens only when every worker has finished its current item, reusing the existing quiet rule.
- **The lesson:** a count and a "mirrors" are claims; checked against the cited code, rule by rule, both fell apart.
- **Notice it by:** "mirrors", "as today", "the compiler enforces", a count with no source; a module called production code without listing its importers; "unchanged" for a merge of copies that were never compared line by line; "unrecoverable" or "the layout matches" without opening the existing files or asking how they were made.

### Case 2: One Entry Form Traced, Another Left Open

Principle 1.

- **Situation:** a transfer API has two entry forms: create a new shipment for an address, or move an existing shipment by its ID. A change adds partner warehouses.
- **The mistake:** partner support was designed for the first form only. Given the ID of a shipment held at a partner warehouse, the second form would have tried to move it across systems.
- **The better design:** each entry form traced; the existing-shipment form refuses a partner-held shipment with an explicit error before it resolves the shipment.
- **The lesson:** a path traced for one form says nothing about another; the untraced form is the one that fails in use.
- **Notice it by:** one example standing for every entry form of a tool or API, or one kind ("a shipment") standing for several.

### Case 3: The Layers Above Built Before The Data

Principle 3.

- **Situation:** jobs started by another job had to outlive the job that started them. Which job started what, and who may notify whom, was stored in a tree owned by the starting job, and the views read that tree.
- **The mistake:** the design started from spines and owners and left the stored shape to follow from them; the user had to stop it and ask for the data model first. Designed and validated then, the model stored the relationship on each task and on the started job, and the stored tree went away. But the shape the backend sent to the views was not held as part of the contract: each review finding was fixed by changing what the backend sent and what the client did, until more than a hundred client files had changed while nothing the user saw had.
- **The better design:** the stored records and the view payloads written first, walked through every flow (start, notify, close, restart) with a JSON example per case, and checked against every stored message; the views keep their shapes, built from the new records.
- **The lesson:** the data decides the layers above it. Fixed last, it is fixed by bending them, and a shape another component receives is as much part of the contract as a stored file.
- **Notice it by:** spines and files drafted before any record or payload is written down; review rounds that each change a payload; client changes with no change the user sees.

### Case 4: One Sequence, Two Owners

Principles 5 and 8.

- **Situation:** a shop forwards an order to a partner's warehouse on another system. A partner registry knows each partner's endpoint; an order engine validates orders, assigns their IDs, and keeps the outbox.
- **The mistake:** checkout gets the endpoint from the registry, then calls `engine.forwardToPartner(order, transmit)`. The engine validates the order, assigns its ID, calls `transmit`, which goes back into the registry and the channel, and then commits the outbox. The spine's owner read "checkout + registry". Every dependency pointed the right way, and a second review passed it.

  ```text
  ❌ checkout → partners.endpointFor → engine.forwardToPartner(order, transmit)
                                         └─ transmit() → partners → channel
                                      → engine commits the outbox
  ```

- **The better design:** checkout's order forwarding owns the sequence and calls each mechanism itself.

  ```text
  ✅ checkout: partner.accepts → engine.prepareForward → partners.deliver → engine.commitForwarded
  ```

- **The lesson:** with the callback, refusal, timeout, and partial failure had no single owner, and the next retry or queueing rule would have landed on whichever side someone touched first.
- **Notice it by:** a function passed to one mechanism so it can reach another collaborator; an owner written "A + B". A chain of many coordinators with no main owner is a different mistake ([Common Bad-Practice Pattern 2](#2-fragmented-coordinator-chain)).

### Case 5: One Rule Applied By Several Callers

Principle 8.

- **Situation:** after startup migrations run, a runner reports which capabilities are ready. Two startup hosts and a manual-retry path each have to apply that answer.
- **The mistake:** each of the three callers read the answer and set each capability itself: three copies of one sequence. The "pending" state before the runner answers was left to each consumer's default.
- **The better design:** one owner, `applyCapabilityReadiness(readiness)` with `markCapabilitiesPending()`, called by all three paths, and the pending state set explicitly right after the schema check.
- **The lesson:** copies of one sequence drift. The next capability lands in one caller and not the others, and the state before the answer depends on which default each consumer has.
- **Notice it by:** "the same shape in each host", "each caller configures …", and a state that exists only because nothing set it yet.

### Case 6: Behavior By Absence

Principle 8.

- **Situation:** cancelling an order must stop tracking its shipment at a partner warehouse.
- **The mistake:** the design reached that outcome because the release lookup found no local carrier for the shipment (`NO_CARRIER`), which then counted as "released".
- **The better design:** an explicit result (`held_by_partner`) where shipments are released: no release is invoked, the message says what happened, and it is the hook for a later "cancel at the partner".
- **The lesson:** a behavior reached through a failed lookup works by accident and breaks silently when the lookup changes.
- **Notice it by:** "finds no X, so …", "counts as".

### Case 7: One Word, Two Meanings

Principle 9.

- **Situation:** an app that connects to several stores grew over several changes, each of which named its things locally.
- **The mistake:** a new stored field `storeId` held a partner's tenant ID, while `storeId` already named a client-side store profile, and one screen carried both. A query named for "open" stores also returned closed ones. The word for a partner store was already an existing contract's word for a franchise outlet. Each name looked natural in its own file, and the reviews passed them.
- **The better design:** the ID named for what it identifies, the same name in code, storage, wire, and API; the list named for what it returns; one word per meaning in the project's glossary, with the second meanings renamed away in the same change.
- **The lesson:** a name is right only against its other uses in the system, not against its own file.
- **Notice it by:** an identifier whose meaning depends on the file it is in; "X, also called Y"; a list or tool whose name says less or more than it returns.

### Case 8: A Port Where A Setter Would Have Served

Principles 8, 11 and 13.

- **Situation:** run services need two things from the task side: whether a run's task entry is open, and to mark the run's task changed when the run's status changes. The task service also needs run control, which needs the run services: a cycle that only fixes construction order.
- **What happened:** the design declined a setter as a "late binding" and gave the run services a two-method port, built in the composition root from the task records and the task change marks, both created before the run services. The review approved it, citing the principle. No run could ask before startup completed, so a setter that throws when unset would have served as well.
- **Why the port still passes:** it does not only forward. `isOpen` reads the task records; `statusChanged` finds the run's task in them and marks it changed in a second owner. Doing nothing for a run without a task is correct only when that is a supported state, and then it belongs in an explicit branch; if every run must have a task, a missing one should throw. Several run services take the combined capability as one dependency, so removing the port would push the combining into each of them: churn that fixes no bug.
- **What the principle really caught in the same change:** silent fallbacks (a task closure that skipped stopping its runs when an owner was not wired yet), a second startup path that quietly gave workers a different message, and a cycle in which runs called the hand-off owners that need the runs.
- **The lesson:** both the setter and the port were fine. The effort belonged on the problems that could go wrong.
- **Notice it by:** a design decision or finding that cites a principle's wording ("late binding") but names nothing that can go wrong.

### Case 9: A Required Collaborator Made Optional For Tests

Principle 13.

- **Situation:** a new job tree lists each job's children through a reader of each job's workers. The startup code always passes the reader.
- **The mistake:** the constructor made the reader optional so tests could leave it out, and the code skipped it when absent. Two more new owners had optional members for the same reason. Had one been missing, children would have vanished from every view and list, a refusal would have been skipped, or a reply address dropped, all without an error.

  ```ts
  ❌ constructor(source: JobSource, reader: () => WorkersReader | null = () => null)
     … this.reader()?.workersOf(job) ?? []
  ✅ constructor(source: JobSource, reader: WorkersReader)   // a test passes a fake reader
  ```

- **The lesson:** an optional parameter says the owner works without it. When it does not, a wiring mistake shows up as missing data instead of an error.
- **Notice it by:** `dep?`, `Partial<Pick<…>>`, or a default that returns nothing, on a collaborator every production construction supplies. An optional collaborator is right when the product runs without it, such as a notification listener, and the code handles that on purpose: an explicit branch, or a no-op passed in.

### Case 10: A Reader Of Derived Data Left Out

Principle 14.

- **Situation:** a shared calendar stores invitations between local and external participants in each calendar's stored view.
- **The mistake:** the design's table of code that reads the changed structure left out the stored-state validators, which still required both participants to be local. After a restart, the validators dropped the stored invitations and replies were refused. End-to-end testing found it; design and architecture review had not.
- **The better design:** a row for the validators in that table; they check participants against the store's participant set, which has one owner.
- **The lesson:** code that reads what is derived from a structure (views, participant sets, validators, streams) breaks as surely as code that reads it directly.
- **Notice it by:** an inventory that lists only the direct readers of a changed structure, or only the server side of a changed rule. User-visible text that states the rule is a consumer too, and so is the code that matches an error code to a message; a new field or mark with no named reader is a sign of the same gap.

### Case 11: One Picture, Two Builders

Principle 14.

- **Situation:** a parent order shows its sub-orders under it: on its order page, in the order list, in an export query, and in the mobile layout.
- **The mistake:** each place built the sub-order rows itself, and the copies drifted three times. The export left out the sub-orders' statuses; bundle and subscription lists showed no sub-orders; the order page and the list placed, named and badged the same sub-orders in separate code, so a row could move or change its name when the order was opened.
- **The better design:** one builder takes the sub-orders' identities and statuses and returns the rows. The order page feeds it from the loaded order, the list from its poll, and every place shows what it returns.

  ```text
  ❌ order page → its own rows          list poll → rows rebuilt by the list
  ✅ order page ─┐
      list poll ─┴→ subOrderRows(identities, statuses) → order page, list, mobile
  ```

- **The lesson:** a picture shown in several places is one derived fact. Every second builder is a place the next change must remember.
- **Notice it by:** the same rows, names or statuses composed in two places: a detail page and a list, desktop and mobile, a server query and a stream snapshot.

### Case 12: A Cycle From A Misplaced Port

Principles 10 and 11.

- **Situation:** subscriptions place orders and read the order history, so the subscription module depends on the order-history module. A change lets users delete orders, and order history must refuse to delete an order that a subscription still owns.
- **The mistake:** the port that answers "does a subscription own this order" was declared in the subscription module, beside the class that implements it, so order history imported the subscription module to use it. Order history also imported the subscription context type from the subscription module's models file, which only re-exported it from the shared contracts package. A second port in another module answered the same question for the order list. The design listed each edge as allowed; the modules now depended on each other. The first fix proposed copied the types into order history: the cycle was gone, but each type had two owners.
- **The better design:** each piece moved to its owner. Order history asks the question, so it declares the port, and the subscription module implements it. The context type is imported from the contracts package that owns it. One port answers the question for both readers. Subscriptions still depend on order history, the edge their spine needs, and no edge points back.

  ```text
  ❌ order-history → subscriptions (port, re-exported type) → order-history
  ✅ subscriptions → order-history (declares OrderOwnershipCheck) ; both → contracts
  ```

- **The lesson:** none of the backward edges was a real need. Each came from a piece in the module that implemented or re-exported it instead of the module that owned it. Moving the piece removed the cycle; reversing edges or copying types would have hidden it.
- **Notice it by:** a port imported from the module that implements it; a type imported from a module that does not declare it; two ports for one question; a cycle found one edge at a time, round after round, where building the module graph once would have shown it.

## How To Use These Examples

- Start from the example whose shape is closest to the current task.
- For any change with more than one use case or a new owner, follow Example 12's records: use cases with status, spines per use case, ownership descriptions, the existing-owner search, the overlap check, the walk, and the change inventory.
- Check a design against the Common Bad-Practice Patterns before handoff; Patterns 1, 6, 7 and 10 are the ones a design's own author most often misses.
- Read the case studies when a design touches the same shape: a claim about existing code, several kinds or entry forms, a stored record or payload the change adds or changes, a sequence across components, a rule applied by several callers, a decision by absence, a name used in several places, a port or setter chosen to break a cycle, a collaborator optional only for tests, a reader of derived data, a picture shown in several places, or a cycle between modules.
- Reuse the reasoning style, not the exact names.
- The practices these examples illustrate live in [design-principles.md](design-principles.md), in the order of the design path: use cases and reachable premises (Principles 1, 2), the data contract first and persisted-data decisions (3, 4), spines for each use case (5), explicit ownership and named facades (6), off-spine concerns and the existing-owner search (7), one owner per sequence and no empty layers (8), one vocabulary (9), one owner per fact through the overlap check (10), two owners that need each other (11), singular interfaces (12), visible dependencies wired in one composition root (13), file placement after the design story (15), a spine-first design document (18), the walk before handoff (19), and choosing practices by context (The Approach: Data And Spine First, Practices In Context).
- Judge a finding outside a ticket's scope with [ticket-scope.md](ticket-scope.md#common-situations).
