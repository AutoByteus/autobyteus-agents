---
name: agent-package-quality-check
description: Analyze a skill, Agent, Agent Team or Agent Org before anything in it changes - read it whole, map it, judge its logic and every sentence, find the cause, plan the change. Use it before every edit that changes the meaning of a package, the first and every later one, for the final check, and to review a package without changing it.
---

# Agent Package Quality Check

| When | Do |
| --- | --- |
| A request to create, update or review a package | Steps 1 to 7 |
| Later in the work: a check or a run failed, you or the user have a new idea, the user corrects you | [A new round](#a-new-round), before the next edit |
| The request is about the words: too long, hard to read, no value | Steps 1 to 7, with [a text to make plain](#a-text-to-make-plain) |
| An edit that changes no meaning, at any time: a typo, a broken link, a clearer word, one sentence cut that says again what another one says | No round. Make it, and add a line under `Final check` when the work has an analysis. After `Text Passed`, hand it off as `Text Ready` again |
| The planned change is written | [The final check](#the-final-check) |

Write the result as you go into one `agent-package-analysis.md` in the artifact workspace, from [the template](templates/agent-package-analysis-template.md). Each step needs the one before it. When the workspace already has an analysis of this package, continue that file.

Judge by [package-design-principles.md](references/package-design-principles.md), [package-anti-patterns.md](references/package-anti-patterns.md), [writing-anti-patterns.md](references/writing-anti-patterns.md) and, for a skill, [skill-authoring-principles.md](references/skill-authoring-principles.md). Read them before step 3; they are symbolic links, so open them by path.

## 1. Read everything

- Fetch, and read `origin/<branch>` or a fresh worktree of it: a local checkout may be behind.
- Read in full: every file of the package, the Team or Org files around it, the shared files they link, and the members the change affects. A search shows where a phrase is, not how the package works.
- What is still in your conversation in full counts as read; read the diff since then.
- When the question is how agents behaved in real runs, or the user refers to earlier work, use `search_memory` and read the lines it cites. Journals are the user's private data: quote nothing from them in a package.

## 2. Map how it works

- **Every use case,** from what starts it to where it stops: who does what, which record is written, who gets the result, and what happens when it fails.
- **Every kind of record:** who writes it, who reads it, where it lives.
- **Every rule the request touches,** with every file that states it.

The case in the request is one use case among the others, and a fix it proposes is one option for step 6. For a new package, map the one you will write.

## 3. Judge the logic

Judge the map and the files by the five levels of [principles §4](references/package-design-principles.md#4-apply-one-authoring-standard), from the flow down, and run the anti-pattern checks that apply. Write a result for every level, also "nothing found". Design nothing yet.

## 4. Judge every sentence

[text-measures.py](scripts/text-measures.py) `--sentences FILE` prints a file's sentences with numbers. For each sentence of each file the change touches, ask the three questions of the [writing anti-patterns](references/writing-anti-patterns.md). Record how many you read, and each one that does not stay. Measure the package's other files with the same script, and read any that stands out in the same way.

## 5. Find the cause

Name the highest level that fails and how it produces the problem; for a review, answer the user's question.

- **A bad result:** read the result first, and trace each failure in it to the rule, or the missing rule, that produced it.
- **A problem that came back after an earlier fix:** more words on the same point will not fix it. Look for what makes the agent act this way: the record it fills, the step it starts with, what a review asks.
- **A problem in one project's work:** when the agent followed the project's own document and the result was wrong, fix that document; the package stays as it is.

## 6. Design the change, then judge the design

- Fix the highest failing level first. When the structure no longer fits, change it first ([principles §8](references/package-design-principles.md#8-update-and-restructure-safely)). When everything passes, make the smallest change that does the job, and take out the sentences it replaces.
- Compare with at least one other way, the request's own proposal among them.
- **Walk every use case of the map through the new text,** step by step.
- **Answer the template's questions for each thing the change adds, moves or changes.** Where no sentence answers, or two places disagree, change the design.
- **A rule that joins a set others apply** (design principles, a review standard) states good general practice of the field, not this case. When the set already says it, add nothing: record the case as an example, or in the project's own documents. Otherwise read the whole set again: the new rule contradicts none and repeats none, exceptions and examples included.

## 7. Plan the edits

List the edits by file, structure changes first. Fix everything the check found in this package now; another package gets its own Task. A decision only the user can make, one where a wrong guess would make the result unusable, is a `Requirement Gap`: ask it in one short line, after checking that their files and normal use don't answer it.

The analysis is complete. Go on as `agent-package-creation` describes; when the user asked only for a review, change nothing.

## A text to make plain

It covers all the agents of the package read: `agent.md`, the descriptions, `team.md` or `org.md`, every `SKILL.md`, reference and template. "The skill texts" in a request means all of these. When the user names one agent of a Team, it covers that agent's own files and the Team's shared files it reads. In those, a rule for any member counts: read the other members' files too. Go through the shared file rule by rule: one that only another member follows goes when that member's own files say it as well, and stays when they don't. When a sentence in those files still sends the member to the shared file for it, correct that sentence. A section number they name stays. A file that other packages use too stays as it is unless the user names it; list the filler you see there in section 7, as a follow-up.

1. In step 4, list the rules of the old text in `rules.md` next to the analysis, each with its line: everything that changes what the agent does or how good its result is, or that it cannot know. Keep each as wide and as strong as it is: a general rule is more than the case named with it, and a purpose, a default or a preference is not a limit. Its condition belongs to it, with whom or what it is about: "when the whole order is late" is not "when parts of an order are late".
2. In step 6, put the old text away and write the new one from the list, into `draft/` next to the analysis: the work as steps, in order, each rule at its step, and each file the agent makes named in the step that makes it. What a file holds goes into its template: the whole rule, not only the name of a field.
3. Ask the three questions of every sentence of the draft, and again after each pass that changed something.
4. Mark each rule in the list: where it stands now, or why it went. A rule that got weaker, stricter, narrower or wider has not been kept: compare its condition with the old line, word by word.

Apart from what the user asks to change, the new text asks for the same as the old one. Where two old rules contradict each other, settle it and name it in section 7. A rule you find missing goes there as a follow-up, not into the text.

After the review, compare the agent's real work with the old text and the new, as `agent-package-evaluation` describes: comparing rules does not show whether it works as well. Where the work got worse, start a new round, find the cause as that skill describes, repair it and compare again. A repair may add a rule the old text does not have, when the old results held what it asks for and the old sentence alone does not bring it back. Name in the result what a repair added or took out. When no cause is found, or the work is still worse after two repairs, the old files stay, and the result says so: sentences that each look needless can carry the work together. When the user wants no live test, say in the result that the work was not compared.

## A new round

Add `## Round N` to the analysis, before `## Final check`, and before you edit:

1. **What happened,** and which step's output was wrong: the read, the map, a judgement, the cause or the design. Go back to that step and correct its part of the analysis.
2. **Every statement about the thing you will change,** in every file. Do they agree? Is there a way around it?
3. **The design,** walked through the use cases it affects, with the questions answered for what it changes, as in step 6.
4. **The edits by file,** with each new sentence judged as in step 4.

The failure or the remark shows one place; the round looks for the others. Then go on as after step 7.

## The final check

Do steps 3 and 4 again on the changed files, as if someone else had written them, and add the result to the analysis. A fault in the logic starts a new round. The change is ready when you find nothing.

## When this check missed something

The user or the reviewer finds a fault that this check let pass: add an entry to the anti-patterns, or extend the one with the same cause, run its check over the repository, and list what else it finds as follow-ups. When a step was skipped or did not ask the question, change that step.
