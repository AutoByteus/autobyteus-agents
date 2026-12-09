# Text Quality Criteria

### 8. Instructing default runtime behavior

- **Incident:** The shared design rule told agents to look up `AGENTS.md`, which agents read by default.
- **Breaks:** [§4](package-design-principles.md#4-apply-one-authoring-standard), economy: remove words that change no action.
- **Instead:** Instruct only what the runtime or role would not do anyway.
- **Detect:** For each instruction, ask whether the agent would behave differently without it.

### 6. Project specifics in a reusable skill

- **Incidents:** A team skill hard-coded one project's migration guide for every project; a missed test was blamed on the API/E2E skill although the engineer had followed the project's own `TESTING.md` exactly (2026-10-20).
- **Breaks:** [Ground and prioritize instructions](skill-authoring-principles.md#ground-and-prioritize-instructions): name a project only when it changes behavior.
- **Instead:** Point to the project's own guidance (for example its `DESIGN.md` or `TESTING.md`) and let the project link its documents. When a project problem proposes a package change, fix the project's document when the agent followed it, and leave the package general.
- **Detect:** Search skills for repository names, absolute paths, and product names. For a problem from project work, check the agent's own record against the project document it followed before changing the package.

### 7. Over-structuring what people write naturally

- **Incidents:** Task descriptions got required fields and a prerequisite became five numbered steps (2026-10-19); an eight-step intake and a debugging guide restated what live runs showed the model did from the purpose alone. The user: "you're giving some kind of instruction they don't even need" (2026-10-20).
- **Breaks:** [Write the operating contract](skill-authoring-principles.md#write-the-operating-contract): prescribe exact structure only where the operation is fragile.
- **Instead:** Describe what a good result contains; keep tracking data (dependencies, order) in the role's own records. State the purpose, the boundary, and the few things that must happen; trust a capable model with the rest. Spell out exact steps only where there is one safe way: a tool that behaves surprisingly, an irreversible action, a fixed format another system parses.
- **Detect:** For each required field or template, name what breaks without it; if nothing does, make it guidance. For each step in a list, ask whether a capable model would do it anyway from the purpose, or whether another part of the skill already says it; if so, cut it.

### 14. Writing in jargon instead of plain actions

- **Incident:** Guidance used "unverified currency", "proportionate" about 20 times and slash compounds (2026-10-07); a progress log was called a "ledger" (2026-10-18).
- **Breaks:** [§4](package-design-principles.md#4-apply-one-authoring-standard), clarity and plain language: name the actor, action, and result in everyday words.
- **Instead:** Say what to do. Use a short list when there are several criteria, and a concrete check instead of "proportionately".
- **Detect:** Search changed text for slash compounds (`word/word`), vague qualifiers ("proportionate", "appropriate", "as needed", "relevant"), and sentences that pile up nouns ending in -ity, -ance, or -ence; for each, ask what exactly the agent does.

### 42. Text that describes the file instead of the work

- **Incident:** Every shared file of a writing team opened with who uses it ("The writer applies it and the reviewer judges by it"), and the Creator's own references opened the same way; the user: if you have a principle, state the principle (2026-11-16).
- **Breaks:** [§4](package-design-principles.md#4-apply-one-authoring-standard), the lines: each line changes what the agent does.
- **Instead:** State the rule. The files that use it link it and say when to read it; what a file is for shows in its name and its content.
- **Detect:** Read the first lines of each file and every sentence that names the file itself, its readers or who applies it ("this file", "used by", "applies it", "shared by"); ask what the agent does differently because of it.
