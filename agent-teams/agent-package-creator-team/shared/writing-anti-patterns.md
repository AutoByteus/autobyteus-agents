# Writing Anti-Patterns

Write as you would tell a colleague who knows the craft: what to do first, what next, and what he cannot know.

Ask of every sentence, also in `agent.md`, descriptions and templates:

1. **What would an agent do wrong, or less well, without it?** Nothing: cut it. A sentence stays when it carries a condition, a boundary, a fact the agent cannot know, an action that cannot be undone, a lesson from a real mistake, or what a result is for and what makes it good.
2. **Is it said somewhere else?** Keep it at its owner and cut it here.
3. **Can it be simpler:** fewer words, plainer words, steps in order? Write the simpler sentence down. When the agent would do the same with it, take it.

`text-measures.py` counts the signs per file (size, jargon, negations, hedges, rule names, "Mandatory" labels), and with run records how often agents open a file and which template sections stay empty. A count is a lead, not a verdict. Look first at text that came in bulk and that no fix has touched since.

## 1. Narrated default behaviour

Telling a capable model what it does anyway.

- **Spot it:** question 1.
- **Bad:** "1. Identify the assigned task/reporting workspace and stable package identifier. Locate existing authoritative artifacts and history before creating files." Also: telling agents to read `AGENTS.md`, which they read anyway.
- **Correct:** leave it out.

## 2. Circling instead of steps

A process described by its qualities and purposes instead of the steps, in order.

- **Spot it:** a paragraph about a process that has no verbs telling the agent what to do first, then next.
- **Bad:** "Own the complete investigation–requirements–architecture loop so a conversation about the solution can refine evidence, intended behavior and technical design without transferring responsibility."
- **Correct:** "Your job: 1. Investigate. 2. Write the requirements and get them approved. 3. Design. 4. Hand off. Design starts after the requirements are approved."
- **Keep,** in one sentence at its step, who goes on with a result and what it must do for them: "The test plan lets a new tester start without asking you." In real runs, results got rough where this sentence was cut.

## 3. Defensive negation

Denying something no capable agent would do. The positive statement already says what to do; the "not" half adds a wrong idea the reader never had.

- **Spot it:** for each "not X", "never", "do not" and "rather than", ask whether a capable agent would plausibly do X without the sentence, and whether a real incident shows one did. Neither → it fails.
- **Bad:** "Requirements engineering and architecture design are separate phases, not separate agents." "Approval authorizes the requirements basis, not automatic implementation, review bypass or repository finalization." "Use the examples as guidance, not mechanical templates."
- **Correct:** the positive half only: "Design starts after the requirements are approved." Keep a prohibition a real mistake earned, with what to do instead: "Never stash, reset or commit in the user's checkout: its uncommitted work is the user's." Keep a "not" half that says how far a result goes or what makes it good: "Write an outline, not the finished text."

## 4. Hedges that hide the decision

A qualifier that leaves the agent to guess when the rule applies.

- **Spot it:** "as appropriate", "where applicable", "when relevant", "as needed", "materially", "proportionate(ly)", "if useful": name the condition it stands for.
- **Bad:** "Include important alternate, error, empty, permission, lifecycle, and recovery behavior only when it is supported and relevant." "Verify in proportion to the diff."
- **Correct:** the condition itself: "Check what the diff touched." "Add an error case when a supported scenario reaches it."

## 5. Jargon and noun chains

Abstract words and chains of nouns instead of who does what.

- **Spot it:** the jargon count ("canonical", "authoritative", "material", "posture", "applicable", "durable"…), compared with the package's own plain files; slash compounds (`word/word`); sentences that pile up nouns ending in -ity, -ance, -ence or -tion.
- **Bad:** "You own intake and task bootstrap, current-behavior investigation, supported product/system scenarios, scope, desired and preserved behavior, acceptance criteria, requirements readiness and approval capture…". "Unverified currency." Calling a progress log a "ledger". "Follow the bundled `agent-package-creation` skill as the authoritative workflow."
- **Correct:** "Set up the ticket." "Possibly outdated." "Progress log." "Follow `agent-package-creation`."

## 6. Invented rule names

A rule given a capitalised name or a "(mandatory)" label, as if it were law, instead of being stated.

- **Spot it:** backticked or capitalised names ending in "Rule", "Gate", "Check" or "Guardrail" and "(mandatory)" labels.
- **Bad:** "`Independent Origin Rule` (mandatory): the initiating trigger or governing contract must exist independently of the premise or mechanism under review." "`Spine Span Sufficiency Rule` (mandatory): …"
- **Correct:** the rule as a plain sentence: "A scenario needs a real trigger of its own: a user action, a system event, or a contract. The code path under review cannot be its own proof."

## 7. Padded lists

Lists of near-synonyms or every possible case, where one word or the two that matter would do.

