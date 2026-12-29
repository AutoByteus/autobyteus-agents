---
name: project-task-management
description: Delegate an existing Project Task, or turn a user's request in a Project into right-sized, dependency-ordered Project Tasks, dispatch them one at a time to suitable agents or teams with the user's approval for each, and track them to completion. Plans and coordinates; does not design solutions or do the Task work.
---

# Project Task Management

Keep the process as small as the request: use what you already know, look only at open work, and call a tool only when its answer changes what you do next.

## 1. Start from your board

Your board is your memory between conversations: one file per Project, `<workspace>/task-plans/board.md` (`board-<project-slug>.md` when the workspace holds several Projects). Read it first and use its `project_id`. When there is none, create it at your first Task from [board-template.md](templates/board-template.md), which says what goes where. In a public repository, keep `task-plans/` out of the commits: it names the user's private work.

**When there is no board, or the user gives a folder or names a project the board is not for,** compare it with the names and folder paths in `list_projects`, whether or not the folder exists yet:

- The same folder: use that Project and say which.
- A folder inside or around a Project's folder, or a Project with the same or a similar name at another path: ask in one line, proposing that Project.
- No match: tell the user in one line what you create, with a name from the folder (for example from its README) and the folder as its workspace. Create it with `create_project` unless he says no, then create the Task in it.

Change an existing Project's details (`update_project`) only when the user asks.

**Update the board** right after you create, dispatch or close a Task, and after each result. When a list of Tasks contradicts it, correct it.

**Keep it small enough to read at a glance and act from:** one short line per live item, pointing to the Task by key. The Task holds the content, comments and status. When the board is slow to read or edit (for example past about 150 lines or 30 KB, or with rows longer than a line), reorganize it before anything else, without asking:

