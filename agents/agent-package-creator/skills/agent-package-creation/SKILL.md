---
name: agent-package-creation
description: Create, analyze, or update standalone skills, Agents, Agent Teams, and Agent Orgs, including skills their roles need.
---

# Agent Package Creation

Read [package-design-principles.md](references/package-design-principles.md), and for skill work [skill-authoring-principles.md](references/skill-authoring-principles.md). The analysis checks the package against [package-anti-patterns.md](references/package-anti-patterns.md) and measures its text against [text-quality-criteria.md](references/text-quality-criteria.md).

## Inputs and operation

Identify the requested outcome, repository and path, target kind (`skill`, `agent`, `team`, or `org`), users, constraints, approvals, and artifact workspace. Choose the source root and artifact workspace from the user's direction or confirmed repository conventions; if neither resolves them, ask before writing. When the package repository is public, keep the artifact workspace out of its commits, in a folder the repository ignores (such as `tickets/` here) or outside it: analyses, results, and evidence carry absolute paths and the user's data.

Use three operations:

- `create`: establish a new target; record `update_intent: new-package`.
- `analyze`: review an existing target without changing it, when the user asks to analyze, review, or audit it. The analysis file is the result.
- `update`: change an existing target; record the user's reason as `update_intent` (for example `extend`, `repair`, `optimize`, or `simplify`). Write the analysis before editing.

Target kind is separate from operation. If an identity already exists, inspect it; use `update` when the user asks for a change and `analyze` when they ask only for a review, unless the user confirms a distinct target. Preserve accepted behavior outside the approved change.

