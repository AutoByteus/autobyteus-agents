# Live Checks In An AutoByteus App

Never run a test in the user's own app, data or agents. The calls below worked with AutoByteus 1.5.15-beta.7 to 1.5.20 (December 2026). When one fails, read the tool's description or the app's GraphQL schema and adapt.

## 1. Run in an isolated app instance

- **Copy the app first** on macOS: [copy-test-app.sh](../scripts/copy-test-app.sh) `<new folder>` prints the path of a copy with its own bundle ID. An instance started from `/Applications/AutoByteus.app` keeps the user's own app from updating, and then from starting.
- **Start** one per run, since agents in one instance see each other's Projects, runs and memory, from the AutoByteus repository (see its `docs/isolated-app-instances.md`): `pnpm --silent isolated-app start --app <copy> --data-root /private/tmp/<short-name>`. Its JSON output holds `instanceId`, `serverPort` and `dataRoot` under `result`. `stop <instanceId>` stops it and removes its data. `list` shows all of them: before stopping one, check that its data root is yours. A run that needs provider keys takes them from the test vault the repository's `TESTING.md` describes; `claude_agent_sdk` uses the computer's Claude login.
- **Keep it off the user's files.** The instance's agents see the host's processes and can read the user's files. An agent that looks for its skill searches the whole home folder. On macOS start it with [test-home.sh](../scripts/test-home.sh) `<new folder> <profile> <start command>`, from a folder that is not closed and with only the environment variables it needs: it gets a home folder of its own, with links to the logins, and [home-closed.sb](../scripts/home-closed.sb) closes the user's. Add your test material and the user's repositories and data outside the home folder where the profile says so. The launcher then runs from a copy outside the denied folders, and in `launchEnvironment.mjs` this copy adds `output.ELECTRON_DISABLE_SANDBOX = '1'`: the launcher drops the variable when you set it outside, and without it the app exits at the start. On Linux with root, `unshare --pid --fork --mount-proc --kill-child <start command>` gives it its own process list; stop it with SIGKILL to `unshare`. Give the agents copies of repositories, and scan afterwards (§3).
- **Credential:** without one GraphQL answers 401. [node-credential.py](../scripts/node-credential.py) `<dataRoot> <serverPort> <file>` gets one over the node's local socket and writes it to the file (mode 0600) without printing it. The socket path must stay under 104 bytes on macOS, hence the short data root. Send it as `Authorization: Bearer`, and to [send-message.mjs](../scripts/send-message.mjs) with `--credential-file`. Never print, log or copy it, and delete the file at the end.
- **Import** a package copy: `mutation { importAgentPackage(input: { sourceKind: LOCAL_PATH, source: "<folder>" }) { __typename } }`; after editing its files, `reloadAgentPackageDefinitions`; `removeAgentPackage(packageId: "local:<url-encoded path>")` removes one. Check with `agentDefinitions`, `agentTeamDefinitions` or `agentOrgDefinitions` (members, handoffs, `loadIssues`) that only the text under test is loaded. A team-local agent's ID is `team-local-agent:<team-id>:<agent-id>`. A skill from another repository loads with `addSkillSource(path:)`.
- **Start a run.** Models: `providerModelCatalogSnapshots(runtimeKind: "claude_agent_sdk") { llmModels { modelIdentifier name } }`.
  - **Agent:** `createAgentRun(input: { agentDefinitionId, workspaceRootPath, llmModelIdentifier, runtimeKind, autoExecuteTools: true }) { success message runId }`.
  - **Team:** `createAgentTeamRun(input: { teamDefinitionId, teamConfigs: [{ teamAddress: "/", runtimeKind, llmModelIdentifier, autoExecuteTools: true, workspaceRootPath }], memberConfigs: [{ memberAddress, agentDefinitionId, runtimeKind, llmModelIdentifier, autoExecuteTools: true, workspaceRootPath }] })`, with an entry for every member.
  - **Org:** `createAgentOrgRun(input: { agentOrgDefinitionId, rootConfiguration: { runtimeKind, llmModelIdentifier, autoExecuteTools: true, workspaceRootPath }, teamOverrides: [], agentOverrides: [] })`.
  - **Member run IDs:** `<dataRoot>/server-data/memory/agent_teams/<teamRunId>/team_run_execution_tree.json`, or `getAgentOrgRunInspection(orgRunId)`.
