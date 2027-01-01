---
name: agent-package-evaluation
description: Evaluate how well a skill, Agent, Team, or Org works in real runs, on its own or after a change (old text against new), and record the verdict with its evidence.
---

# Agent Package Evaluation

## 1. Write the criteria before the first run

In a file in the artifact workspace:

- **For a change:** each point of it, and what a run must show.
- **For the whole output, as its user reads or uses it:** for an article, its title, opening, detail and readability; for a team, its result, its files, and what it asked the user. A result often fails where nothing changed.
- **For a text made plain or shorter:** the agent does its real work at least as well as with the old text: the mean score is at most half a point of ten lower, and no serious fault comes from a changed sentence. For a Team, that is the whole Team on each job; a member whose work did not show there is untested, and the report names it.
- **What counts** as better, the same or worse than the old text.

Add criteria for a later run before that run. Never change earlier ones to fit a result.

## 2. Build a scenario where the real failure can happen

- **A neutral request:** as small as is realistic, in a user's words, with no hint at the answer.
- **The conditions of real use:** the tools, sources and reading the agent really has, and no prepared answer.
- **Replay a real miss** when the change comes from one: clone the repository at the commit where the agent got it wrong (the ticket's records name it), and send the message it received then to the old text and the new.
- **Test data** that makes each point of the change necessary: files, a misleading log, a merged branch, a stale process (started by another agent of the instance: the sandbox hides all others). Keep the data consistent, or the agent reacts to its flaws. A trap only a careless agent falls into tests nothing.
- **No real work:** list each `delegate_task` and `send_message_to` the scenario can lead to, and where it lands. When only the choice matters, import just the agent under test and put placeholder run IDs on its board, so the call is refused but visible. When the worker's work matters, give its Task a test repository. Afterwards check that no real repository got a branch or worktree.
- **A text made plain or shorter** gets two different jobs, which ask the agent for different decisions: one job shows only the decisions it holds. The text has to hold up in each. The configuration names only the default model: ask the user in one line what he runs the agent on; without an answer, take the default and a model of another provider. With several models, do one job on each of two, and name in the report which pairs are untested: a text that was level in one job lost clearly in another job on another model.
- **A general rule or a repair** is also tried on a different kind of input, once it passes on the first; a repair on one where the agent should choose the other way, besides the two jobs; these runs may end where the choice shows.

## 3. Run the old text and the new independently

Never run a test in the user's own app, data or agents. For each run:

1. **Copy the text.** A new folder for the run, outside the home folder, which an agent looking for its skill searches. In it a copy of the run's text as an agent package: `agents/<id>/`, `agent-teams/<id>/`, or `agent-orgs/<id>/` (when the start refuses a package with only `agent-orgs/`, put an empty `agents/` folder beside it); for a skill alone a small agent that has it. Put in what the text needs: shared members beside it, a skill kept elsewhere under the agent's `skills/`, and files instead of links (`cp -RL`).
2. **Start** an instance of its own with `start_evaluation_instance` and put all the agent has to find into `workFolder`, test repositories too: the sandbox can hide what lies elsewhere. Its answer also lies in the file `answerFile` names; when it names none, write it into one, with the packages as `agentPackages`.
3. **Run** the agent and speak to it as the user, with [instance.mjs](scripts/instance.mjs). One command does it in every instance you name, at the same time: `"<nodeJsProgram>" instance.mjs run --instance <answerFile of old> --instance <answerFile of new> --agent <id> --runtime R --model M --text-file job.md`. It makes the runs, sends the job, waits, and prints the run details of each: its workspace and, for each agent, its last message and the folder of its Work Journal. Read the journal for how an agent worked and the workspace for what it made; the raw records beside a journal are for the scan and for output the journal shortens. `say` sends a further message; the script's head lists the rest.
4. **Wait** for the run's own sign that the work is done (a delivered file, a passed review): the command tells only that the agents are idle. Use `wait` only when that sign is still missing, as after exit code 3, which names what each agent still runs.
5. **Save and scan** as soon as it ends: put `memoryFolder` and `workFolder` into the artifact workspace, as one archive that no other run can read by a search; readable copies wait for section 5. Scan with [scan-transcript.mjs](scripts/scan-transcript.mjs) before you stop an instance, with one `--instance` for each test's file: it takes the other tests and the user's data as foreign. A stop deletes an instance's answer file, so keep a copy beside the criteria and give that for a stopped test. Give it the folders of the criteria and of earlier results in a file, with `--marker-file`.
6. **Stop** it with `stop_evaluation_instance`, also when the run failed.

**When no instance can be had,** because the tools are missing or refuse for a reason you can't put right, the evaluation could not run: tell the user the reason.

**When a sign-in or key is missing,** `run` or `wait` says so. That is no result of the agent. Tell the user what is missing and where he sets it up in his own AutoByteus: a sign-in under Settings → Agent Runtimes, a key under Settings → Key Vault. Wait for him, then start a new instance. Test on another runtime only when he agrees. When a run fails for a key in `keysNotCopied`, he has that key: start a new instance once, and if it fails again, give him the reason the tool names.

**An agent that must not work on the user's computer:** a tested agent has the user's rights there. One from a stranger, one that changes the computer's settings, or one that works in a browser or on the screen, where it would reach the user's own sign-ins, runs in a computer with AutoByteus instead, one per run (`autobyteus-computers`). The copy's config then needs `"defaultLaunchConfig": { "runtimeKind": …, "llmModelIdentifier": …, "llmConfig": null }`, and `delegate_task` takes the place of `run` and `say`: the request arrives as a Task, not as the user's message. When no message comes back, look for the end of the run in `runMemoryFolder`. Look there too for a lost browser or full memory: there is no scan. The browser tools of the app (`open_tab` and the others) work in neither: name what needs them as untested.

For all runs together:

- No other run's agent finds a run's files: an old-text run follows a new skill it finds, and an agent that finds the same request done elsewhere stops or splits the work. Write down each gap that is left: on a Mac a sandboxed agent can read the other text's folder.
- Run both at the same time with the same request, word for word, while the computer keeps 2 GB of memory free and its swap is not nearly full. One run at a time when a start's answer has `withoutSandbox`, and for agents that build, test or run servers until you have measured how much memory they need.
- To compare how good the work is, make five runs per text first: they show a large loss. When they show none, make twelve before you say so: chance moves the difference of five by about half a point.
- **The runs use the user's own accounts.** Before you start many, tell him which account and about how many runs; don't wait for an answer. When a provider refuses because its limit is reached, tell him at once and wait for the time it names. After that, start in each period at most half as many runs as used it up.
- Use the models the roles have in real use, a cheap one for the rest. When that model ignores a rule, one run on a stronger one tells unclear wording from the model's habit.
- Leave the outputs alone while it runs. Save each score, the key to the letters and each tried copy of the text as you save a run.
- Start a stopped run again with fresh copies.
- A fresh agent sometimes answers without opening its skill, which tests nothing: ask it first to load the skill.

## 4. Judge

1. **Is each run valid?** Read every finding of the scan. A run that opened the other text, the criteria or another run's files, that acted on a foreign process or changed its work because of one, or that ran out of memory, disk or quota or lost its browser, is not valid: record it, fix the cause, run again. A foreign path or a secret in a transcript has reached the model provider: tell the user; for a secret name its kind and file, and copy none of it.
2. **Read each output whole,** as its user would, before any criterion.
3. **Each criterion,** with the run and step where you saw it: the order of messages, the rule an agent quotes, the file it writes, where it stops. Look them up in the saved Work Journals and workspaces. What a run did not reach is untested, not passed: build data that reaches it and run again.
4. **Old against new.** When both pass alike, ask whether the scenario let the failure happen. If it did, a change meant to improve the behavior adds nothing: shorten or drop it, and say so.
5. **When the question is how good the work is,** as for a text made plain, let two fresh agents score it, each alone: up to six results, old and new mixed under random letters in one folder, with the request and its sources. They are not told that a text changed. They read every result whole, give each a score from 1 to 10 with its faults quoted, and mark the serious ones; check those yourself.
6. **When the new text is worse,** find the cause by trying: reading both texts shows what changed, not which change did it.
   1. Count what only the old results have and what only the new ones have: files, parts, entries. Take what most results of one text show and clearly fewer of the other.
   2. Change one thing in a copy of the new text. First what was lost: a rule or a purpose that was cut or moved away from its step, a rule that holds in fewer or more cases than before, or one of which only the name of a template field is left. Then what weighs more in the shorter text: a vague limit, or one of several sentences that push the agent the same way.
   3. When putting the lost sentence back does not help, or there is none, say what most old results do and clearly fewer of the new ones: once, as a step, in general words, without an example from the test. A repair can also bring out a fault that did not show before: count again.
   4. When the difference shows early, for example in the plan, let twelve runs of each copy end there: copies that don't help drop out.
   5. Compare the whole work again: a text with the right count in twelve of twelve runs was still 1.7 points worse.
7. **Does the gain come from a general rule,** or from fitting this one case?

## 5. Record the evaluation

When no further run follows, put the files each run made or changed (code as a `.diff`), and its last message as `answer.md`, next to the criteria: `outputs/<request and try>/old/` and `new/`. The app opens single files, and no archives, Word or PowerPoint: add a PDF or text of those.

Write one report there, from [the template](templates/evaluation-report-template.md).

Then clean up, whatever the outcome: check that every run is saved, stop what the agents left running (it can outlive the instance: its working folder has the instance's ID in its path), and remove the runs' folders. What Claude Code, Codex, Grok and Antigravity keep of a test in their own folders stays.

**Further tests after the answer,** when a start's answer has `withoutSandbox`: put the readable results back into the archive first, so that no new run finds them.

**The answer to the user** links the report and the output files of every run, old next to new, as Markdown links with absolute paths, and names the model of the runs. For something people read, his reading is the last check.
