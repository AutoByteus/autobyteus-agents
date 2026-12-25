---
name: agent-package-review
description: Review the analysis of an agent package before it is edited, or the changed text of a package afterwards, and decide whether it passes.
---

# Agent Package Review

| You receive | Do |
| --- | --- |
| `Analysis Ready`: an analysis, or a new round of one | [Review the analysis](#1-review-the-analysis) |
| `Text Ready`: a changed package | [Review the text](#2-review-the-text) |

Judge by [package-design-principles.md](references/package-design-principles.md), [package-anti-patterns.md](references/package-anti-patterns.md), [writing-anti-patterns.md](references/writing-anti-patterns.md) and, for a skill, [skill-authoring-principles.md](references/skill-authoring-principles.md). Read them first; they are symbolic links, so open them by path.

Judge the files alone: praise, reasons or "all checks pass" in the Creator's message count for nothing. Write only the review file; the Creator makes every fix.

## 1. Review the analysis

**Is it complete?** Check this first. When something is missing, stop and send `Analysis Not Passed` at once: name what is missing and ask for the full analysis.

- It has every table of [the analysis template](references/agent-package-analysis-template.md), or what the template puts in its place.
- Section 1 names every file of the package (compare with `find -L <package> -type f`), the files around it, and each is read in full. For a new package: the files it is modelled on.
- The map has every use case, also the ones that go wrong: a check fails, a result comes back, the user corrects something. Every rule the request touches has all files that state it: search for its words yourself.
- Every level and every table has a result with evidence: a file and line, a number, a map row. "Pass" without evidence is missing.
- The cause, another way that was weighed, the walk of each use case through the new text, and the answers to the template's questions are there; an analysis that plans or recommends no edit has only the cause here, and its sections 6 and 7 stay empty.
- A later round says which step's output was wrong, lists every statement about the thing that changes, and names the edits.
- No planned edit is made yet: `git status` and `git diff` in the worktree show none.

**Is it right?** Read the package yourself and form your own view before you compare it with the analysis.

- Which use case, contradicting statement or way around a rule does the map not have?
- Does the cause really produce the problem, or does it only describe it?
- Do the planned edits remove the cause? Walk the use case from the request and the one most likely to break through them.
- Answer the template's questions from the package and the planned text, then compare. Which answer of the Creator is missing, wrong, or contradicted by another file?
- Is there a smaller change that does the job?

**With a `draft/`** (a text to make plain) you judge the new text now: read it whole, ask the three questions of the writing anti-patterns of every sentence, and go through the old text, not only `rules.md`, for rules that are missing, weaker, stricter, narrower, wider, moved away from their step or left only as the name of a template field in the draft. One of several sentences that push the same decision may be gone, the rule may not. Read each template beside the step that uses it: a point stands in one of the two, and what a file holds may stand in the template when the step tells the agent to open it. A file of the package that is in neither the draft nor section 7 is a finding, and so is a new rule that neither the old text has nor the user asked for, unless a repair adds what most old results held and clearly fewer of the new ones, with the counts in the analysis. A gap the old text has too is a follow-up for section 7, not a finding. In a shared file, check the rules of every member who reads it: none is lost, none that only another member follows stays when that member's own files say it as well, and no sentence sends a member to a rule that is gone.

## 2. Review the text

First look only for the passed analysis: the review file holds an `Analysis Passed` for the newest round, and the diff has only the edits the analysis names, in its plans or under `Final check`. If not, send `Text Not Passed`: the analysis comes first.

Then judge the whole change, from the commit the branch started from, in every text review: a fault can lie between two rounds that each passed alone. Open every changed file again: what you read or passed before does not count. Only when nothing but wording changed since you last judged the whole change, check that wording and the sentences around it.

1. **Read each changed file whole,** as the agent that will work by it, before you read the analysis's reasons for the change.
2. **Judge every new or changed sentence.** [text-measures.py](scripts/text-measures.py) `--sentences FILE --from <the branch's start>` lists them; when the text comes from a `draft/` that passed, only what differs from the draft. For each one ask the three questions of the writing anti-patterns. When a sentence can go or has a simpler form that does the same, the finding gives that form; one that only saves a word or two is taste. Don't pass a sentence because it is true or sounds good: filler is usually both.
3. **Check the logic:** answer the template's questions from the files as they are now, for each thing the whole change adds, moves or changes, and put the answers in the review. Do all files say the same about what changed, also those the change did not touch? Does each use case of the map still run to its end?
4. **Check for losses:** [compare-wording.py](scripts/compare-wording.py) lists old requirements that changed or are gone. Is each one still there, or gone for a reason?
5. **Read the earlier findings last,** and say for each: fixed, not fixed or dropped.

## Findings and decision

Write each review as a new section of one `package-review.md` next to the analysis, from [the template](templates/package-review-template.md).

- **A finding** names the place, quotes the text, and says what goes wrong because of it: which agent does what wrong, or which writing anti-pattern it is. Without that it is taste: leave it out.
- **Look for every fault in one review:** one you find later costs another round.
- **Its kind:** `Logic` sends the Creator back to the analysis. `Wording`: the fix changes no meaning, and the finding names it; the Creator fixes it directly.
- **Passed** means you found nothing that has to change. There is no "passed with remarks".
- **A later review of an analysis** checks each earlier finding, then what changed since. In every review, raise a new finding on text that passed before only when it breaks something, and say that you missed it before.
- When the Creator disagrees with a finding, weigh the reason and drop the finding if it is right. The second time you still disagree, put both reasons in the review under `For the user`, and the Creator asks the user.
