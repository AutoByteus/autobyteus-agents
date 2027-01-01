// Runs an agent, Team or Org in an evaluation instance and talks to it as its user does.
//   "<nodeJsProgram>" instance.mjs <command> --instance <file with the answer of start_evaluation_instance> ...
//   models --runtime R                       the models R offers, ID (name): claude_agent_sdk, codex_app_server, antigravity_cli,
//                                            grok_build, deepseek_harness or autobyteus
//   run    (--agent ID | --team ID | --org ID) --runtime R --model M --workspace FOLDER     an Org's ID is its folder's name
//          [--settings JSON]                 model settings, such as {"reasoning_effort":"high"}
//          [--members JSON]                  another model for a member: {"reviewer":{"llmModelIdentifier":"..."}}
//          prints the run's ID and its agents
//   say    --run ID (--text T | --text-file F) [--to AGENT_RUN_ID]    without --to: the agent, or the Team's coordinator; an Org needs it
//   wait   --run ID [--minutes 9]            until every agent of the run, and every one it delegated to, is idle for 30 s;
//                                            prints each one's last message or why its turn failed. Exit 3: still working
//   gql    --query Q [--vars JSON]           any other call of the app's GraphQL API
import fs from "node:fs";
import path from "node:path";

const [command, ...rest] = process.argv.slice(2);
const args = {};
for (let i = 0; i < rest.length; i += 2) args[rest[i].replace(/^--/, "")] = rest[i + 1];
const need = (name) => args[name] ?? fail(`missing --${name}`);
const fail = (message, code = 1) => { console.error(message); process.exit(code); };
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const instance = args.instance ? JSON.parse(fs.readFileSync(args.instance, "utf8")) : fail("missing --instance (usage: the head of this file)", 2);
const headers = { "content-type": "application/json", authorization: `Bearer ${fs.readFileSync(instance.credentialFile, "utf8").trim()}` };

async function gql(query, variables = {}) {
  const response = await fetch(`${instance.address}/graphql`, { method: "POST", headers, body: JSON.stringify({ query, variables }) });
  const answer = await response.json();
  if (answer.errors) throw new Error(answer.errors.map((error) => error.message).join("\n"));
  return answer.data;
}
/** Opens a socket, sends `message` when it is connected, and resolves with what `take` returns for an event. */
const socket = (route, message, take, atOpen = false) => new Promise((resolve, reject) => {
  const ws = new WebSocket(instance.address.replace("http", "ws") + route, { headers });
  const end = (settle, value) => { clearTimeout(timer); ws.close(); settle(value); };
  const timer = setTimeout(() => end(reject, new Error(`no answer on ${route} in 60 s`)), 60_000);
  const send = () => ws.send(JSON.stringify(message));
  if (atOpen) ws.onopen = send;
  ws.onerror = () => end(reject, new Error(`no connection to ${route}`));
  ws.onmessage = ({ data }) => {
    const event = JSON.parse(data);
    if (!atOpen && event.type === "CONNECTED") return send();
    if (event.type === "ERROR") return end(reject, new Error(event.payload?.message ?? data));
    const got = take(event);
    if (got !== undefined) end(resolve, got);
  };
});

const KINDS = { agent: "agents", agent_team: "agent_teams", agent_org: "agent_orgs" };
const folderOf = (kind, id) => path.join(instance.memoryFolder, KINDS[kind], id);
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
/** The agent's last message, or why its last turn failed. */
function lastWords(agentRunId) {
  const file = fs.readdirSync(instance.memoryFolder, { recursive: true }).find((entry) => entry.endsWith(path.join(agentRunId, "raw_traces_active.jsonl")));
  if (!file) return "(has not worked)";
  const traces = fs.readFileSync(path.join(instance.memoryFolder, file), "utf8").split("\n").filter(Boolean).map((line) => JSON.parse(line));
  const last = traces.findLast((trace) => ["assistant", "turn_failure"].includes(trace.trace_type));
  return last?.trace_type === "turn_failure" ? `TURN FAILED (${last.error_code}): ${last.content}` : last?.content ?? "(no message)";
}