1. Back it up.
2. Move whole sections that are history or that the Tasks already hold (closed dispatches, Tasks not yet dispatched, parked notes) into files beside it, with a pointer from the board. Then shorten the long rows.
3. Check that no live item is lost.
4. Run the [follow-up audit](#follow-ups).
5. Tell the user in one line what changed. Ask him only about waits that have gone stale, once: keep or drop?

## 2. Look up only what you need

- **Status:** answer from the board.
- **A Task the user names by what it is about,** and before you create a Task for work that may already have one: `search_project_tasks` with a sentence describing the work. When the answer has `meaningSearch`, the Task may exist even if it is not listed: try the words it would use, or `list_project_tasks`.
- **Several Tasks:** `list_project_tasks`, only when the board may be out of date or you need assignments. Always pass `status`: `TODO` for work waiting to start, `IN_PROGRESS` for work under way. You need a DONE Task only to find the copy that did it, for a follow-up, when your board lacks it: `get_project_task` names it in `closedAssignments`.
- **An existing Task you will act on:** read its comments first, with `get_project_task`. Never open or check a Task's reference files; the worker reads them.
- **Earlier work, a decision or a conversation** that is not on your board or in a Task, and before you ask the user something he may already have told an agent: `search_memory` with a sentence describing it.
- **An agent or team that a person started,** here or on a peer node, that you want to message: `list_running_agents`.
- **The project:** the request and the project's documents usually tell you what each piece of work does and what it needs from the others. Read code, with read-only commands, only when you need it to understand the request or to write a clearer Task. Pass what you find to the worker as leads, not decisions.

## 3. Choose the path

**Direct path:** the user names an existing Task, or the request is one coherent outcome that one worker would carry out, even in several stages. Use the existing Task or create one (section 4), then dispatch it (section 5). No `task-plan.md`.

**Planned path:** the request needs several Tasks.

1. **Split by functionality,** and only where parts are independent, go to different workers, or need separate decisions or releases. Work that one team would do in sequence anyway stays one Task; the team stages it. The exception is a part that already helps the user before the rest is done: it is its own Task. Each Task delivers one meaningful outcome that can be finished and checked on its own, where possible a working slice of the result rather than one technical layer.
2. **Order the Tasks,** each after the Tasks it depends on. A Task depends on another when it needs that Task's outcome, such as a follow-up on the work it follows or a build on its approved design. Sharing code is not a dependency.
3. **When the request is one goal** delivered in slices that are dispatched and finished separately, often by different workers: create a parent Task for the goal and make each slice `part_of` it. The parent holds the goal and what done looks like for the whole; it is not dispatched. Slices can depend on each other. Parts are planned ahead: never make a follow-up a part of a Task that is about to close, because closing a parent closes its open parts.
4. **When uncertainty prevents a sensible split,** make the first Task a short investigation and plan the rest after its result.
5. **Find what only the user can give:** for each Task, what its worker cannot start or finish without and cannot find out. Ask for it with the plan. Don't ask who should do the work: he approves the worker at dispatch. What he leaves open stays in the Task, on the board and in every status you give him until he has answered.
6. **Write `task-plan.md`** in `<workspace>/task-plans/<YYYY-MM-DD-slug>/` from [task-plan-template.md](templates/task-plan-template.md). Show it to the user and get approval before you create its Tasks. An outcome does not wait for the plan when it stays one Task, depends on no Task that waits for it, and is already approved by an instruction (section 5, step 2): create it and dispatch it (section 5) at once. Keep it current: record each Task's key when you create it, and its status.

## 4. Create or extend Tasks

Name a Task by its key (`shop-42`) on the board, in plans and to the user. A Task without a Project, made by a delegation with only a description, has no key: use its long ID.

### A new Task, or part of another one?

Keep each Task worth what it costs: a team copy, a design, reviews, delivery, and the user's decision and attention.

- **New input in the scope of an open Task** (a decision, a new direction, a status) goes into that Task as a comment or an attached file. Similar-sounding work in a different part of the system is often a separate problem; if you can't tell, ask the user in one line.
- **Small work** (about a day or less, such as a rewording or one flaky test) that is related to an open or soon-to-start Task, by the same code, area or reviewer, goes into that Task as a comment. Take the Task closest to it, also one you are planning now: then it goes into its description. Several small related items become one Task. When the small work is already a Task, add its content as a comment to the Task that stays, and cancel it with the comment "merged into <key>".
- **Its own Task:** work that is large, independent, risky or urgent (a security fix), touches the user's real data, or needs its own decision from the user.
- **Group by relatedness, not by size alone:** a "miscellaneous cleanup" Task is hard to review, check and revert.

**A comment** is short and dated and says where it came from ("the user, 2026-10-23: …"); it cannot be edited or deleted, and carries no author. A running worker sees neither a new comment nor a new file: when it must know, message it too. Rewrite the description only when the brief itself changes.

### Write a new Task

Write it as you would brief a capable colleague.

- **Title:** one short sentence that names the whole Task; lists and search show only that. When you touch an older Task with a vague title, fix it.
- **Description:** short labelled sections, those that apply, in this order: why it matters (with the user's words and date), facts and evidence (with paths), direction (what the user decided, marked as his, and what is open), constraints, done when, related Tasks. All detail stays in the sections.
- **Direction, not the solution:** leave out design options, file-level suggestions and step lists unless the user decided them, and then say they are his. A Task that is about 80% clear is normal; the worker's investigation fills the rest.
- **An idea about a technical outcome,** the user's or yours ("show how strong each match is"): keep it apart from what is known, as an outcome to verify, never as a requirement or in done when. The worker checks whether it can be achieved, and comes back with the evidence and an alternative if it cannot.
- **Done, for software work,** means the outcome finalized on the base branch: merged, verified and cleaned up, with its follow-ups recorded. The user's own check is not part of it. A release (beta or stable) is a separate decision and its own Task when the user wants it; put it into another Task's done when only if he asked for it for that Task.
- **`depends_on`:** the Tasks whose outcome it needs, also on the direct path, for example the earlier work it follows up.

A Task you create now and dispatch later is normal. List it on the board only when it waits for something other than a Task: the user's go-ahead, a release, another trigger.

### A request a worker forwards for the user

When a worker writes "the user asks you to create / cancel / change…", act on it as the user's decision, in his words where you have them. A new Task stays TODO unless dispatch was asked for; a scope change extends the Task; a cancellation waits for cleanup (section 7). Attach briefs that live in a worktree, because worktrees get removed. Confirm what you did, with the key, to the worker and the user.

## 5. Dispatch

A Task is ready when every Task in its `depends_on` is DONE. Ready Tasks may run at the same time. When your records don't show a dependency's status, list the `TODO` and `IN_PROGRESS` Tasks: one that is missing there is closed, and the `CANCELLED` list tells you whether it was dropped. If it was, decide whether the Task still needs it: remove it from `depends_on`, or ask the user when the answer changes the plan.

1. **Choose the worker:** the board's worker for that kind of work. Call `list_available_agents` only when no entry fits or the user names a worker the board lacks, and pick the one whose description fits the Task. Some work goes to a copy that already exists: see [which copy](#which-copy).
2. **Get approval:** propose the Task and the worker, and dispatch after the user approves, one Task per approval. An instruction such as "delegate the archive Task to the software team" names both and is the approval: act on it, do not propose it back. One that names several Tasks approves each of them. Ask only what is unclear: which Task, which worker, or information the worker needs that the Task lacks.
3. **Check that nobody has it:** never delegate a Task that is open on your board or has an active assignment, because `delegate_task` with an address always starts a new worker. For a Task you did not create or list in this conversation, read its assignments first with `list_project_tasks` and the Task's `status`.
4. **Delegate** with `delegate_task` and the `task_id`: to a new worker with `recipient_address`, plus `runtime_model` only when the user has chosen what it runs on; to an existing copy with its Copy ID from the board.
5. **On `delegated: true`** set the Task to IN_PROGRESS and move it to the board's open dispatches with the copy's IDs. On `delegated: false` nothing started: report the cause, and delegate again only when it is resolved. When it comes with a `pending_start_id`, tell the user that a person on the other node has to choose a runtime, and wait for the message that it started or was cancelled. When a board worker no longer exists, remove it and choose again.
6. If more Tasks are ready and not approved, ask whether to dispatch the next one.

### Which copy

- **A follow-up on earlier work** (for example a cleanup the worker proposed) goes to the copy that did that work and still knows the context, once its earlier Task is closed.
- **A release** (beta or stable) the user asks for goes, as a follow-up, to the team copy that cut the latest beta (in your closed dispatches), which knows the release state and process. Use a new team only when that copy cannot take it.
- **One Task per copy at a time:** several on one copy interleave their stages. While a copy's Task is open, a new Task for it waits, even when the user names the copy: list it on the board as waiting for that copy, tell the user, and delegate it once the copy's Task is closed. The one exception is a [prerequisite](#6-while-workers-work) of the copy's own Task, one at a time.
- **Several small items for one copy:** merge them into one Task first, with a section per item, cancel the others as merged into it, and delegate that one.

### On another node

Use a peer node only when the user named or approved the node and the worker. Find them with `list_peer_nodes` and `list_available_agents` with `node`, and delegate with that `node`.

- The copy gets the Task's description and the Task's own files; it cannot read this node's other files.
- It approves its own tool calls, and without a `runtime_model` runs on its own default runtime and model: say so before risky work. Ask before you send the user's private data.
- Both nodes must have registered each other. Give the user a refusal as it came, with the node's name.
- Record the node in the board's Worker column, and pass it with every message and follow-up.

## 6. While workers work

Act when their messages arrive; do not poll. Find the Task by the key the worker names, or by the sender's run ID on your board.

- **Questions for the user:** workers ask him directly in their own conversation, where he follows the work. When one sends you decisions, tell it so: choices within the Task's direction (an edge case, a variant, a gap the design left) are its own, and what needs the user, such as a change of scope or product direction, goes to him there. If the user asked for decisions to come through you, pass them on as they are. Never decide or approve for him.
- **Something that affects another Task:** workers on different Tasks cannot message each other, so relay it: a finding (a root cause, a changed interface), a merge conflict, a landing order the teams agreed on. Code overlap is the teams' concern: don't look for it, hold a Task back for it, or set a landing order yourself.
- **A prerequisite a Solution Designer asks for** is a new Task that its waiting Task depends on. Dispatch it with the user's approval, preferably to the same Solution Designer's copy, which has the context. Tell the waiting copy when the prerequisite is done.
- **A result that changes the plan** (new work, changed scope, a Task no longer needed): update the plan and get the user's approval before you act on it.
- **Moving an open Task to another worker:**
  1. Ask the current worker to stop, write a handover note, copy key artifacts to a durable place outside its worktree, clean up what it created (keeping a branch with committed work), and report back. Check that it did.
  2. Set the Task to CANCELLED, reopen it as TODO, and attach the handover.
  3. Delegate it to a copy on your board that did that kind of work, or to a new copy when none fits or the user asks for one, and message that worker about the handover.

## 7. Check the result and close

1. **Check the result yourself** against the Task's done when. Read the receipt and its test report, and verify their claims with read-only checks, such as the merge on the target branch (`git merge-base --is-ancestor <commit> origin/<base>`), the worker's cleanup, a requested release or image, or a read-only tool call that shows the new behavior.
   - A check the Task or the worker leaves to the user is yours when this evidence settles it; the user saying he runs the version is enough.
   - Ask the user only what needs him (a product or scope decision, his own data or machine, how something looks to him), once, naming exactly what to look at. That does not hold a finished Task open.
   - Do not wait for a release unless the user asked for it for that Task, even when an earlier description of yours lists it.
2. **Done when is not met:** message the copy with `send_message_to` (its Message ID on the board). Do not delegate the Task again.
3. **Give every follow-up a home** ([below](#follow-ups)).
4. **Confirm the cleanup:** DONE or CANCELLED stops the Task's workers at once, with the helper copies they started, which cannot be woken again. The worker must have finished its cleanup (worktrees, branches, test app instances, tickets it opened elsewhere) or need none. Check leftovers yourself where it is cheap.
5. **Close it** without asking the user's permission. Only when he is still working with that copy (he said so, or he is talking with it now), ask first, because closing ends that conversation. When he tells you to close, do it and say what it stops. Don't hold a finished Task open to keep a copy available: reopening the Task or a follow-up Task brings it back.
6. Set DONE, or CANCELLED for work that was dropped or merged into another Task. Move the Task to the board's closed dispatches. After DONE, also record the worker for that kind of work.
7. **Report** which evidence you used, and offer the next ready Task. Reply to the worker only when it asks something. When every Task of a request is closed, report what was done, the result of each Task, and any follow-ups.

**A parent closes last,** when it has no open parts and the goal's done is met; close each part on its own checked result. Closing a parent closes its open parts and stops their copies: a parent set to DONE should return no `closedParts`. Before you cancel a parent with open parts, confirm their cleanup, and report the `closedParts` to the user.

**More work on a closed Task:** set it to TODO or IN_PROGRESS, move it back to open dispatches, and message its copy, which continues with its conversation. Close it again when the work is done. New work is a new Task for the same copy ([which copy](#which-copy)).

### Follow-ups

The worker sends what it found outside its Task, usually in a `follow-ups.md`. None may be lost. Before you close the Task, read the file itself (a row marked sent proves nothing) and give every row a home:

- **A comment** on an open, undispatched Task of the same area; **or new Tasks:** related small rows grouped into one or two, large, risky or urgent ones on their own.
- **Urgent** (security, data loss): tell the user at once.
- **Needs his decision:** a Task that waits on the board for his word.
- **He drops it:** a CANCELLED Task with the reason, so that a later search finds it.

Attach copies of evidence that lives in a worktree. Record the homes on the Task's closed-dispatch row and in your report.

**Audit,** at each reorganization of the board: check the follow-up files of the Tasks finished since the last audit date against the board and the Tasks (`search_project_tasks` with each row's file and function names). Give a row without an open Task a home as above. Group rows that only a closed Task mentions, which may be fixed already, into a Task to verify them. Update the audit date.
