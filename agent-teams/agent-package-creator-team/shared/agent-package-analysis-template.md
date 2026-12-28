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

| Level (principles §4) | Result | Evidence (map row, file and line) |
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

For a request to make a text plain, two things take the place of these tables: `rules.md`, the old text's rules, each with its line and where the new text says it or why it went; and `draft/`, the new text.

Each one that does not stay, or a group with the same fault:

| Writing anti-pattern | Place | Before | After |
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

One table for each thing the change adds, moves or changes that another role or a later step acts on (a rule, a record, a status, a message); things with the same life share one. Quote the sentence that answers, from a file or from the plan, or say why the question does not apply. When nothing changes, leave the table out.

| `<the thing>` | Answer |
| --- | --- |
| Every way it comes in; who changes it and who removes it? | |
| Each role that sends it or gets it, and each role whose case, finding or work it decides about: what does it do next? | |
| It fails, is refused or is taken back after work was done: what happens to that work? | |
| Which cases does it not fit, and what happens to them? | |
| Followed to the letter: what that is right, or has really happened, whoever or whatever shows it, does it stop? What that is wrong does it let through? | |
| Which other limit decides the same, for any role, also in the same file? Quote each one, also those that seem to agree, and take the cases of the walk through both: which case do they decide differently? | |
| Where is it written down: once? | |

## 7. Edits

Structure first. For a review: recommended, not made. With a `draft/`: the files it replaces, each rule the user asked to change, each contradiction it settles and how, each file of the package it leaves out, with the reason, and the follow-ups.

- `<path from the repository's root>`: `<edit>`

## Round 2: `<what happened>`

One section like this per later round.

- **Which step's output was wrong:** `<and what is corrected above>`
- **Statements about what changes:** `<file: what it says; do they agree; a way around it?>`
- **Design:** `<the change, the use cases it was walked through, and the questions of section 6 for what it adds, moves or changes>`
- **Edits:** `<path>`: `<before → after, or the edit>`

## Final check

`<step 3 on the changed files: what was found>`

Sentences changed in this check: `<file: before → after>`; nothing in the last pass.
