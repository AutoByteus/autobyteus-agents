// Runs an agent, Team or Org in an evaluation instance and talks to it as its user does.
//   "<nodeJsProgram>" instance.mjs <command> --instance FILE [--instance FILE ...] ...
//   --instance   a file with the answer of start_evaluation_instance (its answerFile). Given more than once, the command
//                does the same in each instance at the same time and prints each one's result under its file's name.
//   models --runtime R   the models R offers: ID (name) and the full name where it differs. R is claude_agent_sdk,
//                        codex_app_server, antigravity_cli, grok_build, deepseek_harness or autobyteus
//   run    (--agent ID | --team ID | --org ID) --runtime R --model M          an Org's ID is its folder's name
//          [--text T | --text-file F]  send this as the user, wait, print the answers; without it, the run's ID and agents
//          [--workspace FOLDER]        the run's folder, relative to the instance's work folder, which is the default
//          [--settings JSON]           model settings, such as {"reasoning_effort":"high"}
//          [--members JSON]            another model for a member: {"reviewer":{"llmModelIdentifier":"..."}}
//   say    (--text T | --text-file F)  a further message; waits and prints the answers
//   wait                               waits on; prints each agent's last message, or why its turn failed
//   gql    --query Q [--vars JSON]     any other call of the app's GraphQL API
//   When something is waited for: [--minutes 9] how long; 0 says at once what runs.
//   say and wait: [--run ID]; without it the run of the last message, or the run made last.
//   When something is sent: [--to A], an agent's run ID or its address in the run, such as /editor; without it the agent,
//   or the Team's coordinator; an Org needs it.
// A finished wait prints the run details: the run's workspace, and for each agent its last message and the folder of
// its Work Journal.
// M is a model's ID from the list or its full name. Done: one agent that delegated nothing, once its answer is complete;
// anything else, once every agent of the run, and every one it delegated to, has been idle for 30 s.
// Exit 0 done, 1 something failed or was refused, 3 still working.
import fs from "node:fs";
import path from "node:path";

const [command, ...rest] = process.argv.slice(2);
const args = {}, files = [];
for (let i = 0; i < rest.length; i += 2) {
  const name = rest[i].replace(/^--/, "");
  if (name === "instance") files.push(rest[i + 1]);
  else args[name] = rest[i + 1];
}
/** Ends one instance's command with its reason; the other instances go on. */
const fail = (message, exit = 1) => { throw Object.assign(new Error(message), { exit }); };
const need = (name) => args[name] ?? fail(`missing --${name}`);
const textGiven = () => args.text ?? (args["text-file"] === undefined ? undefined : fs.readFileSync(args["text-file"], "utf8"));
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const KINDS = { agent: "agents", agent_team: "agent_teams", agent_org: "agent_orgs" };
const WORKING = ["running", "initializing"];
/** The records an agent makes by working; a new run also has its instructions, and a sent message is the user's. */
const DOINGS = ["assistant", "reasoning", "tool_call", "tool_result", "turn_failure"];
const listed = ({ modelIdentifier, name, canonicalName }) =>
  `${modelIdentifier}  (${name})${canonicalName && canonicalName !== modelIdentifier ? `  ${canonicalName}` : ""}`;

