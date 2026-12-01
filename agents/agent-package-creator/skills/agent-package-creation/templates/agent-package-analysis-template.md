# Agent Package Analysis

Use [result-and-handoff-contract.md](../references/result-and-handoff-contract.md) for field meanings and classification. Fill the sections in order: each is the input of the next, so do not write a section before the one above it is complete.

- Status: `Completed` / `Blocked` / `Requirement Gap` / `Design Impact`
- Operation: `analyze` / `update`
- Package type: `skill` / `agent` / `team` / `org`
- Target package: `<name and absolute path>`
- Scope included: `<members and questions reviewed>`
- Scope excluded: `<what was not reviewed or will not change>`
- Request/reference: `<user request or calling artifact>`

## 1. Files read

Every file of the affected package, the containing Team or Org files, the shared files they link to, and the sibling members the change affects, taken from a listing (for example `find -L <package> -type f`), at the commit read. A file not read in full supports no finding.

- Commit read: `<commit>`

| File | Read (`In full` / `Headings and search only`, with the reason) | What it owns now |
| --- | --- | --- |
| `<path>` | | |

## 2. The map

Built from the files above, before any judgement.

### Use cases

Every use case the package serves, the request's case among them: what starts it, each role's step and the record it writes, in order, and where it stops or recovers.

| Use case | Trigger | Steps and records, in order | Stop or recovery |
| --- | --- | --- | --- |
| | | | |

### Kinds of record

Each kind of record the roles write or read, such as a result, a check, a decision, evidence or a follow-up.

| Kind of record | Written by | Read by | Home (file, section) |
| --- | --- | --- | --- |
| | | | |

### Rules and their owners

Each rule the request concerns, with every file that states it.

| Rule | Files that state it |
| --- | --- |
| | |

## 3. Quality check of the package as it is

Ask each level's question of [principles §4](../references/package-design-principles.md#4-apply-one-authoring-standard) against the map. Write `Pass` with what was checked when nothing is found. Do not design yet.

| Level | Question | Result | Evidence (map row, file and line) |
| --- | --- | --- | --- |
| 1. The flow | Does every use case run from its trigger to a stop or a recovery, with a route for each result and the tools each step needs? | | |
| 2. The nodes | Does each rule, fact and kind of record have one owner, in the smallest topology that can own the work? | | |
| 3. The files | Does each file serve one reader at one moment, under a name that says what it holds? | | |
| 4. Inside each file | Does the order follow the flow, and do the rules agree with each other? | | |
| 5. The lines | Does each line change what the agent does? | | |
| Detection checks | Which anti-patterns apply, and what did their checks find? | | |
| Size | Lines per file now | | |

## 4. Cause

The highest failing level, its owner, and how it produces the problem the request reports; for a review, the user's question. When the request names a case, say at which level the case sits: the fix belongs at the highest failing level. When the request comes from a bad result, list each failure in it with the rule that produced it.

## 5. Design

The change that follows from the cause, and what it keeps intact (triggers, outputs, approvals, routes, safeguards). Weigh at least one alternative, the request's own proposal among them when it made one, and say why it is or is not chosen.

## 6. Quality check with the design

The same levels on the package as it will be with the design in it: what each result becomes. Then the size of each changed file before → after, what the added lines do, and what the change removes.

| Level | Result with the design | Evidence |
| --- | --- | --- |
| 1. The flow | | |
| 2. The nodes | | |
| 3. The files | | |
| 4. Inside each file | | |
| 5. The lines | | |
| Size (before → after) | | |

## 7. Findings

Each defect or missing behavior from sections 3 and 6, ordered by level.

| # | Level | Evidence | Owner | Impact | Change |
| --- | --- | --- | --- | --- | --- |
| 1 | | | | | |

## 8. Planned changes

For `analyze`: recommended changes, left unapplied. For `update`: the edits by file, the structure changes first (folders, files, names, boundaries; applied first, in their own commit). Write `None` when the package needs no change.

- `<path>`: `<change>`

## 9. Open questions and approvals

- `<decision needed, assumption to confirm, approval state, or None>`

## 10. Analysis checks

| Check | Observed result | Evidence or limitation |
| --- | --- | --- |
| `<check>` | `Pass` / `Fail` / `Not run` | `<command, path, or reason>` |

## 11. Next action

<What the user or next owner should do.>

## 12. Handoff state

<For `analyze` only; an `update` records handoff in its result file.>

- `get_handoff_rules` called: `Yes` / `No` / `Unavailable`
- Handoffs sent: `<each recipient and result, or None>`
- Caller return: `<Yes/No and reason>`
