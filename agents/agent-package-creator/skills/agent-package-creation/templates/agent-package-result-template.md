# Agent Package Creation Result

- Status: `Completed` / `Blocked` / `Requirement Gap` / `Design Impact` (their meaning: [step 5](../SKILL.md#5-persist-deliver-and-route-the-result))
- Operation: `create` / `update`, and why (`new-package`, or the user's reason)
- Target: `<kind (skill, agent, team, org) and path>`
- Scope: `<what changed, and what was deliberately left alone>`
- Request: `<the user's request or the calling Task>`

## Summary

<What was created or changed, and what the evaluation showed.>

## Decisions

- `<the decision, with its reason: an owner, a boundary, an alternative not taken>`

## Changed files

- `<added / modified / moved (old → new) / removed>: <path>`

## Files

- Analysis: `<absolute path>` (an update); evaluation report: `<absolute path>`; pull request: `<URL and merge commit>`

## Validation

The checks [step 4](../SKILL.md#4-validate-and-recover) requires for the changed files and kinds, each with what you observed. List only the checks that apply; a check you could not run is listed with why.

| Check | Observed result (`Pass` / `Fail` / `Not run`) | Evidence or limitation |
| --- | --- | --- |
| `<for example: links (check-links.py), JSON parses, names align, routes resolve, text quality of the changed files>` | | |
| Final review (step 2's quality check again, with the Text quality table) | | `<rounds run and what each fixed>` |

## Open points

- `<a risk, a question for the user, a follow-up, or None>`; the approval it waits for, if any.

## Handoff

- `get_handoff_rules`: `<the routes it returned, or none>`; sent to: `<each recipient and result>`; returned to the caller: `<yes, or why not>`
