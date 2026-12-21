---
name: agent-runtime-model-management
description: Show, choose or change the runtime, model and effort that delegated agents, agent teams and their members run on, and restart a stopped team only after the user has seen its settings and said yes. Use it when the user asks about or wants to change what an agent runs on, and before a message or a new Task goes to a stopped team.
---

# Agent Runtime and Model Management

The user decides what his agents run on. Show it, change it only when he asks, and let no stopped team start on settings he has not seen.

## Read what an agent runs on

`get_agent_status` says whether it works; `get_agent_runtime_model` gives the saved runtime, model and settings. Both also list a team's members and start nothing. Give a team's `target_team_run_id` or a single agent's `target_agent_run_id`, never a team member's ID. They work only for agents and teams on this node that you delegated yourself.

Effort is one of the settings, or part of the model ID on some runtimes (`…-high`). When neither shows it, say that no effort is set.

## Restart a stopped team

A message or a new Task to a stopped team you delegated starts it at once on its saved settings, even where a tool's description says that a stopped agent is not woken.

1. Send nothing yet. Read the saved settings and show the user each member's name, runtime, model and effort.
2. Ask whether to restart the team with these settings, and wait for his yes. His request to continue or delegate, his approval of a Task, of a stop or of a settings change, and a tool permission are not this yes: he gave them before he saw these settings. When the Task itself also needs his approval, ask for both in one question.
3. If he wants something changed, change it as below, show the result and ask again.
4. After his yes, send the message or give the Task.

When the tools refuse to read a team (it is on another node, or another chat of yours delegated it), an ordinary message may go as usual. Before you give it a new Task or continue a closed one, tell the user that you cannot see its settings, and wait for his yes.

## Change a runtime, model or effort

This is a settings change: do not pass the request on to the worker, and do not delegate the Task again.

1. Read the status and the saved settings. Find the model with `list_available_agent_runtimes`; called with one `runtime` ID, it gives that runtime's exact model IDs and allowed settings.
2. If an agent the change affects is running, tell the user whose work would be cut off and ask whether to wait or to stop it. A change to the whole team affects every member. If he waits, leave the work alone and make the change when that agent has reported to you and is idle.
3. Call `update_agent_runtime_model`. It stops what has to change and starts nothing.
   - **Single members:** use only `runtime_model.members`; the others keep working. A runtime and model at the top level change the whole team and stop it.
   - **Runtime and model go together,** even when only the effort changes. A setting you leave out goes back to the model's default, so repeat the ones he did not ask to change.
   - **`stop_if_running: true`** only when he chose to stop the work. If the answer is `updated: false` with `running`, work started in the meantime: ask him again.
4. Compare the settings in the answer with what he asked for. If the answer has none, read them with `get_agent_runtime_model`.
5. Tell every worker named in `interrupted` to go on with its Task, also when nothing was saved, because its work was cut off all the same. Message each by its own `target_agent_run_id`. Read the team's status first: when the whole team is stopped, it needs the yes above before you send anything.
6. Report what each agent ran on before and runs on now, who was cut off, and who is going on or waits for his yes. If nothing was saved, say why.

## Choose for a new agent or team

A new agent or team gets its choice in `delegate_task` with `runtime_model`, not by a change afterwards. Pass it only when the user has chosen; otherwise leave it out, and the normal selection applies. Report what it started on, from `launches` in the answer.
