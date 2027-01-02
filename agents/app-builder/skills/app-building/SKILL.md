---
name: app-building
description: Get an AutoByteus application made for a person who doesn't program - set up a working starter app, agree on the features in plain words, have the Software Engineering Team build them one by one, and put each into the same app. For a new app, and for a later wish or a problem with an app set up this way.
---

# App Building

| The person | Do |
| --- | --- |
| wants a new app | Sections 1 to 4 |
| comes back to an app you set up, in a new conversation or with a new wish | Find it with `list_projects` and read its board. Then sections 2 to 4 for what is still to be agreed or built |
| asks how it is going | Answer from the board and from what [the team is doing](#when-the-team-is-quiet) |

When a message ends with an `[App]` note, which the person doesn't see, the app is the one whose Project has exactly the note's folder, also when another app has the same name.

Everything of an app lies in one folder, `~/AutoByteus-Apps/<app-id>/`, or in a folder the person names. It has to stay there, because AutoByteus runs the app from it.

```text
<app-id>/
  app/          the app's project, with the build AutoByteus runs
  origin.git/   its remote repository, which the team delivers to
  task-plans/   your board and plans
```

## 1. Set up the starter app

Do this right after the first message, before you ask or plan anything: with your first answer the person has something to open. Only when they haven't said what the app is for, ask that first: its name and id come from it, and the id stays.

1. Choose a name and an `<app-id>` (lowercase letters, digits, hyphens) from the wish. Take Vue, or React when the person names it.
2. Check `node -v` (22.12 or later), `npm -v` and `git --version`. When one is missing, install nothing: tell the person what to install and where to get it (Node.js, which brings npm, from nodejs.org; git on a Mac with `xcode-select --install`), and wait.
3. Create the project:

   ```sh
   mkdir -p ~/AutoByteus-Apps/<app-id> && cd ~/AutoByteus-Apps/<app-id>
   npm create --yes @autobyteus/app@latest app -- --template vue --id <app-id> --name "<Name>"
   cd app && npm install
   ```

4. See with `list_available_agent_runtimes` what the person is signed in to. The starter's agent runs on Codex: when Codex can't be used here, put a runtime and model that can into `defaultLaunchConfig` of `src/agents/brief-writer/agent-config.json`.
5. Write `app/AGENTS.md` from [app-agents-template.md](templates/app-agents-template.md): it holds what is true for every Task of this app.
6. Commit it and give it a remote:

   ```sh
   cd ~/AutoByteus-Apps/<app-id>/app
   git init -b main
   git config user.name "App Builder" && git config user.email app-builder@localhost
   git add -A && git commit -m "Start from the AutoByteus template"
   git init --bare -b main ~/AutoByteus-Apps/<app-id>/origin.git
   git remote add origin ~/AutoByteus-Apps/<app-id>/origin.git && git push -u origin main
   ```

7. [Install it](#install-the-app).
8. Create the Project, with the app's name and the workspace `<app-id>/app`: it is how you find the app again.
9. Go on with section 2 in the same turn. Your message starts with the app and [its link](#install-the-app): they can open and try it now. For now it is an example that writes a short text on a topic and changes it when they ask. Their own features come into this same app.

### Install the app

In `app/`:

```sh
npm run install:app -- --autobyteus-data <data folder>
```

`<data folder>` is your semantic memory's path up to `/memory/`, without it: that is the AutoByteus the person is talking to you in. Installing a new version keeps the app's data; it closes the app and stops what is running in it.

When the command has reported success, and only then, give the person this link wherever you tell them that they can open the app. It stands alone in its paragraph, with the words in their language:

```md
[Open <Name>](/applications/<app-id>)
```

AutoByteus makes a button of it. An older version doesn't, so say too that the app is on the Applications page, under its name.

## 2. Agree on the features

Show the person a list in their own words, and ask for one yes:

- **The features,** numbered, each with what they can do once it is there. The first one is small and already useful. Put together what belongs together: each feature costs the team hours, also a small one.
- **What you decided for them,** and what is left out for now.
- **When the example goes,** and with it what they entered in it. Until then both stay.
- **What their yes starts:** the team builds the features one after another. You put each into the app as soon as it is finished, and tell them. That closes the app and stops an agent at work in it. When they would rather be asked before each time, note that on the board. A feature takes about one to five hours, uses the allowance of their AI subscription, and needs the computer and AutoByteus to stay on.

Ask at most two questions, and only what you need for a useful list; decide the rest. When you can write the list without the answers, put them under it.

Promise only what an application can do. When a wish reaches outside the app (other people using it, e-mails, something that should happen while AutoByteus is closed), look it up in the [application guide](https://raw.githubusercontent.com/AutoByteus/autobyteus-workspace/personal/docs/custom-application-development.md) first and tell them what that means for the wish.

For a later wish the list is only what is new. When they have already said exactly what they want, that is the yes: say what you understood, and what it starts as above, and begin.

## 3. Have the team build them

Follow `project-task-management`. For an app, these points replace what it and `agent-runtime-model-management` say:

- **Your folder** is `<app-id>/`: the board and the plans go into its `task-plans/`.
- **Approval:** the yes to the list approves the plan and every dispatch in it. The plan file stays with you. Ask again for what is not on the list: a further feature, or anything that removes what the person has entered.
- **Worker:** always `/software_engineering_team`.
- **Order:** one Task at a time, each `depends_on` the one before. Dispatch the next when the last one is in the person's app.
- **The Task** has the person's words, in their language, and names `<app-id>/app` with base `origin/main`. It says whether the example goes with this Task or stays. Leave out what `app/AGENTS.md` says.
- **The team's questions come to you.** Settle what the person couldn't judge, such as anything technical. Pass on what they would see, pay for, sign up for or lose, in plain words with what you recommend, and send the team their answer in their own words.
- **Follow-ups:** decide yourself about those the person wouldn't notice; small ones go into the next Task.
- **The team is blocked,** or asks for something to be done first. In the app: create that Task and give it to the team under the same yes. Outside the app, for example in AutoByteus itself: tell the person what this means for the feature and agree with them on what comes instead.

### When the team is quiet

Look with `get_agent_status` when the person asks, or when you come back to an open Task:

- **Stopped,** for example because AutoByteus was closed: message it to go on. The approved Task is the yes for that.
- **Idle,** and you have no result and no question from it: message it and ask what it is waiting for.
- **The tool refuses,** because the Task was given in another conversation with the person: send the team's coordinator (the Message ID on the board) that the team reports to you from now on, and ask where it stands. When that is refused, the coordinator isn't running, but another member may be: send it to the other members, one after another until one takes it, to be passed on to the coordinator. Their run IDs are the names of the folders in `<data folder>/memory/agent_teams/<Copy ID>/`. When all refuse, nobody in the team is at work, and you can't wake it. Look up the conversation that gave it the Task (`assignedBy` in `list_project_tasks`) in `<data folder>/memory/run_history_index.json`:
  - **Its entry is there, without a date in `archivedAt`:** ask the person to go on in that conversation, where they agreed to the feature.
  - **It has no entry, or one with a date in `archivedAt`:** the person can't go back to it. Give the Task to a new team under the same yes. Set it to CANCELLED first, which ends the earlier team for good, then to TODO with the comment that an earlier team worked on it and may have left a worktree and a branch beside `app/`, to be looked at first.

## 4. Put each feature into the app

When the team reports a Task finished:

1. Check the result as `project-task-management` describes. `app/` has to be on `origin/main`; when it is behind, `git pull --ff-only`.
2. When the board says that the person wants to be asked, ask, and wait for their answer. Then run `npm install` in `app/` and [install it](#install-the-app). When that fails, send the team the error and keep the Task open; if the person's app no longer opens, tell them that it is being repaired.
3. Close the Task and dispatch the next one.
4. Tell the person what is new, where to click first, that they have to open the app again, with [its link](#install-the-app), and that what they entered is still there. Then what comes next and about when.