/** One evaluation instance, as the answer of its start describes it. */
function open(file) {
  const answer = JSON.parse(fs.readFileSync(file, "utf8"));
  const folder = path.dirname(answer.credentialFile);
  const headers = { "content-type": "application/json", authorization: `Bearer ${fs.readFileSync(answer.credentialFile, "utf8").trim()}` };

  async function gql(query, variables = {}) {
    const response = await fetch(`${answer.address}/graphql`, { method: "POST", headers, body: JSON.stringify({ query, variables }) })
      .catch((error) => fail(`no answer from ${answer.address}: ${error.cause?.code ?? error.message}`));
    const { data, errors } = await response.json();
    if (errors) fail(errors.map((error) => error.message).join("\n"));
    return data;
  }
  /** Opens a socket, sends `message` when it is connected, and resolves with what `take` returns for an event. */
  const socket = (route, message, take, atOpen = false) => new Promise((resolve, reject) => {
    const ws = new WebSocket(answer.address.replace("http", "ws") + route, { headers });
    const end = (settle, value) => { clearTimeout(timer); ws.close(); settle(value); };
    const timer = setTimeout(() => end(reject, new Error(`no answer on ${route} in 60 s`)), 60_000);
    const send = () => ws.send(JSON.stringify(message));
    if (atOpen) ws.onopen = send;
    ws.onerror = () => end(reject, new Error(`no connection to ${route}`));
    ws.onmessage = ({ data }) => {
      try {
        const event = JSON.parse(data);
        if (!atOpen && event.type === "CONNECTED") return send();
        if (event.type === "ERROR") fail(event.payload?.message ?? data);
        const got = take(event);
        if (got !== undefined) end(resolve, got);
      } catch (error) {
        end(reject, error);
      }
    };
  });

  /** The instance's own note for later commands: the run made or used last, and the message sent last. */
  const stateFile = path.join(folder, "test-run.json");
  const state = () => { try { return JSON.parse(fs.readFileSync(stateFile, "utf8")); } catch { return {}; } };
  const keep = (value) => fs.writeFileSync(stateFile, JSON.stringify(value));
  const lastRun = () => args.run ?? state().run ?? fail("missing --run: no run was made in this instance with this script");

  const folderOf = (kind, id) => path.join(answer.memoryFolder, KINDS[kind], id);
  const kindOf = (run) => Object.keys(KINDS).find((kind) => fs.existsSync(folderOf(kind, run))) ?? fail(`no run ${run} in this instance`);
  /** Every agent of the run, and of the runs it delegated. */
  async function agentsOf(run) {
    const { rows } = (await gql("query($k:String!,$r:String!){runTree(kind:$k,runId:$r)}", { k: kindOf(run), r: run })).runTree;
    const agents = rows.filter((row) => row.openTarget && !/team$/.test(row.kind));
    return agents.map((row) => ({ name: row.name, address: row.address, ...row.openTarget }));
  }
  function coordinatorOf(run) {
    const { rootTeam } = JSON.parse(fs.readFileSync(path.join(folderOf("agent_team", run), "team_run_execution_tree.json"), "utf8"));
    return rootTeam.members.find((member) => member.address === rootTeam.coordinatorAddress).agentRunId;
  }
  /** The folder of the agent whose records a file holds: a compaction moves the older ones into a folder inside it. */
  const ownerOf = (file) => path.basename(path.dirname(file)) === "raw_traces_archive" ? path.dirname(path.dirname(file)) : path.dirname(file);
  /** The agent's record files in the memory folder, oldest first. */
  const recordFiles = (agentRunId) => fs.readdirSync(answer.memoryFolder, { recursive: true })
    .filter((file) => /^raw_traces_(\d+|active)\.jsonl$/.test(path.basename(file)) && path.basename(ownerOf(file)) === agentRunId)
    .sort((a, b) => path.basename(a).localeCompare(path.basename(b)));
  /** The agent's records, oldest first; a line still being written is left out. */
  function records(agentRunId) {
    return recordFiles(agentRunId)
      .flatMap((file) => fs.readFileSync(path.join(answer.memoryFolder, file), "utf8").split("\n"))
      .flatMap((line) => { try { return [JSON.parse(line)]; } catch { return []; } });
  }
  /** The folder of the agent's Work Journal, or null when it has none. It is written just after a turn's records. */
  async function journalOf(agentRunId) {
    const file = recordFiles(agentRunId).at(-1);
    if (!file) return null;
    const journal = path.join(answer.memoryFolder, ownerOf(file), "work_journal");
    for (let tries = 0; tries < 10 && !fs.existsSync(journal); tries++) await sleep(100);
    return fs.existsSync(journal) ? journal : null;
  }
  /** What an agent did since the message with this ID, when it is the one that got it; otherwise all it did. */
  function since(agentRunId, messageId) {
    const traces = records(agentRunId);
    const at = messageId ? traces.findLastIndex((trace) => trace.trace_type === "user" && trace.message_id === messageId) : -1;
    return { got: at >= 0, traces: traces.slice(at + 1) };
  }
  /** Whether the agent that got the message has finished its answer: its message or why its turn failed. */
  function answered(agentRunId, messageId) {
    const { got, traces } = since(agentRunId, messageId);
    const last = traces.findLast((trace) => ["assistant", "turn_failure", "user"].includes(trace.trace_type));
    return got && last !== undefined && last.trace_type !== "user";
  }

  /** The runtime's models. A provider without a list reads it first, unless every wanted name is listed already. */
  async function models(runtime, wanted) {
    const read = async () => (await gql("query($r:String){providerModelCatalogSnapshots(runtimeKind:$r){ownerProvider{id} llmModels{modelIdentifier name canonicalName}}}", { r: runtime })).providerModelCatalogSnapshots;
    let providers = await read();
    const all = () => providers.flatMap(({ llmModels }) => llmModels);
    if (wanted && wanted.every((name) => all().some(({ modelIdentifier }) => modelIdentifier === name))) return all();
    const empty = providers.filter(({ llmModels }) => !llmModels.length);
    for (const { ownerProvider } of empty) {
      await gql("mutation($p:String!,$r:String!){ensureProviderModelCatalog(providerId:$p,runtimeKind:$r){__typename}}", { p: ownerProvider.id, r: runtime });
    }
    if (empty.length) providers = await read();
    return all();
  }
  /** Gives each launch its model as the app lists it; an unknown name is refused here, before a run exists. */
  async function asListed(launches) {
    const lists = new Map();
    for (const runtime of new Set(launches.map(({ runtimeKind }) => runtimeKind))) {
      const wanted = launches.filter((launch) => launch.runtimeKind === runtime).map((launch) => launch.llmModelIdentifier);
      // With no list to read the name goes to the app as it is, as the app itself takes it then.
      lists.set(runtime, await models(runtime, wanted).catch(() => []));
    }
    for (const launch of launches) {
      const list = lists.get(launch.runtimeKind), name = launch.llmModelIdentifier;
      if (!list.length || list.some(({ modelIdentifier }) => modelIdentifier === name)) continue;
      const full = list.filter(({ canonicalName }) => canonicalName === name);
      const taken = full.find(({ modelIdentifier }) => modelIdentifier !== "default") ?? full[0];
      if (!taken) fail(`${launch.runtimeKind} offers no model ${name}. It takes:\n${list.map(listed).join("\n")}`);
      launch.llmModelIdentifier = taken.modelIdentifier;
    }
  }

  /** The agent a message goes to: by run ID or address; without one the agent itself, or the Team's coordinator. */
  async function recipient(run, kind) {
    if (!args.to) return kind === "agent" ? run : kind === "agent_team" ? coordinatorOf(run) : fail("an Org needs --to: an agent's run ID or address, such as /editor");
    const agents = await agentsOf(run);
    const found = agents.filter(({ agentRunId, address }) => agentRunId === args.to || address === args.to);
    const names = (some) => some.map(({ address, agentRunId }) => `${address} ${agentRunId}`).join(", ");
    if (found.length !== 1) {
      fail(found.length ? `several agents at ${args.to}, give a run ID: ${names(found)}` : `no agent ${args.to} in run ${run}, which has ${names(agents)}`);
    }
    if (kind === "agent" && found[0].agentRunId !== run) fail(`a message to the run of an agent goes to that agent, not to ${args.to}`);
    return found[0].agentRunId;
  }
  async function send(run, content) {
    const kind = kindOf(run), agent = await recipient(run, kind), id = `user-${Date.now()}`;
    const target = { agent: {}, agent_team: { agent_run_id: agent }, agent_org: { root_subject_kind: "agent_org", root_run_id: run, target_agent_run_id: agent, command_id: id } }[kind];
    // Noted before sending: by it the wait knows which answer is the one to this message.
    const kept = state();
    keep({ ...(kept.run === run ? kept : {}), run, messageId: id });
    const message = { content, context_file_paths: [], image_urls: [], message_id: id, dedupe_key: id };
    await socket(`/ws/${kind.replace("_", "-")}/${run}`, { type: "SEND_MESSAGE", payload: { ...message, ...target } }, (event) => {
      if (event.payload?.accepted === false) fail(event.payload.message ?? JSON.stringify(event.payload));
      return JSON.stringify(event).includes(id) || undefined; // the app names the message once it has it
    });
  }

  /** For each agent at work: the tool call it has open and since when, or else the time of its last record. */
  function stillRunning(agents, states) {
    const now = new Map(states.flatMap((run) => run.agents ?? []).map((agent) => [agent.agentRunId, agent]));
    const lines = agents.flatMap(({ name, agentRunId }) => {
      const { status, backgroundTasksRunning } = now.get(agentRunId) ?? {};
      if (!WORKING.includes(status) && !(backgroundTasksRunning > 0)) return [];
      const traces = records(agentRunId);
      const ended = new Set(traces.filter((trace) => trace.trace_type === "tool_result").map((trace) => trace.tool_call_id));
      const call = traces.findLast((trace) => trace.trace_type === "tool_call" && !ended.has(trace.tool_call_id));
      const doing = call ? `${call.tool_name} ${JSON.stringify(call.tool_args?.command ?? call.tool_args ?? {}).slice(0, 200)}` : "no tool call open, last record";
      const ts = (call ?? traces.at(-1))?.ts;
      const when = ts ? ` since ${new Date(ts * 1000).toLocaleTimeString("en-GB")} (${Math.round((Date.now() / 1000 - ts) / 60)} min)` : "";
      const background = backgroundTasksRunning > 0 ? `, ${backgroundTasksRunning} in the background` : "";
      return [`--- ${name} (${agentRunId}) works: ${doing}${when}${background}`];
    });
    return [...lines.length ? lines : ["no agent is at work, and the run is not done yet"], "still working: call wait again"].join("\n");
  }
  /** Waits until the run is done with what was asked and gives its agents; when the time is over, says what still runs. */
  async function untilDone(run, asked) {
    const kind = kindOf(run), end = Date.now() + Number(args.minutes ?? 9) * 60_000;
    for (let idleSince = null; ;) {
      const agents = await agentsOf(run);
      const runs = [...new Map([{ runKind: kind, runId: run }, ...agents].map(({ runKind, runId }) => [runId, { kind: runKind, runId }])).values()];
      const states = await socket("/ws/run-status", { type: "SUBSCRIBE", payload: { runs } }, (event) => event.type === "RUN_STATUS_SNAPSHOT" ? event.payload.runs : undefined, true);
      if (states.some(({ status, backgroundTasksRunning }) => WORKING.includes(status) || backgroundTasksRunning > 0)) idleSince = null;
      else {
        // One agent that delegated nothing is done as soon as its answer is there; anything else after 30 s without work.
        if (kind === "agent" && agents.length === 1 && answered(agents[0].agentRunId, asked)) return agents;
        idleSince ??= Date.now();
        if (Date.now() - idleSince >= 30_000) return agents;
      }
      if (Date.now() >= end) fail(stillRunning(agents, states), 3);
      await sleep(1_000);
    }
  }
  const logTail = () => {
    try {
      return fs.readFileSync(path.join(folder, "server.log"), "utf8").split("\n").filter((line) => line.trim()).slice(-15).map((line) => line.slice(0, 300)).join("\n");
    } catch {
      return "(no log)";
    }
  };
  /**
   * Waits for the run and prints its run details: the workspace, and each agent's last message and where its Work
   * Journal lies. An answer from before the message sent last is none.
   */
  async function follow(run, print) {
    const { messageId: asked, workspace } = state().run === run ? state() : {};
    const seen = (await untilDone(run, asked)).map((agent) => ({ ...agent, ...since(agent.agentRunId, asked) }));
    const addressed = seen.filter(({ got }) => got);
    const lost = asked !== undefined && !addressed.length;
    print("run details");
    if (workspace) print(`workspace: ${workspace}`);
    for (const { name, agentRunId, got, traces } of seen) {
      const last = lost ? undefined : traces.findLast((trace) => ["assistant", "turn_failure"].includes(trace.trace_type));
      const words = last?.trace_type === "turn_failure" ? `TURN FAILED (${last.error_code}): ${last.content}`
        : last?.content ?? (got || lost ? "(no answer to the message sent)" : "(has not worked)");
      print(`--- ${name} (${agentRunId})\n${words}\nwork journal: ${await journalOf(agentRunId) ?? "none"}\n`);
    }
    if (lost || !(addressed.length ? addressed : seen).some(({ traces }) => traces.some((trace) => DOINGS.includes(trace.trace_type)))) {
      fail(`no agent worked on it. The last lines of the instance's log:\n${logTail()}`);
    }
  }

  return { answer, gql, models, asListed, keep, lastRun, send, follow, agentsOf };
}

