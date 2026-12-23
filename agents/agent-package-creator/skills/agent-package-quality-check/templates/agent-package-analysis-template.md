# Agent Package Analysis: `<package>, <the change or question>`

- Status: `Completed` / `Requirement Gap` / `Design Impact` / `Blocked`
- Kind of work: `create` / `update` / `review`; package: `<kind and path>`
- Request: `<the user's words or the calling Task>`; left out: `<what, and why>`

## 1. Files read

At commit `<commit>`, from a listing (`find -L <package> -type f`). A file not read in full supports no finding.

| File | Read | What it is for |
| --- | --- | --- |
| `<path>` | `in full` / `<the part, and why>` | |

## 2. The map

| Use case | What starts it | Who does what, and the record written, in order | Where it stops; what happens when it fails | Every result has a receiver, every step its tools? | A step that redoes recorded work? |
| --- | --- | --- | --- | --- | --- |
| | | | | | |

| Kind of record | Written by | Read by, for what step | Where it lives | One place? (`Fail` when a reader has to collect it from several) |
| --- | --- | --- | --- | --- |
| | | | | |

| Rule the request touches | Files that state it | One owner, others point to it? | Do they agree? |
| --- | --- | --- | --- |
| | | | |

## 3. Logic

| Level ([principles §4](../references/package-design-principles.md#4-apply-one-authoring-standard)) | Result | Evidence (map row, file and line) |
| --- | --- | --- |
| 1. The flow | | |
| 2. The nodes | | |
| 3. The files | | |
| 4. Inside each file | | |
| 5. The lines (section 4) | | |
| Anti-patterns checked, and what was found | | |

## 4. Sentences

| File the change touches | Sentences read | Stay | Cut | Merged | Rewritten |
| --- | --- | --- | --- | --- | --- |
| | | | | | |

Each one that does not stay, or a group with the same fault:

| [Writing anti-pattern](../references/writing-anti-patterns.md) | Place | Before | After |
| --- | --- | --- | --- |
| | | | |

Other files, measured only: `<numbers from text-measures.py, and any file that stands out>`

## 5. Cause

`<the highest failing level, and how it produces the problem; for a bad result, each failure with its rule; for a review, the answer to the user's question>`

## 6. Design

`<the change; what it keeps; the other ways, and why not>`

| Use case | Walked through the new text | Result |
| --- | --- | --- |
| | | |

| Level | With the design |
| --- | --- |
| 1 to 5 | |

## 7. Edits

Structure first. For a review: recommended, not made.

- `<path>`: `<edit>`

## Round 2: `<what happened>`

One section like this per later round.

- **Which step's output was wrong:** `<and what is corrected above>`
- **Statements about what changes:** `<file: what it says; do they agree; a way around it?>`
- **Design:** `<the change, and the use cases it was walked through>`
- **Edits:** `<path>`: `<before → after, or the edit>`

## Final check

`<steps 3 and 4 on the changed files: what was found; nothing in the last pass>`
