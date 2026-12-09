# Requirements Document

Write this artifact to `requirements-doc.md` in the assigned task workspace.
Keep one canonical path across refinement rounds.

## Document Status

- Status: `Draft` / `Ready for Approval` / `Approved` / `Blocked`
- Current solution revision ID: `SR-*` / `N/A`
- Package identifier:
- Request / ticket:
- Requested by (the user, or the delegating agent's address):
- Requirements owner:
- Date:
- Approved by and reference: `User` / `Solution Designer within the direction (user informed)`; reference:
- Exact approved requirements baseline / solution revision:
- Behavior-defining supplements and their approved versions:

## Problem And Desired Outcome

- Problem:
- Affected actors or systems:
- Desired outcome:
- Observable definition of success:

## Stakeholders, Actors, And Outcomes

| Actor / Stakeholder | Goal Or Responsibility | Required Outcome | Important Constraint |
| --- | --- | --- | --- |
|  |  |  |  |

## Use Cases

List every use case in scope, the side paths of a long requirement and the error and refusal outcomes the requirements name included, as the design principles' [Principle 1](../references/design-principles.md#1-approved-behavior-use-cases-and-production-reality) defines them. A use case may be user-, system-, operationally- or contract-initiated; do not invent a UI journey for backend or infrastructure work. Record the product-level trigger, steps and outcome, not the internal component path. Give each a stable `UC-*` ID: the requirements, acceptance criteria, design spec, reviews, implementation handoff and tests refer to it.

| UC ID | Kind (`User`/`System`/`Operational`/`Contract`) | Actor And Trigger (Supported Entry Surface Or Governing Contract) | Steps -> Expected Outcome | Error And Refusal Outcomes | Status (`New`/`Changed`/`Refactored`/`Removed`/`Passing through`) | Current Behavior (Evidence) | Desired Behavior | Validity (`Supported Normal Scenario`/`Supported Explicit Edge Scenario`) And Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| UC-001 |  |  |  |  |  |  |  |  |

- `Passing through` and `Refactored` use cases are preserved behavior: write `Same as current` as their desired behavior.
- For a `New` use case, write `No current supported behavior` and name the proposed trigger; record its approval reference once approved.
- Use `Supported Explicit Edge Scenario` only when an explicit product, security, operational, or governing contract supports the unusual workflow. Do not create a use case from a synthetic caller, manual internal-state manipulation, or mechanical possibility.

### Rejected Or Unclear Scenarios

Record each scenario that could be mistaken for scope but is not a supported use case, so that later roles neither design nor test for it. Write `None` when there is none.

| Scenario | Validity (`Technically Possible but Unsupported/Contrived`/`Unclear`) | Why It Is Not A Use Case | Evidence, Or What Would Settle It |
| --- | --- | --- | --- |
|  |  |  |  |

## Scope Guardrail (Mandatory)

This is the canonical change boundary for requirements, architecture design, implementation, and technical review. Do not duplicate the use cases, requirements, or acceptance criteria here. Reference their stable IDs and add only the minimum boundary statements needed to prevent scope drift.

### In Scope

The use cases above whose status is `New`, `Changed`, `Refactored` or `Removed`. Add a boundary statement only when the use cases alone leave the change boundary unclear.

### Out Of Scope

List adjacent behaviors, policies, systems, migrations, or quality improvements this task does not authorize changing. State explicitly when a plausible security, reliability, compatibility, or operational concern belongs to a separate requirement.

### Non-Goals

List outcomes this task deliberately does not aim to achieve, even within in-scope use cases, such as a performance level, full coverage of a use case, or a future capability. Write `None` when no non-goal needs stating. Do not repeat Out Of Scope items.

### Preserved Behavior Boundary

The `Passing through` and `Refactored` use cases above, and the requirement and acceptance-criteria IDs whose outcomes must remain unchanged. Do not repeat their complete text. Add a concise cross-cutting invariant only when the use cases do not express it.

### Prerequisites

Problems in other functionality without which this ticket's goal cannot be reached, or not safely ([ticket-scope.md](../references/ticket-scope.md)). Write `None` when there are none.

| Prerequisite ID | Finding And Evidence | Blocks (REQ / AC IDs) | Sent To (agent) / Task Key | Status (written down / sent / delivered) |
| --- | --- | --- | --- | --- |
|  |  |  |  |  |

### Review Authority

- Every blocking `Design Impact` or implementation-correction finding must cite an approved requirement, acceptance criterion, or use-case ID that it protects.
- A finding that would introduce new product behavior, policy, threat model, migration obligation, compatibility promise, or operational contract is a `Requirement Gap`; it requires explicit user approval before becoming authoritative.
- An adjacent concern outside the approved boundary may be recorded as a non-blocking risk, recommendation, or follow-up. It is not a required design correction, unless it is a prerequisite (Prerequisites above).
- A downstream reviewer comment does not amend this requirements basis. The Solution Designer must update the canonical requirements and obtain renewed user approval before a scope-changing proposal can govern design or implementation.

## Requirements

| Requirement ID | Requirement | Use-Case IDs | Priority / Criticality | Rationale | Feasibility Evidence (measurement or experiment, `N/A` when no uncertain technology is involved) | Source / Decision Reference |
| --- | --- | --- | --- | --- | --- | --- |
| REQ-001 |  |  |  |  |  |  |

Requirements state behavior or measurable constraints. Do not prescribe target modules, files, classes, services, or data-flow structure unless the user explicitly requires a concrete implementation constraint.

## Acceptance Criteria

| Acceptance-Criteria ID | Related Requirement IDs | Use-Case IDs | Preconditions / Trigger | Observable Expected Outcome | Important Alternate Or Failure Outcome | Verification Intent |
| --- | --- | --- | --- | --- | --- | --- |
| AC-001 |  |  |  |  |  |  |

## UI, Interaction, And Experience Requirements

- Applicable: `Yes` / `No`
- Linked UI/UX or interaction supplement:
- Linked runnable UI reference, separate design repository/root, UI/UX specification, and
  applicable support artifacts:
- Product ticket record and folder (externally owned):
- Design repository revision or commit:
- UI/UX user-confirmation reference:
- Approved visual-reference baseline:
- Normative visual and interaction details, including the approved final
  references:
- Explicitly illustrative fixture content or permitted implementation
  variation:
- Required screens, states, transitions, feedback, responsive behavior, or accessibility outcomes:
- Product decisions that need the user (with reasoning and recommendation):

When this section is not applicable, write `N/A — not applicable` for
Product design fields rather than leaving their approval state ambiguous.

## Quality And Non-Functional Requirements

Include only applicable, evidence-backed, or user-approved constraints. Link each
quality row to its canonical REQ/AC entries rather than creating a competing
normative requirement; use this section for quality-specific conditions and evidence.

| Quality ID | Related Requirement / AC IDs | Area (`Performance`/`Reliability`/`Security`/`Privacy`/`Accessibility`/`Compliance`/`Operability`/`Compatibility`/`Other`) | Measurable Requirement Or Constraint | Conditions / Scope | Verification Intent |
| --- | --- | --- | --- | --- | --- |
| QR-001 |  |  |  |  |  |

## Data Continuity And Acceptable Loss

- Persisted or external data affected: `No` / `Yes` / `Unknown`
- Data or state that must be preserved:
- Loss, reset, rebuild, or regeneration that is acceptable:
- Retention, privacy, compliance, volume, downtime, or operational constraints:
- Unknowns requiring downstream investigation:

State the required outcome and constraints. Do not prescribe a migration merely because a schema changes; the architecture phase determines the transition mechanism.

## External Contracts And Dependencies

| Contract / Dependency | Required Behavior Or Constraint | Evidence / Authority | Uncertainty Or Risk |
| --- | --- | --- | --- |
|  |  |  |  |

## Supplemental Artifacts

| Artifact Path | Purpose | Related Requirement / AC IDs | Status | Approval Applicability / State |
| --- | --- | --- | --- | --- |
|  |  |  |  |  |

## Assumptions

| Assumption ID | Assumption | Why It Is Necessary | Validation Plan / Owner | Status |
| --- | --- | --- | --- | --- |
| ASM-001 |  |  |  |  |

## Decisions

Every row carries reasoning first, then the recommendation. Status: `Decided` (by you, within the direction) or `Needs user` (a decision only the user can make, by the skill's criteria).

| Decision ID | Question | Why It Matters | Options / Evidence | Reasoning And Recommendation | Decision Owner | Status |
| --- | --- | --- | --- | --- | --- | --- |
| DEC-001 |  |  |  |  |  |  |

An evidence decision also names the acceptance criterion, the evidence and missing proof, the untested scope it accepts, and its follow-up ID when there is one.

## Traceability

| Requirement ID | Use-Case IDs | Acceptance-Criteria IDs | Supplemental / Product Design Evidence |
| --- | --- | --- | --- |
| REQ-001 |  |  |  |

## Architecture Phase Input

Prepare these inputs during requirements work; confirm their approved basis
before beginning architecture design.

- Approved use cases (`UC-*`) and the product-level paths architecture must map:
- Product and system constraints architecture must preserve:
- Decisions intentionally deferred to architecture design:
- Technical facts architecture should verify:
- Known feasibility or integration risks:

This section transfers constraints and open technical questions. It does not define the target architecture.

## Readiness Check

### Content Ready For Approval

- Every use case, side paths and error outcomes included, is listed with its status, evidence-backed current behavior and desired behavior: `Yes` / `No`
- Scope and non-goals are clear: `Yes` / `No`
- Requirements and acceptance criteria are testable and traceable: `Yes` / `No`
- Each use case has a supported scenario basis with evidence, and rejected scenarios are recorded: `Yes` / `No`
- Product design and supplemental evidence is integrated consistently: `Yes` / `No` / `N/A`
- Applicable UI/UX approval and final visual-reference basis are recorded: `Yes` / `No` / `N/A`
- Material assumptions and decisions are visible, each decision with reasoning and recommendation: `Yes` / `No`
- Content ready for approval: `Yes` / `No`
- Remaining content blocker:

### Approved Basis Ready For Design

- Approval recorded (the user's, or yours within the direction with the user informed): `Yes` / `No`
- Exact requirements and supplement approval basis recorded: `Yes` / `No`
- Approved requirements package ready for architecture design: `Yes` / `No`
- Remaining blocker:
