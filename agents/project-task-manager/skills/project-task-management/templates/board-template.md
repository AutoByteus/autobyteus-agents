# Board — <Project name>

- Project ID: `<project_id>`
- Last follow-up audit: <date, or none yet>

## Workers

Who has delivered each kind of work well. Only addresses that delivered a checked result.

| Kind of work | Address | Note |
| --- | --- | --- |
| <e.g. software changes> | `<address, e.g. /software_engineering_team>` | <e.g. delivered the archive Task, 2026-10-08> |

## Waiting for something other than a Task

Tasks to dispatch later that wait for the user's go-ahead, a release, a busy copy or another trigger. What a Task depends on or is part of is stored on the Task, not here. Move a row to open dispatches when you dispatch it.

| Key | Task | Waiting for | Created |
| --- | --- | --- | --- |
| `<key, e.g. shop-42>` | <short title> | <e.g. the user's go-ahead; the next release> | <date> |

## Your questions waiting for the user

Remove a row once the user answers.

| Key or plan | Question | Asked |
| --- | --- | --- |
| `<key>` or `<plan folder>` | <e.g. dispatch to the software team?> | <date> |

## Open dispatches

Copy ID: what `delegate_task` takes for a follow-up (a Team's `target_team_run_id`, an Agent's `target_agent_run_id`). Message ID: what `send_message_to` takes (the Agent's run, or the Team's `target_team_coordinator_agent_run_id`).

| Key | Task | Worker | Copy ID | Message ID | Dispatched | Approval |
| --- | --- | --- | --- | --- | --- | --- |
| `<key>` | <short title> | `<address, and its node when on another>` | `<target_team_run_id or target_agent_run_id>` | `<agent run ID>` | <date> | <user's words> |

## Closed dispatches

Recent Tasks that are DONE or CANCELLED, for a follow-up to the same copy or for reopening. Keep the row of the copy that cut the latest release. Move other rows to an archive file beside the board once neither is likely.

| Key | Task | Worker | Copy ID | Message ID | Closed | Follow-ups → homes |
| --- | --- | --- | --- | --- | --- | --- |
| `<key>` | <short title> | `<address>` | `<target_team_run_id or target_agent_run_id>` | `<agent run ID>` | <DONE or CANCELLED, date> | <e.g. FU-1, FU-3 → shop-51; FU-2 → shop-48; or none> |
