# Requirements Engineering Standards

Read during discovery, requirements refinement and requirement-impact recovery. The main skill owns phase transitions, approval and the handoff procedure; this reference owns evidence, requirements and Product integration quality.

## Investigation Rules

- Investigate enough of the real product and codebase to define accurate requirements; do not rely only on the visible UI or the initial request wording.
- Use the closest applicable repository instructions, current documentation, source paths, configuration, tests, runtime traces, logs, representative data, external contracts, and public sources as appropriate.
- Record exact sources, commands, observations, and unresolved questions in the investigation notes.
- Distinguish supported user actions, system events, operational actions, and governing contracts from synthetic calls, manual corruption, internal-file manipulation, or mechanical possibility.
- Do not turn a code branch, mocked test, or technically callable method into a requirement without an independently supported product or contract basis.
- For every use case, establish the supported product-scenario basis before interpreting technical evidence as a requirement. Record the product-level trigger and steps separately from the technical caller or component path.
- Mark an unusual scenario as `Supported Explicit Edge Scenario` only when an explicit product, security, operational, or governing contract supports it. If the scenario is merely callable or the evidence is missing, record it as a rejected scenario, `Technically Possible but Unsupported/Contrived` or `Unclear`, rather than approving it.
- For genuinely new behavior, record that no current supported behavior exists and identify the proposed target trigger, recording its approval reference once approved.
- **Feasibility per requirement.** A requirement whose outcome depends on uncertain technology (model output, ranking or classification, a confidence or relevance grade, performance, an external service) cites the measurement or experiment that shows it can be achieved; without one it stays `Unclear`. For a grade, label or filter computed from scores, measure the scores of real matches and of verified non-matches (cases counted as absent in the real data, not assumed): when the two overlap, no absolute grade can be promised.
- **Feasibility of the proof.** When proving a critical acceptance criterion needs an environment the team may not have (another operating system or CPU architecture, credentials or signing keys, a privileged host change, a production workflow, the user's own device or account), its Verification Intent names the evidence and a safe way to get it. When there is none, decide it before approval as the main skill's Evidence Decisions describes, so validation does not find it last.
- **Challenge what the evidence contradicts,** whoever wrote the requirement. Before approval, bring the user the evidence in numbers, what can be delivered instead, and the decision needed; record the answer as a user decision and in the revision record. Never keep the wording and reinterpret it, and do not silently weaken an intended outcome because the current code makes it inconvenient.
  - Example: a request asked that each search result show how strong its match is. Measurement showed that embedding scores have no absolute meaning: unrelated queries scored 0.74–0.83 and real answers 0.80–0.92. The requirement was kept as "a strength in words, not a number", the product design turned it into Strong / Fair / Weak, and three rounds of per-model threshold calibration followed before the user asked whether it was possible at all and removed the labels. The challenge on day one would have offered what was delivered in the end: show the matched words, or "related by meaning" for a match by meaning.
- When persisted data may be affected, identify what must be preserved, what loss is acceptable, relevant volume and constraints, and current reader/writer behavior. Do not prescribe migration merely because a schema changes; the architecture phase owns the transition mechanism.

## Requirements Rules

- State the problem and desired outcome precisely before listing detailed requirements.
- List the use cases in the requirements doc's Use Cases table, as the design principles' [Principle 1](design-principles.md#1-approved-behavior-use-cases-and-production-reality) defines them: each with its actor and trigger, steps and outcome, error and refusal outcomes, status, evidence-backed current behavior, desired behavior, validity and evidence. A use case may be user-initiated, system-initiated, operational, or contract-driven; do not invent a UI journey for backend or infrastructure work. The side paths of a long requirement are use cases too: a use case left off the list is behavior nobody designs or tests. Do not add internal component or call-graph design to this requirements-owned record.
- Use the mandatory scope guardrail as the canonical change boundary. Keep in-scope use cases, out-of-scope concerns, non-goals, preserved behavior, and review authority explicit without duplicating the use cases or acceptance criteria.
- Require every blocking downstream `Design Impact` or implementation-correction finding to trace to an approved requirement, acceptance criterion, or use-case ID. A proposed new product behavior, policy, threat model, migration obligation, compatibility promise, or operational contract is a `Requirement Gap`, not an automatic design correction.
- Do not incorporate a scope-changing downstream proposal into the approved requirements basis without explicit user approval. Until approved, retain it only as a non-authoritative question, risk, recommendation, or follow-up and keep downstream work blocked when the unresolved decision is material.
- Give each in-scope use case a stable `UC-*` ID, each requirement a stable `REQ-*` ID, and each acceptance criterion a stable `AC-*` ID.
- Write acceptance criteria as observable, verifiable outcomes. Include important alternate, error, empty, permission, lifecycle, and recovery behavior only when it is supported and relevant.
- Separate scope, non-goals, assumptions, constraints, and unresolved decisions.
- Record technical requirements as behavior or measurable constraints, not as an unapproved target architecture.
- Link every acceptance criterion to at least one requirement and use case.
- Ensure every use case and requirement rests on a supported scenario or an explicitly documented contract; if the scenario basis is unclear, keep the package `Draft`, `Ready for Approval`, or `Blocked` as appropriate.
- Link every behavior-defining supplement from the requirements doc and include it in the approval basis.
- When Product design visuals help define the intended UI, link the Product-owned approved UI/UX specification and its final references from the requirements doc.
- When an exploratory requirements visualizer is used, link its brief,
  revision/review record, source or review URL, and clarification decisions as
  supporting evidence. Do not treat the exploratory visualizer itself as the
  final normative UI/UX specification.
- Keep evidence in investigation notes instead of bloating the requirements doc with raw research.
- Never mark the package `Approved` without the approval the main skill's approval step requires.
- After readiness and approval, continue architecture investigation and design in the main skill. Task-size/risk classification follows the completed design spec.

## Product Design Context

Product Team is a separate team. Solution Designer records
the user's explicit or clarified request and supplies the requirements context;
it does not decide whether the Product UI/UX Designer uses a visualizer or a
product-experience design workflow, and it does not prescribe Product repository or
Bootstrapper work.

When Product Team support is requested, include:

- the user's requested outcome in the user's own terms, without translating it
  into a Product UI/UX Designer mode
- the use-case, requirement, and acceptance-criteria IDs in question
- the exact product decision, uncertainty, or experience the user wants to
  understand or evolve
- the critical journey, states, constraints, and non-goals that are already
  established
- existing product or frontend context when it is part of the request or
  supported by requirements investigation; do not turn it into a bootstrap
  payload or prescribe how the Product UI/UX Designer should inspect it
- the feasibility status of each requirement, with the unproven ones marked, so that no visible element is designed on an unproven claim
- the canonical requirements and investigation artifact paths

Record the handoff outcome as `Product Design Requested` only to indicate that
the user's Product Design request or a correction to its returned result is
ready to forward. For `Result Correction`, include the original user-request
reference, returned package and precise gap; stay within that requested scope.
This label does not select a Product UI/UX Designer mode.

If the user has not requested Product Team support, do not
invent a visualization or design handoff. Record unresolved experience
questions; when one needs the user, ask with your reasoning and recommendation.
The Product UI/UX Designer receives the request, reasons about its relationship to the
product surface, selects its own mode, and owns its repository, ticket, and
experience workflow.

For returned Product Design results, treat a review-ready visualization or
product-experience design package as evidence for the user's review, not as approval by
itself. Solution Designer records the user's decisions and integrates only
approved behavior into the canonical requirements package. For a returned
product-experience design package, verify that it includes explicit user confirmation:

- verify that `ui-ux-spec.md` links the runnable UI reference and final reference screenshots
- verify that the UI/UX specification and any product design report identify the
  same separate design repository/root, ticket, accepted revision, source pin, and
  durable artifact paths
- reconcile its approved behavior with `requirements-doc.md` and affected acceptance criteria
- treat every visible detail in the approved final references as a normative UI
  requirement unless `ui-ux-spec.md` explicitly identifies fixture content or
  permitted variation as illustrative
- record mocked boundaries, rejected alternatives, and unresolved questions truthfully
- If the package claims approval without an approval reference or its artifacts disagree, classify `Product Design Requested` with purpose `Result Correction` and use the main skill's handoff procedure. Do not integrate the disputed result as approved.
- when design review reveals a material scope or requirement change, update the canonical requirements and revision record before forwarding any new user-approved request to the Product UI/UX Designer
- link the approved UI/UX package from the requirements doc so downstream roles can find it

## Supplemental Artifact Rules

- Keep a canonical supplement inventory in the investigation notes.
- Record each supplement's purpose, scope, status, related requirement IDs, and whether user approval applies.
- A supplement may complement but never replace the requirements doc or investigation notes.
- Do not promote scratch files or disposable probes unless they remain useful downstream.
- Keep every still-relevant supplement in the inventory so later roles can find it.

## Readiness Gate

Before presenting the package as ready for approval or a downstream route, confirm:

- the problem and desired outcome are unambiguous
- every use case is listed with its status, evidence-backed current behavior and desired behavior
- scope and non-goals are clear
- requirements and acceptance criteria are stable, linked, and testable
- the user, system, operational, and contract use cases, side paths and error outcomes included, are covered
- design evidence and behavior-defining supplements are reflected consistently when applicable
- when a product-experience design result is returned, the Product-owned UI/UX
  specification and production-quality final visual references have explicit user confirmation,
  agree with the runnable UI reference, and identify every permitted illustrative
  detail or variation explicitly
- when only an exploratory visualization result is returned, its brief, review record,
  visual evidence, and the user's clarified decision are linked as supporting
  evidence; no final UI/UX specification is required yet
- quality and operational constraints are measurable when relevant
- data-preservation and acceptable-loss requirements are explicit when relevant
- every use case and requirement has a supported scenario or governing-contract basis, with validity and evidence recorded, and rejected scenarios are recorded
- every requirement that depends on uncertain technology has feasibility evidence, and every challenged requirement carries the user's decision
- assumptions and unresolved decisions are visible
- no target architecture has been invented to fill a requirements gap

If a material product decision remains open, keep the package `Draft` or `Ready for Approval`; do not present it as approved.