- **Send** with [send-message.mjs](../scripts/send-message.mjs): `--kind agent --agent <runId>`, or `--kind team` or `org` with `--run <teamRunId or orgRunId> --agent <member runId>`; `--text-file` for a long text; `--ws-module` names a `package.json` whose `node_modules` has `ws`, such as the AutoByteus server's.
- **Wait** with [wait-for-reply.mjs](../scripts/wait-for-reply.mjs): it prints the final reply. A short intermediate message can end it early, so also check the finished files and that the run is idle.
- **Read** the run memory in `<dataRoot>/server-data/memory`.

### Agents with browser or screen tools

From 1.5.13 on, the browser tools run in the instance's own browser. In an older app, and for desktop tools in any version, an instance reaches the user's own browser or screen, where the user is signed in. Give the agent its own:

- **Display and browser:** for example `Xvnc :120 -localhost`, and Chromium on it with its own `--user-data-dir` and `--remote-debugging-port`.
- **Bridge:** run [test-browser-bridge.mjs](../scripts/test-browser-bridge.mjs) against that browser and start the app with `AUTOBYTEUS_BROWSER_BRIDGE_BASE_URL` and `AUTOBYTEUS_BROWSER_BRIDGE_TOKEN` pointing at it and `DISPLAY` set to the test display. Its test routes open a tab "another task" owns, and list every tab with who opened it.
- **Check** before the first call that the app's environment names only the test display and bridge, and afterwards that no tool call names the user's.

## 2. Run in a computer with AutoByteus

A disposable desktop in a container, with its own AutoByteus node; `autobyteus-computers` says how to create, use and destroy one. It has no Antigravity agents, media tools, integrations or browser tools, runs only released server code, and receives the request as a Task from you, not as a user's message.

- **One per version,** with `create_computer` and `autobyteus.agentPackages` from a copy: the old text from `git archive <old commit>`, the new from the branch. A repeat gets a fresh one, because memory search finds the earlier run. At most 4 at a time.
- **Prepare the copy first:**
  - a launch default with the model of real use, or `delegate_task` is refused: `"defaultLaunchConfig": { "runtimeKind": "claude_agent_sdk", "llmModelIdentifier": "opus", "llmConfig": null }` in `team-config.json` or `agent-config.json`;
  - a team-local agent to run alone goes into the copy's `agents/`;
  - a skill from another repository goes into the agent's `skills/`.
- **Inputs** go into `workspaceFolder` first; the request uses their path in the computer (`/home/autobyteus/workspace/...`). <!-- privacy-check: allow (the computer image's own path) -->
- **Run** with `delegate_task` to an address from the result's `node.agents` or `node.teams`, `node` set to the `computerId`, and the request word for word as the description. Answer as the user with `send_message_to` to that run ID and node.
- **Wait** with `wait-for-reply.mjs --memory <node.runMemoryFolder> --agent <runId>`: it also returns when the agent ends without a message to you. A waiting loop of your own holds back the messages that arrive.
- **It is removed** 30 minutes after its last use, and when your node restarts; a tool step that is silent for 30 minutes counts as no use. The folders stay.
- **Read** `workspaceFolder` and `node.runMemoryFolder`.

## 3. Observe, scan and clean up

- **Run memory:** `agents/<runId>/raw_traces_active.jsonl`, or `agent_teams/<teamRunId>/<memberRunId>/` for a member (`trace_type` `user`, `assistant`, tool calls; its modification time shows whether it still works). Messages: `team_communication_messages_active.jsonl` or `agent_org_communication_messages_active.jsonl`.
- **Scan** each transcript with [scan-transcript.py](../scripts/scan-transcript.py). An instance's own roots are its workspace, `dataRoot`, package copy and the app; its markers are the user's data folder and the other instances' folders. A computer's own roots are `--allow /home/autobyteus --allow /opt --allow /root`; its markers are the host's paths. <!-- privacy-check: allow (the computer image's own paths) -->
- **Memory:** start runs only when the user's apps keep at least 2 GB free and swap is not nearly full (macOS `memory_pressure`, Linux `/proc/meminfo`). A computer uses up to 6 GiB. Agents that build, test or run servers go one at a time until you have measured their peak (`ps -o rss=` over the process tree).
- **Clean up** whatever the outcome:
  1. Check that the artifact workspace has every run's results, the scores with their key and the tried texts. Don't follow links out of a computer's folders when you copy.
  2. End the runs (`terminateAgentRun`, `terminateAgentTeamRun`, `terminateAgentOrgRun`), stop the instances, `destroy_computer` and remove its kept folder.
  3. Stop leftover servers and scripts the agents started: stopping an instance does not end them. Find them by the test folder's path.
  4. Remove package copies, the copy of the app, temporary folders and copies of the user's material.
