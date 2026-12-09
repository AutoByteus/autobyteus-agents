# Investigation Notes

Write this artifact to `investigation-notes.md` in the assigned task workspace.
Keep evidence, sources, observations, and unknowns here rather than overloading the requirements document.

## Investigation Meta

- Package identifier:
- Request / ticket:
- Workspace root:
- Repository mode: `Git` / `Non-Git`
- Task worktree / branch:
- Resolved base remote / branch / revision (`N/A` for non-git):
- Finalization target remote / branch (`N/A` for non-git):
- Bootstrap result:
- Bootstrap blocker:
- Current solution revision ID: `SR-*` / `N/A`
- Authorities read (requirements reading gate; file and date): `references/requirements-engineering.md`
- Investigation status:

## Initial Request And Clarifications

- Original request:
- Clarifications received:
- User-supplied facts and constraints:
- Initial ambiguity:

## Product And Domain Understanding

- Product area:
- Affected actors or systems:
- Existing user or operational purpose:
- Relevant terminology:

## Source Log

| Date | Source Type (`Code`/`Doc`/`Runtime`/`Data`/`Contract`/`Web`/`User`/`Command`/`Other`) | Exact Source / Command / Query | Why Consulted | Relevant Finding | Follow-Up |
| --- | --- | --- | --- | --- | --- |
| YYYY-MM-DD |  |  |  |  |  |

## Existing Use Cases And Supported Product Paths

Use the use cases' stable `UC-*` IDs and supported product or contract evidence.
A use case may be user, system, operational, or contract driven. This section records the
current product-level behavior path and lifecycle: the supported trigger or
governing event, observable sequence, and outcome. Technical caller/component
paths may be recorded in `Relevant Codebase And Technical Facts` as evidence;
Solution Designer records the target production paths in `design-spec.md`'s Use Cases And Production Paths after requirements approval.

| UC ID | Kind | Supported Trigger Or Governing Contract | Current Supported Product Behavior Path / Lifecycle | Current Outcome / Invariants | Evidence | Confidence / Unknown |
| --- | --- | --- | --- | --- | --- | --- |
| UC-001 |  |  |  |  |  |  |

Record `No current supported behavior` for genuinely new behavior. Do not
treat synthetic tests, direct internal calls, manual file manipulation, or
corruption as a supported product path unless an explicit operational or
governing contract makes them relevant. If a scenario is technically possible
but not supported, record that classification and why it is excluded rather
than promoting it into a requirement.

## Relevant Codebase And Technical Facts

| Path / Component / Contract | Current Responsibility Or Behavior | Requirement Implication | Architecture Question / Design Implication |
| --- | --- | --- | --- |
|  |  |  |  |

## Structural And Payload Surface Inventory

Use this factual inventory as input to architecture design and its later
size/risk classification. Keep target architecture decisions in the design spec.

### Payload Or Content Surfaces

- Files, records, documents, catalogs, fixtures, or generated payloads:
- Existing readers, writers, or contracts that consume them:
- Evidence paths:

### Structural Surfaces

- Runtime modules, shared interfaces, routes, APIs, persistence boundaries,
  security/concurrency controls, deployment configuration, or ownership
  boundaries:
- Existing structural surfaces that can support the approved behavior:
- Evidence paths:

### Potential Structural Impacts To Investigate

- API or external-contract change:
- Persistence schema or invariant change:
- Security or privacy boundary change:
- Concurrency or lifecycle change:
- Deployment, migration, ownership-boundary, architectural-pattern, or
  structural-refactoring change:
- Confirmed absent, present, or unknown:

## Runtime, Probe, Or Reproduction Findings

| Method / Command | Scenario | Observation | Established (`Reproduced`/`Measured`) | Requirement Implication | Artifact / Evidence Path |
| --- | --- | --- | --- | --- | --- |
|  |  |  |  |  |  |

- Temporary diagnostics ([finding-the-cause.md](../references/finding-the-cause.md)): `None` / what, where and why, and that they were removed:
- Reproduction for implementation to start from (probe or failing test, path and command): `None` / path:

## Stakeholder And User Evidence

| Source / Actor | Need, Problem, Or Constraint | Evidence Strength | Requirement Implication | Open Question |
| --- | --- | --- | --- | --- |
|  |  |  |  |  |

## External Contracts, Standards, And Dependencies

| Contract / Dependency | Version / Authority | Relevant Behavior Or Constraint | Evidence | Unknown / Risk |
| --- | --- | --- | --- | --- |
|  |  |  |  |  |

## Persisted Data And State Facts

- Affected stored or external subject:
- Location and representative shape:
- Approximate volume:
- Current readers and writers:
- Current unknown/extra-field behavior:
- Required semantics or data that must be preserved:
- Acceptable loss, reset, rebuild, or regeneration:
- Privacy, retention, compliance, downtime, or operational constraints:
- Remaining evidence gap:

## Product Design Request Context

- Product Design request in the current input: `Present` / `Not stated` / `Needs clarification`
- User's requested outcome, in the user's own terms:
- Use-case / requirement IDs involved:
- Product decision, uncertainty, or experience to understand or evolve:
- Critical journey and states:
- Known constraints and non-goals:
- Relevant existing-product or frontend context supplied or established:
- Product Design request artifact / message reference:
- Established separate design repository/root and ticket reference, when applicable:

Do not select a Product UI/UX Designer mode or prescribe repository/bootstrap work in
this section. The Product UI/UX Designer makes those decisions after receiving the
request.

## Product Design Findings

- Product Design package path (external Product Team repository):
- Visualizer or UI reference source path:
- Approved UI/UX specification path, when applicable:
- Review URL:
- Explicit user-confirmation reference:
- Journeys and scenarios validated:
- Final visual-reference paths:
- Product decisions supported by evidence:
- Alternatives rejected or still open:
- Mocked boundaries and production gaps:
- Requirements sections affected:

## Supplemental Artifact Inventory

| Artifact Path | Owner | Purpose | Scope | Related Requirement / AC IDs | Status | Approval Applicability / State |
| --- | --- | --- | --- | --- | --- | --- |
|  |  |  |  |  |  |  |

## Assumptions, Unknowns, And Risks

| ID | Type (`Assumption`/`Unknown`/`Risk`) | Description | Why It Matters | Resolution / Owner | Status |
| --- | --- | --- | --- | --- | --- |
|  |  |  |  |  |  |

## Architecture Investigation Findings

Extend these same notes during architecture work; do not create a separate
architecture evidence authority. Record current entrypoints, execution/lifecycle
boundaries, owners, coupling, root-cause evidence, transition constraints, exact
source paths/commands and unresolved technical questions. Keep target decisions
in the design spec and link them back to these observations.

## Requirement Implications

Summarize the evidence that materially shaped current behavior, desired behavior, scope, acceptance criteria, quality constraints, data-continuity requirements, or open decisions.

## Notes For Architecture Design

Record verified constraints, relevant current implementation facts and technical
questions for architecture design. Include the approved use-case IDs and
product-level paths that the technical design must realize. Keep target
structure in the design spec.
