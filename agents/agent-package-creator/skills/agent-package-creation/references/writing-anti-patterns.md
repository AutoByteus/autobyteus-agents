# Writing Anti-Patterns

Each line of a package must change what an agent does. These are the ways text fails that, each with a real bad sentence from our packages and the correct way to say it. Write the correct way; when you see the bad one, fix it.

Every `analyze` and `update` measures each file of the affected package against every entry and writes the analysis's **Text quality** table: one row per place that fails, and for an entry with no failure, one row with the measurement that shows it is clean. An entry without a measurement is not checked. [text-measures.py](../scripts/text-measures.py) gives the numbers: size, jargon, negations, hedges, rule labels and "Mandatory" labels per file, line ages (`git blame`), and with run records how often agents open each file and how often each template section stays empty in real outputs. Look first at text that came in bulk and no fix has touched since.

When a new kind of bad text shows up, add an entry here, with its real example.

## 1. Narrated default behaviour

Telling a capable model what it does anyway.

- **Spot it:** for each paragraph or step, ask what the agent would do wrong without it. Nothing → it fails.
- **Bad:** "1. Identify the assigned task/reporting workspace and stable package identifier. Locate existing authoritative artifacts and history before creating files." Also: telling agents to read `AGENTS.md`, which they read anyway.
- **Correct:** leave it out. Keep only what the model would not do by itself: a project fact, a boundary, an irreversible action, a lesson from a real mistake.

## 2. Circling instead of steps

A process described by its qualities and purposes instead of the steps, in order.

- **Spot it:** a paragraph about a process that has no verbs telling the agent what to do first, then next.
- **Bad:** "Own the complete investigation–requirements–architecture loop so a conversation about the solution can refine evidence, intended behavior and technical design without transferring responsibility."
- **Correct:** "Your job: 1. Investigate. 2. Write the requirements and get them approved. 3. Design. 4. Hand off. Design starts after the requirements are approved."

## 3. Defensive negation

Denying something no capable agent would do. The positive statement already says what to do; the "not" half adds a wrong idea the reader never had.

- **Spot it:** `text-measures.py` counts "not X", "never", "do not" and "rather than" per file. For each, ask whether a capable agent would plausibly do X without the sentence, and whether a real incident shows one did. Neither → it fails.
- **Bad:** "Requirements engineering and architecture design are separate phases, not separate agents." "Approval authorizes the requirements basis, not automatic implementation, review bypass or repository finalization." "Use the examples as guidance, not mechanical templates."
- **Correct:** the positive half only: "Design starts after the requirements are approved." Keep a prohibition a real mistake earned, with what to do instead: "Never stash, reset or commit in the user's checkout: its uncommitted work is the user's."

## 4. Hedges that hide the decision

A qualifier that leaves the agent to guess when the rule applies.

- **Spot it:** `text-measures.py` counts "as appropriate", "where applicable", "when relevant", "as needed", "materially", "proportionate(ly)", "if useful". For each, name the condition it stands for.
- **Bad:** "Include important alternate, error, empty, permission, lifecycle, and recovery behavior only when it is supported and relevant." "Verify in proportion to the diff."
- **Correct:** the condition itself: "Check what the diff touched." "Add an error case when a supported scenario reaches it."

## 5. Jargon and noun chains

Abstract words and chains of nouns instead of who does what.

- **Spot it:** jargon per 100 words from `text-measures.py` ("canonical", "authoritative", "material", "posture", "applicable", "durable"…), compared with the package's own plain files; slash compounds (`word/word`); sentences that pile up nouns ending in -ity, -ance, -ence or -tion.
- **Bad:** "You own intake and task bootstrap, current-behavior investigation, supported product/system scenarios, scope, desired and preserved behavior, acceptance criteria, requirements readiness and approval capture…". "Unverified currency." Calling a progress log a "ledger".
- **Correct:** "Set up the ticket." "Possibly outdated." "Progress log."

## 6. Invented rule names

A rule given a capitalised name or a "(mandatory)" label, as if it were law, instead of being stated.

