# Agent Package Analysis

The status values are defined in the skill's [step 5](../SKILL.md#5-persist-deliver-and-route-the-result). Fill the sections in order: each is the input of the next, so do not write a section before the one above it is complete.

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

Built from the files above. Fill the description columns first; then judge every row in its last columns by the principle named there (section 3 reads its levels 1 and 2 from them).

### Use cases

Every use case the package serves, the request's case among them (a first pass, a rework round, a retry, an exception): what starts it, each role's step and the record it writes, in order, and where it stops or recovers.

| Use case | Trigger | Steps and records, in order | Stop or recovery | Every result routed, every step has its tools? ([§4](../references/package-design-principles.md#4-apply-one-authoring-standard), level 1) | Does a step redo work a recorded result still covers? ([§2](../references/package-design-principles.md#2-design-responsibilities-before-files), reuse) |
| --- | --- | --- | --- | --- | --- |
| | | | | | |

### Kinds of record

Each kind of record the roles write or read, such as a result, a check, a decision, evidence or a follow-up. Records of one kind written by several roles are one row, judged as one kind: one document per writer is several homes. Fill every column.

| Kind of record | Written by | Read by | Homes (each file and section) | Read together by (who needs several writers' records at once, and for what step) | One home for the kind? ([§2](../references/package-design-principles.md#2-design-responsibilities-before-files): `Fail` when it has several homes and someone reads them together) |
| --- | --- | --- | --- | --- | --- |
| | | | | | |

### Rules and their owners

Each rule the request concerns, with every file that states it.

| Rule | Files that state it | One owner, the others pointing to it? ([§3](../references/package-design-principles.md#3-give-each-rule-one-authoritative-file)) | Do the statements agree? ([§4](../references/package-design-principles.md#4-apply-one-authoring-standard), level 4) |
| --- | --- | --- | --- |
| | | | |

## 3. Quality check of the package as it is

The levels of [principles §4](../references/package-design-principles.md#4-apply-one-authoring-standard). Levels 1 and 2 collect the map's verdict columns: a row that fails there fails its level. Levels 3 and 4 are judged from the files, and level 5 from the Text quality table below. Write `Pass` with what was checked when nothing is found. Do not design yet.

| Level | Result | Evidence (map rows, file and line) |
| --- | --- | --- |
| 1. The flow (use cases: routed, tools, no step redoing what a recorded result covers) | | |
| 2. The nodes (kinds of record: one home; rules: one owner; the smallest topology, §1) | | |
| 3. The files | | |
| 4. Inside each file (also the rules table: do statements agree) | | |
| 5. The lines (the Text quality table) | | |
| Detection checks (which anti-patterns apply, and what their checks found) | | |
| Size (KB and lines per file now, from `text-measures.py`) | | |

### Text quality (mandatory)

Every file of the affected package, measured against every entry of the [writing anti-patterns](../references/writing-anti-patterns.md) (`text-measures.py` gives the numbers). One row per place that fails. An entry with no failure gets one row with the measurement that shows it is clean; an entry without a measurement is not checked.

| Anti-pattern | File and place | Text (short) | Why it fails | Evidence (measurement, citation count, `git blame`) | Fix |
| --- | --- | --- | --- | --- | --- |
| 1. Narrated default behaviour | | | | | |
| 2. Circling instead of steps | | | | | |
| 3. Defensive negation | | | | | |
| 4. Hedges that hide the decision | | | | | |
| 5. Jargon and noun chains | | | | | |
| 6. Invented rule names | | | | | |
| 7. Padded lists | | | | | |
| 8. Repetition | | | | | |
| 9. Text about the file | | | | | |
| 10. Textbook content | | | | | |
| 11. Template ceremony and "Mandatory" on everything | | | | | |
| 12. Project specifics in a general package | | | | | |
| 13. Unused text | | | | | |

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

Each defect, missing behavior or risk from sections 3 and 6, ordered by level, with its evidence (file and line, or an observed check).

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
