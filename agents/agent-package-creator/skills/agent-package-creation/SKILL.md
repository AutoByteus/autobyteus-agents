---
name: agent-package-creation
description: Create or update standalone skills, Agents, Agent Teams, and Agent Orgs, including skills their roles need - make the planned change, check it, evaluate it and publish it.
---

# Agent Package Creation

1. Run `agent-package-quality-check`, then hand off as `Analysis Ready` and wait. After `Analysis Not Passed` redo what the review names and hand off again. After `Analysis Passed` go on; a review for the user ends there: [hand off its analysis](#5-hand-off).
2. [Make the planned edits](#1-make-the-planned-edits) and [check them](#2-check-the-files), then hand off as `Text Ready` and wait. After `Text Not Passed` fix each `Wording` finding and hand off again; a `Logic` finding starts a new round at 1.
3. After `Text Passed`, [evaluate](#3-evaluate).
4. [Publish](#4-publish) and [hand off](#5-hand-off).

The message to the reviewer holds the outcome, the paths, what the handoff rule asks for, and the user's words. Leave out what you think of your own work: the reviewer has to judge it fresh.

When no rule matches `Analysis Ready` or `Text Ready`, you work without a reviewer: go on yourself, and say in the result that nobody reviewed it.

When a check fails, a run shows a problem, or you or the user have a new idea, go back to 1 for a new round, unless the fix changes no meaning (a broken link). When you think a finding is wrong, answer with your reason; a finding you still dispute after two rounds goes to the user.

When the request creates something that already exists, update it, unless the user wants a second one.

**Where the work goes:** the analysis, result and evidence hold absolute paths and the user's data, so they stay out of a public repository: in a folder it ignores (`tickets/` here) or outside it. Ask when neither the user nor the repository says where the package or these files belong.

## A small change

A small change needs no quality check, review, evaluation or result file. It is small when the request names the exact edit and the edit changes no meaning, route, role or file structure: a tool added to or removed from `agent-config.json`, a typo or clearer word, a broken link, a stale name, a config value.

- Read the files you edit. A new tool gets a line only for when to use it, and only after you have read its own description: the line agrees with it and does not repeat it. Without a description, add the tool with no line and say so.
- Make the edit, run the [checks](#2-check-the-files) the files need and [publish](#4-publish). The pull request is the result.
- When it needs a decision after all (a conflict with a rule, an unclear owner, a changed duty), run the quality check.

## 1. Make the planned edits

- **Branch:** a fresh one from the remote, in its own worktree. Name the analysis for the commit check: `git config branch.<branch>.packageAnalysis <absolute path>`, or `small` when the whole request is a small change.
- **Edit what the plan names,** structure changes first, in their own commit. A draft that passed goes in as it is. Write by the principles you judged with. Take out what the change makes stale: old paths, names, links, members, routes.
- **A new package:** look at a similar one in the repository for the files and config fields it uses, not for its wording. Give each Agent an explicit tool list.

**Private information.** Anyone can clone a public package repository. Nothing about the user goes in: names, contacts, employers, clients, plans, family, journals, chats, home-folder paths, secrets, private repositories or their data. Material from the user's own work goes in only generalized (`/Users/<user>/`, `user@example.com`, neutral names); otherwise it stays in a private repository. Run [check-private-info.py](scripts/check-private-info.py) `PATH...` on it before you copy it in. The user's own terms are in a private list (the script's `--help` says where): add a term you meet there, never in a public file, and tell the user when the list does not exist.

## 2. Check the files

| Check | How |
| --- | --- |
| Links, anchors, symbolic links nobody names | [check-links.py](scripts/check-links.py) on the package and on every file that links to a moved one |
| JSON | parse it |
| Names | folder, frontmatter `name` and config name are the same; every `skillNames` and member `ref` exists |
| Team and Org routes | the coordinator is a member; every address resolves; one handoff entry per pair of members (the app refuses a Team with two); every outcome a role hands off has a destination |
| Scripts you changed | run them |
| Nothing lost | [compare-wording.py](scripts/compare-wording.py) lists requirements that changed or disappeared: read each beside its new text. After a restructure, every old file and section has a new home or a reason to go |
| The diff | holds only what the analysis names |
| Text and logic | the quality check's final check |

Report a check you could not run as not run.

## 3. Evaluate

Evaluate the finished text in live runs, old against new, with `agent-package-evaluation`. Skip it only for a small change, or when the user says so. Evaluate the whole change once, on its final text, and again only after a round that changes what agents do.

## 4. Publish

- **Before every commit** run `check-private-info.py --staged` and [check-analysis.py](scripts/check-analysis.py) `--staged`; the repository's `.githooks/pre-commit` does both when enabled. Fix what they find, never pass `--no-verify`. Mark a line `privacy-check: allow` only when its text is public and general. Don't repeat a private text a check found in messages or results.
- **Before pushing** list `origin/<branch>..HEAD`: only your commits.
- **Open the pull request** after the evaluation, or without one when the checks pass. To show the user the wording earlier, give them the branch's diff.
- **Merge it yourself** when the evaluation showed that the change does what it was meant to do, and nothing worse, or when the change is small. In every other case, or when the user wants to review it, ask first. Releasing or deploying needs the user's word.
- **Then update the user's local checkout** until it is neither behind nor ahead: installed skills run from it, and running agents get a notice of the changed files. When uncommitted work there overlaps the merged files, first save it on a named branch and as a patch, update, and apply it again. On a conflict keep the merged text and redo the local change by hand. Never discard it; tell the user where it is.

## 5. Hand off

For a create or update, write one result from [agent-package-result-template.md](templates/agent-package-result-template.md), linked to its analysis and evaluation report, or with the reason there is none. Give the result, or for a review the analysis, one status:

- `Completed`: made, checked and evaluated, or accepted by the user without an evaluation; for a review, the question is answered with evidence.
- `Requirement Gap`: the user must decide something first.
- `Design Impact`: ownership or structure outside this package must change first.
- `Blocked`: something outside the package stops the work.

Then hand off, with absolute paths in the message.