const commands = {
  async models() {
    const runtime = need("runtime");
    const read = async () => (await gql("query($r:String){providerModelCatalogSnapshots(runtimeKind:$r){ownerProvider{id} llmModels{modelIdentifier name}}}", { r: runtime })).providerModelCatalogSnapshots;
    for (const { ownerProvider, llmModels } of await read()) {
      if (!llmModels.length) await gql("mutation($p:String!,$r:String!){ensureProviderModelCatalog(providerId:$p,runtimeKind:$r){__typename}}", { p: ownerProvider.id, r: runtime });
    }
    console.log((await read()).flatMap(({ llmModels }) => llmModels.map(({ modelIdentifier, name }) => `${modelIdentifier}  (${name})`)).join("\n"));
  },
  async run() {
    const launch = { runtimeKind: need("runtime"), llmModelIdentifier: need("model"), llmConfig: args.settings ? JSON.parse(args.settings) : null,
      autoExecuteTools: true, workspaceRootPath: path.resolve(need("workspace")) };
    let made;
    if (args.agent) {
      made = (await gql("mutation($i:CreateAgentRunInput!){made:createAgentRun(input:$i){success message id:runId}}", { i: { agentDefinitionId: args.agent, ...launch } })).made;
    } else if (args.team) {
      const { teams } = await gql("{teams:agentTeamDefinitions{id nodes{memberName ref refScope}}}");
      const team = teams.find(({ id }) => id === args.team) ?? fail(`no Team ${args.team} in this instance`);
      const others = args.members ? JSON.parse(args.members) : {};
      const memberConfigs = team.nodes.map(({ memberName, ref, refScope }) => ({ memberAddress: `/${memberName}`,
        agentDefinitionId: /team_local/i.test(refScope) ? `team-local-agent:${team.id}:${ref}` : ref, ...launch, ...others[memberName] }));
      made = (await gql("mutation($i:CreateAgentTeamRunInput!){made:createAgentTeamRun(input:$i){success message id:teamRunId}}",
        { i: { teamDefinitionId: team.id, teamConfigs: [{ teamAddress: "/", ...launch }], memberConfigs } })).made;
    } else {
      made = (await gql("mutation($i:CreateAgentOrgRunInput!){made:createAgentOrgRun(input:$i){success message id:agentOrgRunId}}",
        { i: { agentOrgDefinitionId: need("org"), rootConfiguration: launch, teamOverrides: [], agentOverrides: [] } })).made;
    }
    if (!made.success) throw new Error(made.message);
    console.log(JSON.stringify({ run: made.id, agents: await agentsOf(made.id) }, null, 1));
  },
  async say() {
    const run = need("run"), kind = kindOf(run);
    const to = args.to ?? (kind === "agent" ? run : kind === "agent_team" ? coordinatorOf(run) : need("to"));
    const id = `user-${Date.now()}`;
    const message = { content: args.text ?? fs.readFileSync(need("text-file"), "utf8"), context_file_paths: [], image_urls: [], message_id: id, dedupe_key: id };
    const target = { agent: {}, agent_team: { agent_run_id: to }, agent_org: { root_subject_kind: "agent_org", root_run_id: run, target_agent_run_id: to, command_id: id } }[kind];
    await socket(`/ws/${kind.replace("_", "-")}/${run}`, { type: "SEND_MESSAGE", payload: { ...message, ...target } }, (event) => {
      if (event.payload?.accepted === false) throw new Error(JSON.stringify(event.payload));
      return JSON.stringify(event).includes(id) || undefined; // the app names the message once it has it
    });
    console.log("sent");
  },
  async wait() {
    const run = need("run"), end = Date.now() + Number(args.minutes ?? 9) * 60_000;
    let agents, idleSince = null;
    while (Date.now() < end) {
      agents = await agentsOf(run);
      const runs = [...new Map([{ runKind: kindOf(run), runId: run }, ...agents].map(({ runKind: kind, runId }) => [runId, { kind, runId }])).values()];
      const states = await socket("/ws/run-status", { type: "SUBSCRIBE", payload: { runs } }, (event) => event.type === "RUN_STATUS_SNAPSHOT" ? event.payload.runs : undefined, true);
      const working = states.some(({ status, backgroundTasksRunning }) => ["running", "initializing"].includes(status) || backgroundTasksRunning > 0);
      idleSince = working ? null : idleSince ?? Date.now();
      if (idleSince && Date.now() - idleSince >= 30_000) {
        for (const { name, agentRunId } of agents) console.log(`--- ${name} (${agentRunId})\n${lastWords(agentRunId)}\n`);
        return;
      }
      await sleep(5_000);
    }
    fail("still working: call wait again", 3);
  },
  async gql() { console.log(JSON.stringify(await gql(need("query"), args.vars ? JSON.parse(args.vars) : {}))); },
};
if (!commands[command]) fail("usage: the head of this file", 2);
await commands[command]().then(() => process.exit(0), (error) => fail(error.message));
