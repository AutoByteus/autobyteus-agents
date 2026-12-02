# Result And Handoff Contract

The persisted file that is routed is the analysis for `analyze` and the result for `create` and `update`; for a [small change](../SKILL.md#inputs-and-operation), the pull request carries the result.

## Required analysis fields

An analysis is written for `analyze` and before editing in `update`, its fields in this order: each is the input of the next.

| Field | Requirement |
| --- | --- |
| `status` | Same values as the result `status`. |
| `operation` | `analyze` or `update`. |
| `package_type`, `target_package`, `scope`, `request_reference` | As defined for the result. |
| `files_read` | Every file of the affected package and the linked shared files, from a listing, with the commit read, how each was read, and what it currently owns. |
| `map` | Use cases from trigger to stop, kinds of record with writer, readers and homes, and the rules the request concerns with every file that states them; each row judged in its verdict columns by the principle they name. |
| `quality_check` | Two passes. First on the package as it is, before any design: levels 1 and 2 of principles §4 collected from the map's verdicts, levels 3 to 5 judged from the files, with the anti-pattern detection checks run and each file's size. Then with the design in it, with each changed file's size before and after. Each with result and evidence; `Pass` rows say what was checked. |
| `cause` | The highest failing level, its owner and how it produces the reported problem; for a review, the question. |
| `design` | The change that follows from the cause, the behavior it keeps intact (triggers, outputs, approvals, routes, safeguards), and the alternatives weighed, the request's own proposal among them. |
| `findings` | Each defect, missing behavior, or risk with evidence (file and line or observed check), owning file, impact, and recommended change, ordered by level. |
| `changes` | Recommended (unapplied) changes for `analyze`; planned edits by file for `update`; `None` when no change is needed. |
| `open_questions` | Decisions, assumptions to confirm, and approval state. |
| `checks` | Read-only checks run, observed result, and limitations. |
| `next_action` | What the user or next owner should do. |
| `handoff_state` | For `analyze` only, as defined for the result. |

## Required result fields

| Field | Requirement |
| --- | --- |
| `status` | `Completed`, `Blocked`, `Requirement Gap`, `Design Impact`, or another explicitly defined truthful outcome. |
| `operation` | Exactly `create` or `update`. |
| `package_type` | `skill`, `agent`, `team`, or `org`. Report the requested top-level target; list nested definitions under changed paths. |
| `update_intent` | `new-package` for create; the user's concise reason for update, such as `optimize` or `repair`. |
| `target_package` | Package identity and path. |
| `scope` | What was included and excluded. |
| `request_reference` | User request, requirements artifact, or calling-package reference. |
| `summary` | Short explanation of the decision and outcome. |
| `ownership_decisions` | The canonical owner for each changed rule or concern, including standalone versus bundled skill ownership. |
| `changed_paths` | Added, modified, moved, and removed paths, using truthful status. |
| `artifacts` | Absolute paths to the durable analysis (required for `update`), design, result, validation, and generated package artifacts that remain relevant. |
| `approval_state` | Approved, pending, not required, or blocked, with the evidence/reference. |
| `validation` | Checks performed, observed result, and limitations; mark irrelevant type-specific checks `N/A`. |
| `risks_and_questions` | Residual risks, unknowns, blockers, and decisions needed. |
| `next_action` | What the recipient or caller should do next. |
| `handoff_state` | Whether rules were retrieved, which handoffs succeeded, or why the result returned to the caller. |

## Classification guidance

- Use `Completed` for create/update only when the approved change is applied, reconciled, and validated. For `analyze`, use it when the analysis covers the requested scope with evidence; recommended changes remain unapplied.
- Use `Requirement Gap` when intended behavior or acceptance criteria must be clarified.
- Use `Design Impact` when ownership, topology, or boundary design must be revised before the package can proceed.
- Use `Blocked` when an external dependency, unsafe workspace, unavailable required input/tool, or other non-local blocker prevents safe continuation.
- Use `Pass`/`Fail` for a validation sub-result only when the overall result also states the operation outcome.

## Handoff

The agent's post-work transition (`agent.md`) retrieves the handoff rules, sends to every matching recipient, and stops. For each handoff:

- Persist the complete analysis or result before calling `get_handoff_rules`.
- Keep the message short: the result's absolute path, the outcome, and the next action, plus the absolute paths of the upstream artifacts the recipient needs for its next step.
- If the user explicitly asked to involve an agent or team, send the result to it as described in [package-design-principles.md](package-design-principles.md#6-design-team-coordination-and-routing), whether or not a rule matches.
- Never invent a recipient address; the containing Team or Org configuration or the runtime selects recipients. Do not poll a recipient or do the next owner's work.
