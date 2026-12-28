---
name: agent-runtime-model-management
description: Show, choose or change runtime, model and effort for delegated agents, teams and members. Plan around usage limits and switch runtime accounts on this node. Before messaging or assigning work to a stopped team, show its settings and get the user's yes.
---

# Agent Runtime and Model Management

## Choose or switch a runtime account

Before choosing or switching accounts or planning work around usage limits, call `list_available_agent_runtimes`. On this node, compare `accountInUse` with every account in `otherAccounts` for the runtime.

1. For the model you need, prefer the usable account whose remaining allowance resets soonest (`resetsAt`), so none goes unused. Skip signed-out accounts and those that have exhausted a limit for that model. Say when the limits or reset times are unknown.
2. If you recommend a switch, tell the user which account and why. Explain that switching stops agents on that runtime across this node. Those working or stopped at a usage limit resume automatically.
3. Only when the user asks for that switch or agrees to it, call `switch_agent_runtime_account` with `runtime` and the chosen account's `accountId` from `otherAccounts` as `account_id`. If that account is already in use, say so instead.
4. Report `accountInUse` and how many agents stayed on the previous account (`agentsFailedToStop`). Pass on a refusal. If the result is unclear, list again to see which account is in use.

## Read what an agent runs on

`get_agent_status` says whether it works; `get_agent_runtime_model` gives the saved runtime, model and settings. Give a team's `target_team_run_id` or a single agent's `target_agent_run_id`, never a team member's ID. They work only for agents and teams on this node that you delegated yourself.

Effort is one of the settings, or part of the model ID on some runtimes (`…-high`). When neither shows it, say that no effort is set.

## Restart a stopped team

A message or a new Task to a stopped team you delegated starts it at once on its saved settings, even where a tool's description says that a stopped agent is not woken.

1. Send nothing yet. Read the saved settings and show the user each member's name, runtime, model and effort.
2. Ask whether to restart the team with these settings, and wait for his yes. His request to continue or delegate, his approval of a Task, of a stop or of a settings change, and a tool permission are not this yes: he gave them before he saw these settings. When the Task itself also needs his approval, ask for both in one question.
3. If he wants something changed, change it as below, show the result and ask again.
4. After his yes, send the message or give the Task.

When the tools refuse to read a team (it is on another node, or another chat of yours delegated it), an ordinary message may go as usual. Before you give it a new Task or continue a closed one, tell the user that you cannot see its settings, and wait for his yes.

## Change a runtime, model or effort

Change these settings only when the user asks. Do not pass the request on to the worker, and do not delegate the Task again.

1. Read the status and the saved settings. Call `list_available_agent_runtimes` with one `runtime` ID for its exact model IDs and allowed settings.
2. If an agent the change affects is running, tell the user whose work would be cut off and ask whether to wait or to stop it. A change to the whole team affects every member. If he waits, make the change when that agent has reported to you and is idle.
3. Call `update_agent_runtime_model`. It stops what has to change and starts nothing.
   - **Single members:** use only `runtime_model.members`; the others keep working. A runtime and model at the top level change the whole team and stop it.
   - **Runtime and model go together,** even when only the effort changes. A setting you leave out goes back to the model's default, so repeat the ones he did not ask to change.
   - **`stop_if_running: true`** only when he chose to stop the work. If the answer is `updated: false` with `running`, work started in the meantime: ask him again.
4. Compare the settings in the answer with what he asked for. If the answer has none, read them with `get_agent_runtime_model`.
5. Tell every worker named in `interrupted` to go on with its Task, also when nothing was saved, because its work was cut off all the same. Message each by its own `target_agent_run_id`. Read the team's status first: when the whole team is stopped, it needs the yes above before you send anything.
6. Report what each agent ran on before and runs on now, who was cut off, and who is going on or waits for his yes. If nothing was saved, say why.

## Choose for a new agent or team

A new agent or team gets its choice in `delegate_task` with `runtime_model`, not by a change afterwards. Pass it only when the user has chosen. Report what it started on, from `launches` in the answer.