- **Spot it:** `text-measures.py` counts backticked or capitalised names ending in "Rule", "Gate", "Check" or "Guardrail" and "(mandatory)" labels.
- **Bad:** "`Independent Origin Rule` (mandatory): the initiating trigger or governing contract must exist independently of the premise or mechanism under review." "`Spine Span Sufficiency Rule` (mandatory): …"
- **Correct:** the rule as a plain sentence: "A scenario needs a real trigger of its own: a user action, a system event, or a contract. The code path under review cannot be its own proof."

## 7. Padded lists

Lists of near-synonyms or every possible case, where one word or the two that matter would do.

- **Spot it:** a list of four or more items in one sentence; ask which items change what the agent does.
- **Bad:** "Interfaces, APIs, queries, commands, and reused service methods must follow ownership…". "add fallback, recovery, defensive, concurrency, or lifecycle machinery".
- **Correct:** "Each interface serves one owner and one subject." Name the items only when they need different handling.

## 8. Repetition

The same rule or content in more than one place: two files, two sections, or twice in one bullet. A rule or record with several owners is a design fault ([anti-pattern 4](package-anti-patterns.md#4-one-rule-fact-or-kind-of-record-in-several-places)); this entry also catches wording that repeats what its owner already says.

- **Spot it:** search the package for a distinctive phrase of each rule; count the places.
- **Bad:** "API, interface, query, and command shape should be derived from the ownership… / Interfaces, APIs, queries, commands, and reused service methods must follow ownership…" (two bullets, one rule). A skill's handoff payload list that restates the shared `handoff.md`.
- **Correct:** the rule once, at its owner; elsewhere a pointer: "Hand off as `handoff.md` describes."

## 9. Text about the file

A sentence about the file, its readers or who applies it, instead of the work.

- **Spot it:** each file's first lines, and every sentence that names the file or its readers ("this file", "used by", "applies it", "shared by").
- **Bad:** "This is the canonical shared design reference for the software engineering team. Use it for design work and technical review." "The writer applies it and the reviewer judges by it."
- **Correct:** the rule itself. The files that use it link it and say when to read it.

## 10. Textbook content

General knowledge any expert model has, written out as a tutorial.

- **Spot it:** is it general knowledge? Do real outputs cite it, or do agents open it (`text-measures.py --traces`, a search of the outputs)?
- **Bad:** "## Factory — Solves: controlled construction of objects… Best fit: boundary creation points…" (never cited in 383 tickets). "Example 1: CRUD Request Flow — A user submits an order from a frontend…" (cited once in 60 days).
- **Correct:** a short case from a real mistake, with how to notice it: "Case 2: one entry form traced, another left open… Notice it by: one example standing for every entry form."

## 11. Template ceremony and "Mandatory" on everything

Required sections, fields or steps that real use leaves empty, and "Mandatory" labels that lose their meaning because they are everywhere.

- **Spot it:** `text-measures.py --outputs` gives each template section's share of empty or "N/A" outputs; it also counts "(Mandatory)" labels. For each required field or step, name what breaks without it.
- **Bad:** design-spec sections "Derived Layering" (N/A in 96 % of 271 real specs), "Thin Entry Facades" (57 %), "Applied Patterns" (55 %). Eleven sections marked "(Mandatory)" in one template. A prerequisite made into five numbered steps.
- **Correct:** sections real outputs fill; one optional line for a case only some outputs need; "Mandatory" on the few sections whose absence breaks the next role.

## 12. Project specifics in a general package

One project's names, rules or data in a package other projects use.

- **Spot it:** search for repository names, product names, absolute paths and one project's domain words.
- **Bad:** "never equate non-`SUCCEEDED` aggregate status with global startup failure" (one product's migration rules in the general architecture process). "migrating learner state" in general design principles.
- **Correct:** "Before designing a migration, read the project's migration conventions (its `DESIGN.md` says where)", with the detail in that project's own document. Name a platform, product, company or project only when it changes the trigger, a file format, a tool or the behaviour. When an agent followed the project's document and the result was still wrong, fix that document, not the package.

## 13. Unused text

Files or sections agents rarely open and outputs never use.

- **Spot it:** `text-measures.py --traces` (runs that opened each file); a search of real outputs for citations of its parts.
- **Bad:** a 69 KB examples file opened in 24 of 130 designer runs, its tutorial examples cited once in 60 days.
- **Correct:** what is read and used. Cut the rest, unless it guards a rare but serious case the analysis names.