**Small change:** when the request names the exact edit and the edit changes no rule's meaning, route, role, or file structure, take the short path. Small means, for example, a tool added to or removed from `agent-config.json` with at most one line saying when to use it, a typo or a clearer word that keeps the meaning, a broken link or a stale name, or a config value such as a model. Read only the files you edit, plus the tool's own description when you write a line about a tool (its definition in the source, or the request's words): the line says only what that description says, and when you cannot find one, add the tool with no line and say so. Skip the references, the full read, the analysis, the live evaluation, and the result file. Make the edit, run the checks the changed files need (JSON parse, [check-links.py](scripts/check-links.py), `check-private-info.py --staged`), deliver it as step 5 says with the diff summary and checks in the pull request as the result, and report in a few lines. When the edit turns out to need a decision (it conflicts with a rule, its owner is unclear, or it changes what a role does), switch to `update`.

Before `analyze` or `update`, build the full picture, as an experienced reviewer would before judging anyone's work. Fetch first and read the target branch (`origin/<branch>`) or a fresh worktree from it, not a local checkout that may be behind. Read in full every file of the affected package (`agent.md`, config, every skill with its references and templates), the containing Team or Org files, the shared files they link to, and the sibling members the change affects. A search shows where a phrase is, not how the package works. A read stays valid while the files' full text is still in your conversation. For the next request on the same package, read again only what is no longer there (for example after the conversation was summarized) and what changed since; a diff from the commit you read shows that. Base findings and designs on that read, and list the files read in the analysis. When the question is how an agent or team behaved in real runs, or the user refers to earlier changes, call `search_memory` with a sentence describing it, and read the cited journal lines at their path before you rely on a snippet; the journals are the user's private data, so read them in place and quote nothing from them in a package. If it says the index is not built, say so.

When material scope, behavior, ownership, or removal is unresolved, surface a requirement or approval gap before making that decision. Before asking the user anything, check the question against the user's files and a realistic day of their work, decide what those settle and report the decisions in the result, and ask only where a wrong guess would make the result unusable, in one short line. Follow repository-specific artifact, branch, worktree, approval, and finalization instructions where they apply.

When the user corrects you during the work, find the step whose output was wrong (the read, the map, the check, the cause, the design), go back to that step, and redo the work from there, revising the analysis; do not patch only the point the correction names.

## Workflow

### 1. Map the target

For `create`, establish the intended behavior and required outputs from the request and confirmed repository conventions, and map the package you will write the same way as below. Start from one Agent with one skill, and propose more skills or Agents only as [principles §1](references/package-design-principles.md#1-choose-the-package-boundary-from-the-work) describes, with the reason in the result's design decisions.

For `analyze` and `update`, the output of this step is sections 1 and 2 of the analysis: the files read, and the map of the package as it is. The map covers:
- every use case from its trigger to its stop or recovery: each role's input, owned work, output, quality gate and handoff, and for a skill its trigger, work, outputs, validation and stopping condition;
- every kind of record the roles write or read, with its writer, readers and home;
- every rule the request concerns, with every file that states it.

Also map the routes and addresses, skill ownership and attachment, and the coordinator or intake owner where one applies. Team coordinator registration does not create duties by itself; an Org has no coordinator field. Map the request's own case as one use case among the others. When the request proposes a fix, the proposal frames the question, not the answer.

### 2. Write the analysis (`analyze` and `update`)

Before editing any package file, write one `agent-package-analysis.md` in the artifact workspace from [agent-package-analysis-template.md](templates/agent-package-analysis-template.md), its sections in order: each one is the input of the next. If this task's workspace already has an analysis of the same target, revise that file instead of adding another.

1. **Files read and the map** (step 1).
2. **The quality check of the package as it is.** Judge every row of the map in its verdict columns by the principle each names: a use case that leaves a result unrouted or redoes work a recorded result still covers; a kind of record that several roles write into several homes while a reader needs them together; a rule with several owners or statements that disagree. Then collect the levels of [principles §4](references/package-design-principles.md#4-apply-one-authoring-standard) from the flow down to the lines (and [skill-authoring-principles.md](references/skill-authoring-principles.md) for skills). Run the detection checks of the [anti-patterns](references/package-anti-patterns.md) that apply. Measure every file of the affected package, not only the text the request is about, against the [text-quality criteria](references/text-quality-criteria.md) with [text-measures.py](scripts/text-measures.py), and fill the Text quality table: level 5 is judged from it. Record every level's result, including "nothing found". Do not design yet.
3. **The cause.** The highest failing level, its owner, and how it produces the problem the request reports ([principles §8](references/package-design-principles.md#8-update-and-restructure-safely)); for a review, the user's question.
   - When the request comes from a bad result, read the result first, name each failure in it, and trace each to the rule, default or missing rule that produced it.
   - When the package's history shows the same kind of correction before, the cause is what produces the behaviour: the record the role fills, its first step, what a review asks, who checks whom, what the role is never asked. A change that is only a new sentence leaves that cause untouched.
   - For a problem seen in a project's work, find who owns the rule that failed. Packages are general and run on other people's projects, and each project keeps its own rules in its own files (its `TESTING.md`, `DESIGN.md`, `RELEASE.md`). When the agent followed the project's document and the result was still wrong, the fix belongs in that document, which the project owns, and the package stays as it is.
4. **The design,** from the cause.
   - Fix the highest failing level first. When the structure no longer fits, restructure first and put the fix inside the new structure; when every level passes, the fix stays as small as it is: the smallest coherent delta on a structure that fits.
   - Replace the sentences the change makes unnecessary.
   - Weigh at least one alternative, the request's own proposal among them, and keep the existing behavior that must stay intact.
5. **The quality check with the design in it.** The same levels on the package as it will be, with each changed file's size before and after. Everything the check finds in the affected package is fixed in this update.
6. **The planned changes,** structure first. Run the read-only checks from step 4 that the findings rely on and record the observed results.

- **`analyze`:** Change no package file. Leave recommended changes unapplied, since applying them is a later `update` the user must request. Continue at step 5 with the analysis as the result.
- **`update`:** If the analysis exposes an unresolved material decision, record `Requirement Gap` in it and continue at step 5. Otherwise apply the planned changes in step 3.

### 3. Create or update canonical files

For `create`, write the required definition files at the confirmed location, plus only the roles, skills, references, templates, scripts, or assets that own necessary behavior. For `update`, change the canonical owner of each affected rule, remove paths made obsolete by the approved design, and reconcile bindings, member references, routes, and links.

Write each change by the shared authoring standard, the same one an analysis judges with.

- **Skill:** Write or update `SKILL.md` and justified local resources. Place, name, and attach it as [principles §5](references/package-design-principles.md#5-attach-skills-deliberately) describes, and write it by [skill-authoring-principles.md](references/skill-authoring-principles.md). If the request targets only an existing skill, leave Agent identity and Team/Org routing unchanged unless the binding or contract actually changes.
- **Agent:** Write `agent.md` and `agent-config.json` with an explicit tool list and `skillNames` (empty when no skill is needed). Semantic memory needs no key: every agent has it ([principles §2](references/package-design-principles.md#2-design-responsibilities-before-files)). Put detailed specialist procedure in an attached skill when needed; a simple Agent may keep a compact work contract in `agent.md`.
- **Team:** Write `team.md`, `team-config.json`, and the definitions of team-local members, each owning what [principles §3](references/package-design-principles.md#3-give-each-rule-one-authoritative-file) gives it.
- **Org:** Write `org.md`, `org-config.json`, and any org-local members, as §3 and §7 describe. Verify shared references against the available catalog rather than copying the shared member.

Design handoffs as [package-design-principles.md](references/package-design-principles.md) §2 and §6 describe. Keep human documentation navigational rather than a competing runtime procedure.

**Keep private information out of public packages.** Other people install and clone a public package repository, so a package there carries nothing private about the user: names, contact details, employers or clients, CV and application material, personal plans such as looking for work or approaching investors (even as a reference to a private Task or team), family and friends, journals and chats, home-folder paths, secrets, private repository names, or data from private repositories and server data. Material from a private source or from the user's own work enters a public package only generalized (neutral names, `/Users/<user>/`, `user@example.com`); otherwise it stays in a private repository. Check such material with [check-private-info.py](scripts/check-private-info.py) `PATH...` before you copy it in; an audit of a repository's history runs the same patterns over every blob reachable from the remote's branches, tags and pull-request refs. The user's own terms (names, accounts, private repository names, personal topics) are in a private list outside the repository, which the script's `--help` locates; when the script reports none, tell the user, and add a private term you meet to that list, never to a public file.

### 4. Validate and recover

Validate what the selected kind and changed files require, and record observed evidence:

- **Any skill:** check frontmatter/name/description, links with their `#anchors` ([check-links.py](scripts/check-links.py)) and referenced paths, unfinished placeholders, and the available standard skill validator. Run focused checks for changed scripts, and confirm the skill's claimed outputs and tool dependencies are supported. Check that frontmatter, body, references, and attachment describe one effective trigger and behavior, not conflicting variants. For an update, compare the previous trigger, outputs, approvals, recovery, and stopping condition with the revised ones. For bundled skills, verify explicit `skillNames` attachment.
- **Any changed Agent/config:** parse JSON; check Agent frontmatter, tool/skill wiring, and folder/name alignment.
- **Team/Org:** check member references and rooted addresses; for a Team, confirm its coordinator is a member, and that each sender–recipient pair has one handoff entry (a new route between a pair that already has one adds a rule to that entry; AutoByteus refuses to load a Team with a duplicate pair); for an Org, check shared versus org-local placements and child-Team boundaries. Check that every outcome a role hands off has a destination in the containing config, or that the package states which parent provides it and what happens when the package runs on its own. Check that no role forbids user-directed collaboration. Record catalog availability or its absence truthfully.
- **All kinds:** compare definition, config, skill, references, templates, and human docs for one owner per rule, no stale names or competing routes, and a diff contained to the approved scope. When the change restructures files or the documents a role produces, map every old file, section, field, and name to its new home, so the restructure loses no check, and update every link to a moved or renamed file. Then compare each reworded or merged statement with its original: the requirement words (must, should, never, only, do not), qualifiers, and named cases should survive, and two statements merge only when they said the same thing. [compare-wording.py](scripts/compare-wording.py) lists the sentences to read. Run the detection checks in [package-anti-patterns.md](references/package-anti-patterns.md) that apply.
- **Real use:** evaluate every change in a live app on the final text with the `agent-package-evaluation` skill, unless it is a small change or the user says that this change needs no evaluation; record that in the result. Without a run, nothing shows the change works. Use a small realistic scenario, observed from the agents' messages and files, old text against new. Wording is silent when it is wrong, so a live run catches what reading does not; a run on earlier text does not verify later text. Check the change as a whole, once, on its final text, not after each sentence; run again only when a fix changes what the agents should do.
- **A rule in a set of rules:** when an incident or request would add or change a rule in a set others apply, such as a team's design principles or a review standard, first ask which general practice of the field it shows, and whether the set already states it. Each rule in such a set states a general practice, not a case: for design principles, an established architecture practice that makes design, implementation and review better in every project. When the set already states the practice, add no rule: record the incident as an example, put a project-specific lesson in that project's own documents, and at most name the missed form in the existing rule's words. When the change does add or change a rule, read the whole set again. Check the rule against every rule, exception, example and template line on the same ground: it contradicts none, including an exception the set already allows; it does not restate a rule that has a home; it uses the set's words. Then judge it as an experienced practitioner of that field: is it established good practice, does it improve the work of everyone who applies it (for design principles: designing, writing code and reviewing), and where would following it to the letter do harm? Fix what this finds, and record in the result what each rule was checked against.
- **Final review:** run the quality check of step 2 again on the changed package, as a reviewer would, with the Text quality table for the changed files. If it finds problems, update the text and check again; hand off only when it finds none.

Correct an in-scope canonical owner and rerun affected checks. When a finding shows a fault in a package that the principles and anti-patterns did not describe, add an anti-pattern entry, or extend the one with the same cause, in the same update; then run that entry's detection check across the repository and list every other instance in the result as a follow-up. When it shows a mistake in this method (a step skipped, a record that did not ask the question), change the step or the analysis template that let it happen, not the anti-patterns. When intent or approval is missing, topology must be reconsidered, or an external dependency prevents safe work, record the matching status (step 5) instead of completing. Do not claim a runtime registration or catalog check that was not observed.

### 5. Persist, deliver, and route the result

For `analyze`, the analysis file from step 2 is the result; for a small change, the pull request. For `create` and `update`, write one result from [agent-package-result-template.md](templates/agent-package-result-template.md); an `update` result links its analysis. Record observed validation and limitations. Give the analysis or result one status:

- `Completed`: for `create` and `update`, the approved change is applied, reconciled and validated; for `analyze`, the analysis covers the requested scope with evidence, its recommendations unapplied.
- `Requirement Gap`: intended behavior, acceptance criteria or an approval must be clarified.
- `Design Impact`: ownership, topology or a boundary must be revised before the package can proceed.
- `Blocked`: an external dependency, an unsafe workspace, an unavailable input or tool, or another blocker outside the package prevents safe work.

`Pass` and `Fail` name a validation sub-result, never the outcome.

Before every commit to a public package repository, run `check-private-info.py --staged` (the repository's `.githooks/pre-commit` runs it when enabled) and fix every finding before committing. Never bypass it with `--no-verify`; mark a line `privacy-check: allow` only when its text is public and general. The script names the file, line, and kind without the text; keep it that way in messages and results. Before pushing, list `origin/<branch>..HEAD` and push only when it holds exactly the intended commits; build the change on a fresh branch from the remote when the local branch carries other work.

Until the change passes step 4, it lives on its branch: every check the change needs, and an evaluation that shows the change working as intended (better than the old text, where they were compared). A pull request says the change is proven, so open it only then; when the user wants to read the wording before the evaluation, give them the branch's diff (a compare link or a diff file). Then deliver the change the way the repository works, usually that pull request, and merge it yourself. The evidence is the approval, so do not ask the user to approve the merge. Ask first only when the evaluation could not run, was inconclusive, or showed something worse, when the user waived the evaluation, or when the user asked to review that change. Do not publish, release, or deploy beyond the merge without the user's explicit authorization.

When you merge a pull request, bring the user's local checkout up to date right away, and check that it is then neither behind nor ahead of the remote: installed skills run from it, and every running agent whose skill folder changed receives a skill-update notice listing the changed files. So a change reaches running agents only through that update, and a file a role links but does not use shows up as noise in its notices. If uncommitted local work overlaps the merged files, preserve it first on a named branch and as a patch, then update, re-apply it, and say where it is. When the re-apply conflicts because the merge changed the same lines, keep the merged text and re-apply the local change by hand; the branch and patch keep the original. Never discard local work.

Then hand off as `agent.md` and [principles §6](references/package-design-principles.md#6-design-team-coordination-and-routing) describe, with absolute paths in the message.

## Complete-result standard

For `create` and `update`, the requested definition is created or updated at its canonical boundary, reconciled with any containing package, and supported by observed validation and a durable result. For `analyze`, one durable analysis covers the requested scope with evidence and leaves the package unchanged. In every case, a gap or blocker that prevented completion is recorded truthfully instead.