- **Spot it:** a list of four or more items in one sentence; ask which items change what the agent does.
- **Bad:** "Interfaces, APIs, queries, commands, and reused service methods must follow ownership…". "add fallback, recovery, defensive, concurrency, or lifecycle machinery".
- **Correct:** "Each interface serves one owner and one subject." Name the items only when they need different handling.

## 8. Repetition

The same rule or content in more than one place: two files, two sections, or twice in one bullet. A rule or record with several owners is a design fault ([anti-pattern 4](package-anti-patterns.md#4-one-rule-fact-or-kind-of-record-in-several-places)); this entry also catches wording that repeats what its owner already says.

- **Spot it:** search the package for a distinctive phrase of each rule; count the places. Read each template beside the step that uses it, and a closing checklist beside the steps. For each tool the text names, read the tool's own description, in your tool list or the app's source: the agent sees it with every call. Without the description, keep the line. Then take each decision the agent makes (ask or decide, go on or stop) and list the sentences that push it the same way at the same point of the work, in whatever words.
- **Bad:** "API, interface, query, and command shape should be derived from the ownership… / Interfaces, APIs, queries, commands, and reused service methods must follow ownership…" (two bullets, one rule). A skill's handoff payload list that restates the shared `handoff.md`. A step that lists "title, URL, type, credibility, access" for a file whose template has a column for each. "`run_in_computer` takes `timeoutSeconds` from 1 to 600, by default 60": the parameter says that itself. "Ask only what the files don't answer." "Each question costs the user attention." "Decide small things yourself.": three pushes against asking. In a long text they hardly add up; in a short one the agent follows them too far and stops asking what it must.
- **Correct:** the rule once, at its owner; elsewhere a pointer: "Hand off as `handoff.md` describes." For a tool, only when and what for: "Set a longer timeout for a build." A file the agent makes is named in the step that makes it, also when a shared file shows the whole layout. What the file holds stands in its template, each field with the rule on filling it, and the step tells the agent to open the template: an agent whose step listed everything never opened it. Without a template it stands in the step. A push stands once, where the agent decides, with any condition only another of the sentences had. A gate stays at each action it controls: "ask before you publish" and "ask before you delete" are two. A closing checklist holds only what no step says.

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

- **Spot it:** `text-measures.py --outputs` gives each template section's share of empty or "N/A" outputs. For each required field or step, name what breaks without it.
- **Bad:** design-spec sections "Derived Layering" (N/A in 96 % of 271 real specs), "Thin Entry Facades" (57 %), "Applied Patterns" (55 %). Eleven sections marked "(Mandatory)" in one template. A prerequisite made into five numbered steps.
- **Correct:** sections real outputs fill; one optional line for a case only some outputs need; "Mandatory" on the few sections whose absence breaks the next role.

## 12. Project specifics in a general package

One project's names, rules or data in a package other projects use.

- **Spot it:** search for repository names, product names, absolute paths and one project's domain words.
- **Bad:** "never equate non-`SUCCEEDED` aggregate status with global startup failure" (one product's migration rules in the general architecture process). "migrating learner state" in general design principles.
- **Correct:** "Before designing a migration, read the project's migration conventions (its `DESIGN.md` says where)", with the detail in that project's own document. Name a platform, product, company or project only when it changes the trigger, a file format, a tool or the behaviour.

## 13. Unused text

Files or sections agents rarely open and outputs never use.

- **Spot it:** `text-measures.py --traces` (runs that opened each file); a search of real outputs for citations of its parts.
- **Bad:** a 69 KB examples file opened in 24 of 130 designer runs, its tutorial examples cited once in 60 days.
- **Correct:** what is read and used. Cut the rest, unless it guards a rare but serious case the analysis names.

## 14. Explaining a clear rule

A reason nobody needs, or examples of a word that is plain.

- **Spot it:** what stands after "because", "since", "so that", "this keeps", "such as", "for example", or in brackets. Take it out and read the rule again.
- **Bad:** "Use one canonical shared file plus symlinks so updates stay synchronized." "Use a Markdown link instead of a bare path. This keeps skills easy to navigate."
- **Correct:** "Keep one shared file, and a symbolic link to it in each skill." "Link files in Markdown." Keep a reason that helps to decide a case the rule does not name, or to follow a rule that looks wrong; keep an example that draws a boundary.

## 15. A vague limit on a result

"Short", "lightweight", "concise" or "minimal" about something the agent makes, without saying what it has to hold.

- **Spot it:** search for these words where the text speaks of a file, a plan, a report or a message.
- **Bad:** "Keep the test plan short." In a long text agents hardly noticed such a sentence. In the short one they followed it, and the results held too little to go on with.
- **Correct:** what it has to hold: "The test plan names each case with its data and expected result." When you make a text plain and it does not say what the file holds, cut the word and put nothing in its place. A real limit is a number: "One page."
