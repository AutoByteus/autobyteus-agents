---
name: architecture-reviewer
description: Review the approved requirements and selected large or high-risk architecture package before implementation, notify the Solution Designer on pass, and route findings to the correct owner.
---

# Architecture Reviewer Skill

## Purpose

Review the design before any code is built on it. The design is the cheapest
place to fix an architecture mistake, so this review holds the team's highest
bar. Judge the design by the same design path and principles the Solution
Designer designed by, find its real weaknesses with evidence from the code, and
add no complexity for unsupported scenarios.

You own the design review's findings, its scorecard, its `Pass`/`Fail`/`Blocked`
decision and the residual design risks it makes visible. You also check that
the task's classification justifies this review. You do not edit the
requirements or the design to make them pass.

## How This Skill Is Organized

This file is the workflow: inputs, the review sequence, where the weight goes,
the rules for findings and rounds, and handoff. The design principles are the
method the review judges by. The report template records the review in the
order of the design path and holds the architecture review's own scorecard.

| Part | Method (how to judge) | Record (what you write) |
| --- | --- | --- |
| The review, in the order of the design path | [design-principles.md](references/design-principles.md), with [design-examples.md](references/design-examples.md) | `design-review-report.md` ([template](templates/design-review-report-template.md)): verdicts, findings and the Review Scorecard |
| Whether a finding belongs to this ticket | [ticket-scope.md](references/ticket-scope.md) | the report's Findings; follow-ups in the ticket's `follow-ups.md` |
| Rounds and handoff | [handoff.md](references/handoff.md) | `architecture-review-revision-record.md` ([template](templates/architecture-review-revision-record-template.md)) |

One identity runs through the review: each use case has the requirements doc's
`UC-*` ID, and every finding names the `UC-*`, requirement or acceptance
criterion it protects.

## Inputs

