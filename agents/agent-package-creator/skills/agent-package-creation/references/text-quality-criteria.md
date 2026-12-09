# Text Quality Criteria

Each line of a package must change what an agent does. Every `analyze` and `update` measures each file of the affected package against these criteria, and writes the analysis's **Text quality** table: one row per place that fails, and for a criterion with no failure, one row with the measurement that shows it is clean. A criterion without a measurement is not checked.

**Where to look first:** text that came in bulk and no fix has touched since. [text-measures.py](../scripts/text-measures.py) gives each file's size, jargon per 100 words and line ages (`git blame`). With run records it also gives how often agents open each file, and how often each template section is empty in real outputs.

## 1. Narrated default behaviour

Text that tells a capable model what it does anyway: steps of normal work, "understand the request", "identify the task", a purpose restated as a list of duties.

- **Measure:** for each paragraph or step, ask what the agent would do wrong without it. Nothing → it fails.
- **Bad:** "Own the complete investigation–requirements–architecture loop so a conversation about the solution can refine evidence, intended behavior and technical design without transferring responsibility." Also: "1. Identify the assigned task/reporting workspace and stable package identifier. Locate existing authoritative artifacts and history before creating files." Also: telling agents to read `AGENTS.md`, which they read anyway.
- **Good:** "Your job: 1. Set up the ticket. 2. Investigate. 3. Write the requirements and get them approved. 4. Design. 5. Hand off. Design starts only after the requirements are approved." Keep only what the model would not do by itself: a project fact, a boundary, an irreversible action, a lesson from a real mistake.

## 2. Textbook content

General knowledge any expert model has, written out as a tutorial: a CRUD flow, design patterns, what a factory or a repository is.

- **Measure:** is it general knowledge? Do real outputs cite it, or do agents open it (`text-measures.py --traces`, a search of the outputs)?
- **Bad:** "## Factory — Solves: controlled construction of objects… Best fit: boundary creation points… Avoid: turning a factory into a service locator" (never cited in 383 tickets). "Example 1: CRUD Request Flow — A user submits an order from a frontend…" (cited once in 60 days).
- **Good:** a short case from a real mistake in the project's own work, with how to notice it: "Case 2: one entry form traced, another left open… Notice it by: one example standing for every entry form." Keep the one non-obvious line of a textbook section, at the rule it belongs to.

## 3. Repetition

The same rule, or the same content, stated in more than one place: two files, two sections, or twice in one bullet. A rule or record with several owners is a design fault ([anti-pattern 4](package-anti-patterns.md#4-one-rule-fact-or-kind-of-record-in-several-places)). This criterion also catches wording that repeats a rule its owner already states.

- **Measure:** search the package for a distinctive phrase of each rule; count the places.
- **Bad:** "API, interface, query, and command shape should be derived from the ownership… Interfaces, APIs, queries, commands, and reused service methods must follow ownership…" (two bullets, one rule). A skill's handoff payload list that restates the shared `handoff.md`.
- **Good:** the rule once, at its owner; elsewhere a pointer: "Hand off as [handoff.md] describes."

## 4. Jargon and noun chains

Abstract words and chains of nouns instead of who does what.

- **Measure:** jargon per 100 words from `text-measures.py` (words such as "canonical", "authoritative", "material", "posture", "applicable", "durable", "proportionate"). Compare with the package's own plain files. Also look for slash compounds (`word/word`) and sentences that pile up nouns ending in -ity, -ance, -ence or -tion.
- **Bad:** "You own intake and task bootstrap, current-behavior investigation, supported product/system scenarios, scope, desired and preserved behavior, acceptance criteria, requirements readiness and approval capture…". Also: "unverified currency"; "proportionate" about 20 times; calling a progress log a "ledger".
- **Good:** "Set up the ticket"; "possibly outdated"; "check what the diff touched"; a short list when there are several criteria.

## 5. Text about the file

A sentence that describes the file, its readers or who applies it, instead of the work.

- **Measure:** read each file's first lines and every sentence that names the file itself or its readers ("this file", "used by", "applies it", "shared by").
- **Bad:** "This is the canonical shared design reference for the software engineering team. Use it for design work and technical review." Also: "The writer applies it and the reviewer judges by it."
- **Good:** the rule itself. The files that use it link it and say when to read it.

## 6. Template ceremony and over-structure

Required sections, fields or numbered steps that real use leaves empty, or that a capable model would produce anyway.

- **Measure:** the share of real outputs in which each template section is empty or "N/A" (`text-measures.py --outputs`). Also: for each required field or step, what breaks without it.
- **Bad:** design-spec sections "Derived Layering" (N/A in 96 % of 271 real specs), "Thin Entry Facades" (57 %), "Applied Patterns" (55 %). Five "Check" sections that repeat a trigger table the spec already fills. A Task description made into required fields; a prerequisite made into five numbered steps.
- **Good:** sections that real outputs fill; a section only some cases need, as one optional line; one table where five checks restated it. Prescribe exact structure only where the operation is fragile.

## 7. Project specifics in a general package

One project's names, rules or data in a package other projects use.

- **Measure:** search the package for repository names, product names, absolute paths and one project's domain words.
- **Bad:** "never equate non-`SUCCEEDED` aggregate status with global startup failure" (one product's migration rules in the general architecture process). Also: "migrating learner state" in general design principles.
- **Good:** "Before designing a migration, read the project's migration conventions (its `DESIGN.md` says where)". Name a platform, product, company or project only when it changes the trigger, a file format, a tool or the behaviour. The detail goes into that project's own document. When an agent followed the project's document and the result was still wrong, fix that document, not the package.

## 8. Unused text

Files or sections that agents rarely open and outputs never use.

- **Measure:** `text-measures.py --traces` (runs that opened each file); a search of real outputs for citations of its parts (principle, example or case numbers, section names).
- **Bad:** a 69 KB examples file opened in 24 of 130 designer runs, its tutorial examples cited once in 60 days.
- **Good:** what is read and used. Text that is not used is cut, unless it guards a rare but serious case that the analysis names.