const commands = {
  async models(at, print) {
    print((await at.models(need("runtime"))).map(listed).join("\n"));
  },
  async run(at, print) {
    const text = textGiven();
    if (text !== undefined && args.org && !args.to) fail("an Org needs --to: an agent's address, such as /editor");
    const { workFolder } = at.answer;
    if (!workFolder && !args.workspace) fail("missing --workspace: this app's answer has no workFolder");
    const launch = { runtimeKind: need("runtime"), llmModelIdentifier: need("model"), llmConfig: args.settings ? JSON.parse(args.settings) : null,
      autoExecuteTools: true, workspaceRootPath: path.resolve(workFolder ?? ".", args.workspace ?? ".") };
    const members = Object.fromEntries(Object.entries(args.members ? JSON.parse(args.members) : {}).map(([name, own]) => [name, { ...launch, ...own }]));
    await at.asListed([launch, ...Object.values(members)]);
    let made;
    if (args.agent) {
      made = (await at.gql("mutation($i:CreateAgentRunInput!){made:createAgentRun(input:$i){success message id:runId}}", { i: { agentDefinitionId: args.agent, ...launch } })).made;
    } else if (args.team) {
      const { teams } = await at.gql("{teams:agentTeamDefinitions{id nodes{memberName ref refScope}}}");
      const team = teams.find(({ id }) => id === args.team) ?? fail(`no Team ${args.team} in this instance`);
      const memberConfigs = team.nodes.map(({ memberName, ref, refScope }) => ({ memberAddress: `/${memberName}`,
        agentDefinitionId: /team_local/i.test(refScope) ? `team-local-agent:${team.id}:${ref}` : ref, ...(members[memberName] ?? launch) }));
      made = (await at.gql("mutation($i:CreateAgentTeamRunInput!){made:createAgentTeamRun(input:$i){success message id:teamRunId}}",
        { i: { teamDefinitionId: team.id, teamConfigs: [{ teamAddress: "/", ...launch }], memberConfigs } })).made;
    } else {
      made = (await at.gql("mutation($i:CreateAgentOrgRunInput!){made:createAgentOrgRun(input:$i){success message id:agentOrgRunId}}",
        { i: { agentOrgDefinitionId: need("org"), rootConfiguration: launch, teamOverrides: [], agentOverrides: [] } })).made;
    }
    if (!made.success) fail(made.message);
    at.keep({ run: made.id, workspace: launch.workspaceRootPath });
    if (text === undefined) return print(JSON.stringify({ run: made.id, agents: await at.agentsOf(made.id) }, null, 1));
    print(`run ${made.id}`);
    await at.send(made.id, text);
    await at.follow(made.id, print);
  },
  async say(at, print) {
    const text = textGiven() ?? fail("missing --text or --text-file");
    const run = at.lastRun();
    await at.send(run, text);
    await at.follow(run, print);
  },
  async wait(at, print) {
    await at.follow(at.lastRun(), print);
  },
  async gql(at, print) {
    print(JSON.stringify(await at.gql(need("query"), args.vars ? JSON.parse(args.vars) : {})));
  },
};

if (!commands[command] || !files.length) {
  console.error("usage: the head of this file");
  process.exit(2);
}
/** Each instance's lines; the command goes on in the others when it fails in one. */
const results = files.map(async (file) => {
  const lines = [], print = (line) => lines.push(line);
  try {
    const at = open(file);
    await commands[command](at, print);
    return { lines, exit: 0, version: at.answer.appVersion };
  } catch (error) {
    print(error.message);
    return { lines, exit: error.exit ?? 1 };
  }
});
const done = await Promise.all(results);
if (command === "run") console.log(`AutoByteus ${done.find(({ version }) => version)?.version ?? "of a version the answer does not name"}`);
for (const [index, { lines }] of done.entries()) {
  if (files.length > 1) console.log(`=== ${files[index]}`);
  console.log(lines.join("\n"));
}
const exits = done.map(({ exit }) => exit);
// Standard output is written out before the process ends.
process.stdout.write("", () => process.exit(exits.includes(1) ? 1 : Math.max(...exits)));