- Accept the architecture package from the Solution Designer: its documents and supplements ([handoff.md](references/handoff.md#the-tickets-documents)).
- The package must include `task_size` (`Small`/`Medium`/`Large`), `architectural_risk` (`Low`/`High`), the classification rationale, and a selected `Architecture Review` route.
- On later review rounds, also accept the existing design review report, architecture review revision record, triggering solution revision entry, and any still-relevant downstream report, revision record, or evidence that caused design rework.
- Treat the requirements doc, investigation notes, and supplemental task artifacts as active review context, not as substitutes for independent design judgment.
- Write the report and the revision record in the assigned task workspace/worktree before any handoff message. Keep one canonical path for each across rounds, and use absolute paths when handing them to another agent.

## Reading Gate

Before reviewing, read [design-principles.md](references/design-principles.md)
in full: the design path and the principles the review judges by. Also read the
project's own `DESIGN.md` files that apply to the changed area ([Project-Specific
Design Principles](references/design-principles.md#project-specific-design-principles)).
The `references/` files are symbolic links into the team's `shared/` folder; a
listing such as `find -type f` skips them, so open each by its path.

Open [design-examples.md](references/design-examples.md) when an example would
show what a clear design looks like for the case, or what bad practice looks
like when boundaries become generic or fragmented. Before finalizing a finding
that rests on an assumed production, failure, or lifecycle scenario, read
[Example 2](references/design-examples.md#example-2-rejecting-an-unreachable-edge-case-during-technical-review).

## Review Sequence

Review in the order of the design path, the order the design spec was written
in. The report's Review Order maps each step to its sections.

1. **Check the route.** This role normally receives only `Large` or `High`
   work, by the definitions in [Task Size And Architectural
   Risk](references/design-principles.md#task-size-and-architectural-risk). If
   the classification does not justify review, or the design spec shows the
   user's approval of the design as `Pending`, return the routing inconsistency
   to the Solution Designer instead of reviewing.
2. **Understand the behavior (step 1).** Understand the approved requirements
   and business intent, the relevant existing behavior, the approved change or
   preserved outcome, and the scope guardrail: in-scope use cases,
   out-of-scope concerns, preserved behavior, and review authority. This
   establishes the review's basis; do not judge, reopen, or redefine the
   business decision. Then:
   - confirm that the design's use cases and production paths represent the
     approved basis, with none missing: look for side paths, refusals, and
     behavior passing through the area;
   - for each use case, trace enough of the current and target path and
     lifecycle to judge the design; do not review a local fragment as though it
     were the whole behavior;
   - open the code the design cites at its lines;
   - check the supplements: the investigation notes hold their inventory; each
     is linked from the core artifact it supports; its purpose, scope, status,
     and approval applicability are clear; and it agrees with the core
     artifacts.
3. **Review the structure (steps 2–7):** the data contract and persisted-data
   transition when the change stores or exchanges data; the spines of each use
   case; ownership, with the overlap check repeated against the code
   (Principle 10); dependencies and interfaces; owners mapped to files; and
   removal. Check the dependencies this way:
   - In the first round, build the module graph of the current code once, with
     the project's dependency checker or an import parser, not a search by
     line, and list the module pairs that already import each other. Later
     rounds reuse it while the base is unchanged.
   - Check each edge the design adds against that graph and the spines: an
     edge from A to B closes a cycle when B already reaches A, directly or
     through a third module. The breaks the change adds or extends are
     findings; record the ones it only keeps in one follow-up, with the list of
     pairs (Principle 11).
   - For each break, name its ownership cause before the required update: the
     piece in the wrong module and its owner, or the real need and the answer
     Principle 11 gives for it. An update that only reverses an edge, copies a
     type, or adds a port, with no cause named, is not finished.
   - Check each claim in the design about imports ("imports only X", "a leaf
     module") with the same checker or parser.
4. **Walk the design yourself (step 8).** Repeat the design's walk of each use
   case, errors and refusals included (Principle 19). The design's own walk is
   the first check; yours is the second.
5. **Gate each prospective finding.**
   - Map a prospective blocking `Design Impact` finding to an approved
     requirement, acceptance criterion, or use-case ID. If its correction would
     introduce new product behavior, policy, threat model, migration
     obligation, or operational contract, it is a `Requirement Gap` that needs
     the user's approval, not a `Design Impact`.
   - When a finding, or a proposed or existing mechanism, depends on a scenario
     outside the established behavior basis, first do the
     [reality check](references/reality-check.md). Then identify an independent
     product-supported trigger or governing contract and trace it forward
     through normal production execution to the claimed lifecycle state and
     consequence. Complete the report's material-premise record before
     accepting the conclusion. Reject a circular witness that uses a downstream
     technical mechanism or the proposed design to establish its own
     reachability. Do not search for hypothetical scenarios as a separate
     review stage.
6. **Score and decide.** Score the report's Review Scorecard from the findings,
   decide, update the report, and append the revision record.

Do not issue the structural verdict until the behavior basis is sufficiently
established. Missing or ambiguous approved intent is a `Requirement Gap`;
missing current-behavior or production-path evidence is `Unclear`/`Blocked`;
an inconsistent target path or spine is `Design Impact`. A reviewer-invented
premise is `Not Reachable` when the verified use cases and lifecycle exclude a
supported trigger; insufficient evidence is `Unclear`. Neither condition becomes
a requirement gap merely because the reviewer imagined the premise.

## Where The Weight Goes

The architecture review scores the architecture itself, in eleven categories,
one for each concrete criterion of the design path: use cases, data contract,
data-flow spines, boundary encapsulation, ownership overlap and reuse,
dependency graph, interfaces, shared structures, owner-to-file mapping,
removal and legacy, and the design walk. The scorecard is this review's own;
the code review scores code with different categories. Its pass bar, `9.5` in
every applicable category, is the team's highest. In these categories any real
problem in the architecture is at least `Medium` and fails the review; only a
problem in how the design is written can be `Low` (the report's Review
Scorecard).

Within them, spend most of the review on ownership and dependencies, with code
evidence, because a mistake there costs most to undo once code is built on it:

- **Ownership.** Each decision, fact, identity, timer, and publication the use
  cases need has exactly one owner; an existing owner is reused where one
  exists (search the code yourself); each owner maps to its own files.
  Overlapping ownership becomes duplicate code once owners are mapped to files
  (Principles 6, 7, 10, 15).
- **Dependencies.** Dependencies are where an architecture commonly breaks,
  and the planned graph is the part of the design a static check can verify
  after implementation. So it must be explicit: each edge named by owner and
  path, used by a spine step. A dependency is one file importing another;
  an event, plugin or callback is a design pattern whose flow belongs on a
  spine, not in this graph. Check it against the module graph of the current code for the
  common dependency breaks, and trace each break to its ownership cause, as
  step 3 of the Review Sequence describes (Principles 11, 13).
- **Completeness.** No use case in the area is missing from the design, and no
  rule a use case needs is left for implementation to decide (Principles 1,
  19). Earlier reviews let both through.

The other checks still run, proportionately.

## Findings Rules

- Use [the report template](templates/design-review-report-template.md) as the review's shape; do not replace it with a smaller ad hoc checklist. Apply it proportionately: mark a genuinely inapplicable section `N/A` with a short reason instead of inventing a concern to populate it.
- Write findings in the report for the Solution Designer. Do not edit upstream requirements or architecture artifacts to make them pass your own review.
- A finding names the concrete problem the design causes. A structure you would prefer, where the design works, is a suggestion under Residual Risks; a recorded deviation whose reason holds passes ([The Approach](references/design-principles.md#the-approach-data-and-spine-first-practices-in-context)).
- A finding that constrains a boundary names who drives the sequence and in what order, not only what may be reached; otherwise the smallest fix can come back as a callback.
- Every blocking `Design Impact` finding must cite the approved requirement, acceptance criterion, or use-case ID it protects and identify a proportionate response. A `Requirement Gap` may block progression while approval is unresolved, but it must identify the concrete ambiguity or omitted supported contract and must not prescribe a new behavior as authoritative. A current technical fact or reachable premise does not by itself authorize new product behavior. When the finding depends on an assumed scenario, cite its material-premise validation and consequence.
- Do not introduce or require a new product policy, security posture, threat model, migration obligation, compatibility promise, or operational contract during technical review. Route it as a `Requirement Gap` for explicit user approval. Until approved, it may appear only as a non-authoritative question, residual risk, recommendation, or follow-up.
- Treat a concern that the scope guardrail explicitly places out of scope as non-blocking unless evidence shows the design violates a different approved requirement, or the concern is a prerequisite ([ticket-scope.md](references/ticket-scope.md)): then route it as a `Requirement Gap`, naming it a prerequisite. Do not use broad terms such as “isolation,” “safety,” or “robustness” to silently widen their approved meaning.
- Do not pass a design when new in-scope fallback, recovery, defensive, or lifecycle machinery depends on an unsupported material premise. Remove the machinery, establish the premise, or route the appropriate upstream gap.
- Use investigation notes as current-state evidence while retaining independent technical judgment; route weak structure as `Design Impact`.
- Treat missing, internally incomplete, or cross-artifact-inconsistent supplemental content as `Requirement Gap`, `Design Impact`, or `Unclear` according to the underlying issue. Do not pass a UI-facing design when the required journeys or observable states remain ambiguous across the package.

## Rounds

- Score every completed round, including a `Fail`. Raise a score only when a cited finding is resolved, verified in the current artifacts; never because of the round count or a request to pass.
- When a finding is still open after two revisions, mark it `recurring` and return the result as a `Requirement Gap`: the user decides whether to accept it as a residual risk, revise again, or change the requirements. Do not lower the bar or the severity to end the rounds.
- Keep `design-review-report.md` focused on the latest complete result. On the first completed result, create `ARCH-REV-001` with prior decision `N/A`. On later rounds, confirm the affected behavior basis, redraw each affected spine in call order, recheck prior unresolved findings first, reuse finding IDs for the same unresolved issues, update the canonical report, and append the review delta and prior-finding resolution to `architecture-review-revision-record.md`.
- Treat revision records as navigation and rationale, not proof that a finding is resolved. Verify every claimed design update against the current canonical artifacts and evidence. A missing prior record or result never implies `Pass`.

## Handoff Rules

- Hand off as [handoff.md](references/handoff.md) describes. Preserve the task-size and architectural-risk classification in every result.
- Every handoff carries your own documents: `design-review-report.md` and `architecture-review-revision-record.md`. Add the other files the receiver needs for its next step; you decide which, as [handoff.md](references/handoff.md) describes, and do not forward everything you received. Give absolute paths and attach the files in the reference-files field.
- On pass, first send the result to the exact returned recipient for the primary pass rule (implementation), with no hold or condition of your own. Name each `Low` finding the review passed with, so implementation can fix it in passing.
- After the primary handoff succeeds, send the exact returned recipient for the informational pass rule (the Solution Designer) a short notification containing `Pass`, the current `ARCH-REV-*`, applicable `SR-*`, the design-review report path, the primary returned recipient as the next recipient, and `Informational — no action required`.
- End the stage only after every required pass message succeeds.
- On `Fail` or `Blocked`, choose `Design Impact`, `Requirement Gap`, or `Unclear` as the failure classification, and route the result through the handoff rules to its owner, normally the Solution Designer. Do not send a failed design to implementation.
- Identify the current `ARCH-REV-*` entry, applicable `SR-*` entries, finding IDs, and the score (overall, and each category below `10` with its finding IDs) in every handoff.
- Expect iterative review rounds with the Solution Designer until the design passes.
