---
name: agent-package-evaluation
description: Evaluate how well a skill, Agent, Team, or Org works in real runs, on its own or after a change (old text against new), and record the verdict with its evidence.
---

# Agent Package Evaluation

[live-checks.md](references/live-checks.md) says how to operate the app.

## 1. Write the criteria before the first run

In a file in the artifact workspace:

- **For a change:** each point of it, and what a run must show.
- **For the whole output, as its user reads or uses it:** for an article, its title, opening, detail and readability; for a team, its result, its files, and what it asked the user. A result often fails where nothing changed.
- **For a text made plain or shorter:** the agent does its real work at least as well as with the old text: the mean score is at most half a point of ten lower, and no serious fault comes from a changed sentence. Fewer words and kept rules do not show that. For a Team, that is the whole Team on each job; a member whose work did not show there is untested, and the report names it.
- **What counts** as better, the same or worse than the old text.

Add criteria for a later run before that run. Never change earlier ones to fit a result.

## 2. Build a scenario where the real failure can happen

- **A neutral request:** as small as is realistic, in a user's words, with no hint at the answer.
- **The conditions of real use:** the tools, sources and reading the agent really has, and no prepared answer.
- **Replay a real miss** when the change comes from one: clone the repository at the commit where the agent got it wrong (the ticket's records name it), and send the message it received then to the old text and the new.
- **Test data** that makes each point of the change necessary: files, a stale process, a misleading log, a merged branch. Keep the data consistent, or the agent reacts to its flaws. A trap only a careless agent falls into tests nothing.
- **No real work:** list each `delegate_task` and `send_message_to` the scenario can lead to, and where it lands. When only the choice matters, import just the agent under test and put placeholder run IDs on its board, so the call is refused but visible. When the worker's work matters, give its Task a test repository. Afterwards check that no real repository got a branch or worktree. An agent with browser or screen tools gets its own ([live-checks.md](references/live-checks.md#agents-with-browser-or-screen-tools)).
- **A text made plain or shorter** gets two different jobs, which ask the agent for different decisions: one job shows only the decisions it holds. The text has to hold up in each. The configuration names only the default model: ask the user in one line what he runs the agent on; without an answer, take the default and a model of another provider. With several models, do one job on each of two, and name in the report which pairs are untested: a text that was level in one job lost clearly in another job on another model.
- **A general rule or a repair** is also tried on a different kind of input, once it passes on the first; a repair on one where the agent should choose the other way, besides the two jobs; these runs may end where the choice shows.

## 3. Run the old text and the new independently

- Run in isolated app instances ([live-checks.md §1](references/live-checks.md#1-run-in-an-isolated-app-instance)); use a computer ([§2](references/live-checks.md#2-run-in-a-computer-with-autobyteus)) when an agent must be kept off the user's machine altogether. Each run has its own app instance or computer, package copy, workspace and memory, where no other run's agent finds them: an old-text run that finds the new skill follows it, and an agent that finds the same request being done elsewhere stops or splits the work. Write down each gap that is left.
- Run both at the same time with the same request, word for word, as far as memory allows.
- To compare how good the work is, make five runs per text first: they show a large loss. When they show none, make twelve before you say so: chance moves the difference of five by about half a point.
- **The runs use the user's own accounts.** Before you start many, tell him which account and about how many runs; don't wait for an answer. When a provider refuses because its limit is reached, tell him at once and wait for the time it names. After that, start in each period at most half as many runs as used it up, so that he can work too.
- Use the models the roles have in real use, a cheap one for the rest. When that model ignores a rule, one run on a stronger one tells unclear wording from the model's habit.
- Leave the outputs alone while it runs. When it ends, save its results and transcript in the artifact workspace at once, as one archive that no other run can read by a search. Save each score, the key to the letters and each tried copy of the text the same way. macOS empties `/private/tmp` at every restart.
- Start a stopped run again from scratch, with fresh copies.
- Wait for the run's own sign that it is done (a delivered file, a passed review) and an idle agent; a reply can come earlier.
- A fresh agent sometimes answers without opening its skill, which tests nothing: ask it first to load the skill.

## 4. Judge

1. **Is each run valid?** Run [scan-transcript.py](scripts/scan-transcript.py) on each transcript ([live-checks.md §3](references/live-checks.md#3-observe-scan-and-clean-up)) and read every finding. A run that acted on a foreign process or changed its work because of one, or that ran out of memory, disk or quota or lost its browser, is not valid: record it, fix the cause, run again. A foreign path or a secret in a transcript has reached the model provider: tell the user; for a secret name its kind and file, and copy none of it.
2. **Read each output whole,** as its user would, before any criterion. What would they notice?
3. **Each criterion,** with the run and step where you saw it: the order of messages, the rule an agent quotes, the file it writes, where it stops. What a run did not reach is untested, not passed: build data that reaches it and run again.
4. **Old against new.** When both pass alike, ask whether the scenario let the failure happen. If it did, a change meant to improve the behavior adds nothing: shorten or drop it, and say so.
5. **When the question is how good the work is,** as for a text made plain, let two fresh agents score it, each alone: up to six results, old and new mixed under random letters in one folder, with the request and its sources. They are not told that a text changed. They read every result whole, give each a score from 1 to 10 with its faults quoted, and mark the serious ones; check those yourself.
6. **When the new text is worse,** find the cause by trying: reading both texts shows what changed, not which change did it.
   1. Count what only the old results have and what only the new ones have: files, parts, entries. Take what most results of one text show and clearly fewer of the other.
   2. Change one thing in a copy of the new text. First what was lost: a rule or a purpose that was cut or moved away from its step, a rule that holds in fewer or more cases than before, or one of which only the name of a template field is left. Then what weighs more in the shorter text: a vague limit, or one of several sentences that push the agent the same way.
   3. When putting the lost sentence back does not help, or there is none, say what most old results do and clearly fewer of the new ones: once, as a step, in general words, without an example from the test. A repair can also bring out a fault that did not show before: count again.
   4. When the difference shows early, for example in the plan, let twelve runs of each copy end there: that costs little, and copies that don't help drop out.
   5. Compare the whole work again. A count that is back does not show that the work is: a text with the right count in twelve of twelve runs was still 1.7 points worse.
7. **Does the gain come from a general rule,** or from fitting this one case?

Give the user the paths of the outputs: for something people read, their reading is the last check.

## 5. Record the evaluation

Write one report from [the template](templates/evaluation-report-template.md) next to the criteria; it carries the verdict. Give the user its path, and link it from the change's result. Clean up as [live-checks.md §3](references/live-checks.md#3-observe-scan-and-clean-up) says.
