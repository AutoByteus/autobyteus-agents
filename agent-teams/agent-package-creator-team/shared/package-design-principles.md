# Agent Package Design Principles

## 1. Choose the package boundary from the work

| Kind | Owns | Use when | Files |
| --- | --- | --- | --- |
| Skill | How to do a task; no role, no routing | The skill itself is asked for, or several roles share it | `SKILL.md` in a skill source folder |
| Agent | One role: its identity, duty, tools and skills | One role can do the work | `agent.md`, `agent-config.json` in `agents/<agent-id>/` |
| Agent Team | Several roles and the handoffs between them | Roles need a shared coordination and routing boundary | `team.md`, `team-config.json`, team-local members in `agent-teams/<team-id>/` |
| Agent Org | Agents and Teams, and the handoffs between them | The work needs an organization around Teams | `org.md`, `org-config.json`, org-local members in `agent-orgs/<org-id>/` |

An Agent is standalone, team-local (`agents/` in a Team) or org-local (`agents/` in an Org). A Team is shared or org-local (`agent-teams/` in an Org). Use a shared member by reference; never copy its package. The reference works only when the app's catalog has that ID.

**Start with one Agent and one skill,** and try it on real tasks. Every handoff loses context: the receiver gets the result, not what the sender learned on the way. Every member is one more run to start and steer. Split the skill only when runs show that it is too big: the agent compacts in the middle of the work, or one skill mixes fields that need different instructions.

**Before a second Agent, ask:** does the next step need everything the first step learned, or must it judge that work independently, or run with different limits?

- *Needs it all: keep one Agent.* Research and writing stay together; a separate writer would have to understand the evidence again.
- *Judges independently: split.* An author thinks its own work is good; a fresh Agent whose job is to criticize finds the problems. A mode or skill switch inside one Agent keeps the same blind spots.
- *Other reasons to split:* a context that overflows too often (first try notes the agent keeps for itself), different tools, permissions or models, work that runs in parallel, a security boundary. A decision or output of its own is not one.

Record what each handoff loses and what the split gains.

## 2. Design responsibilities before files

For each role write down: what it receives, the decision or change it alone makes, the result the next role uses, how that result is checked, and how it ends (the outcomes that routing depends on).

Trace a normal path and each way back, from intake to the end. A handoff carries a finished result: the request, the outcome, constraints, approvals, absolute paths and the next action. The receiver needs only that, not the sender's branch, ticket steps or chat. Decisions of the user stay with the user: no role approves a change of behavior for them.

**Information the roles share.** A run starts fresh and can lose its earlier context, so the documents are the team's memory. How many there are doesn't matter; how the information is structured does.

- Each fact has one owner; other documents point to it by ID or path. Before adding a document, section, field or step, find where that fact already lives and extend it there.
- Each kind of record has one home. When several roles produce records that someone reads together, such as follow-ups, they write into one file, and their own documents cite the IDs. An index is a copy when it repeats results; it isn't when it holds something no other file has, such as what each item is about ([anti-pattern 33](package-anti-patterns.md#33-making-a-role-find-earlier-work-by-guessing-words)).
- A document follows the order of the work, and its name says its use: "test progress log", not "ledger".
- A recorded result (a test run, a decision) names what the next role needs to know whether it still holds, such as the commit and the evidence, so that role reuses it.
- A small change needs a small record.

**What an agent learns for all Projects** goes into its semantic memory: one private folder per agent, shared by all its runs, named in its instructions under `## Semantic Memory`. No config switch is needed. Facts true for every agent (the product, its words, the user's standing rules) go into the folder under `## Global Semantic Memory`. A Project's own work and state, such as a board, a catalog or a brief, stay in the Project. When an agent builds files that later runs look up (one per website, one per tool), its skill says:

- what goes there and how it is laid out, and what stays in the Project (for example which account it uses);
- how runs that write the same file at once keep from undoing each other: the app does not coordinate them;
- where the files go when the section is missing (an older app);
- that files already kept in Projects are used until semantic memory has them.

## 3. Give each rule one authoritative file

| What | Owner |
| --- | --- |
| Who the agent is, which skill to use when, what it does after the work; the whole work contract when it has no skill | `agent.md` |
| Tools, skills, runtime settings | `agent-config.json` |
| How the work is done: inputs, steps, decisions, records, checks, recovery, outcomes | the skill's `SKILL.md` |
| What the Team is for, what each member does, how a request enters | `team.md` |
| Members, coordinator, addresses, handoff rules inside the Team | `team-config.json` |
| What the Org is for, how its members work together | `org.md` |
| Its members and the handoff rules between them | `org-config.json` |
| Longer standards, examples, output shapes | the skill's references and templates |
| Finding things, for people | `README.md`, docs |

Elsewhere, point to the owner instead of saying it again. Recipients belong in the config, not in a skill.

## 4. Apply one authoring standard

A package is built like software: one owner per rule, clear interfaces, tests. Two things differ. The runtime is a model that interprets, so say the purpose, the boundary and the few things that must happen, and leave the rest to its judgement. And its bugs are silent: wrong wording or two copies that drift apart give no error.

The five levels, from the flow down to the lines. Fix the highest failing level first: work on lines is wasted when the flow is wrong.

1. **The flow:** every use case works from its trigger to its end. Every result handed on has a receiver, every step has the tools it needs, every tool serves a step, and what a step needs comes before it.
2. **The nodes:** as few Agents, files and steps as the work needs (§1). Every behavior, route, rule, fact and kind of record has one owner (§2, §3).
3. **The files:** each file has one purpose, for one reader at one moment of the work, and its name says what it holds. A skill links only files it uses.
4. **Inside each file:** the order follows the work, and an exception stands beside the action it changes. Every duty comes from something real: the request, the repository, an observed tool or file, an approval; an assumption is called one. Rules agree with each other. One thing has one name. Where a boundary would stay abstract there is an example.
5. **The lines:** each line changes what the agent does. The [writing anti-patterns](writing-anti-patterns.md) show how lines fail that.

Don't cut meaning with the words:

| Too short or too long | Right | Why |
| --- | --- | --- |
| "Send the result." | "Send the result to every exact `recipient_address` returned." | the short one loses the routing |
| "In order to validate the package, perform validation of the changed files." | "Check the changed files." | the extra words add no action or condition |

## 5. Attach skills deliberately

- **One Agent uses it:** put it in `<agent-root>/skills/<skill-name>/SKILL.md` and list the name in that Agent's `skillNames`.
- **Several Agents use the same behavior:** a standalone skill in a skill source folder. Don't take the `.codex/skills/` links of a repository for the source of another project.
- **No procedure to follow:** no skill.
- **Name:** lowercase with hyphens, for the work it describes; the folder, the frontmatter `name` and the config name are the same. Metadata files only in a format the runtime was seen to use.

Give each Agent only the tools its work or handoff uses.

## 6. Design Team coordination and routing

- `coordinatorMemberName` in `team-config.json` names a member. It gives that member no duties: intake, approval, forwarding and the final answer belong in its own work contract, with a summary in `team.md`.
- Team-local members use `refType: "agent"` and `refScope: "team_local"`. Routes use rooted addresses such as `/planner`, and every one resolves.
- A route's condition names a status or file that a member really produces. Success, recovery, notification and the end each have their own condition. A review or escalation is a route for a condition, not a stage for every request.
- A role finishes its work, saves the result, and sends each recipient the rules return a short message: the result's absolute path, the outcome, the next action, the files needed for that action. Then it stops: it invents no address, does not poll, and does not do the next role's work. It does not use `delegate_task` to go around a route.
- When the user asks a role to bring in an agent or team, it does, also without a matching rule: `delegate_task` to delegate, `send_message_to` to message. It contacts nobody that neither the user nor the rules named.
- A skill describes its own outcomes, not another team's internals.

## 7. Design Org membership and cross-member routing

`org-config.json` has `members`, `handoffs`, `avatarUrl` and `defaultLaunchConfig` (`null` when not set), and no coordinator. An Agent that coordinates does so by its own work contract.

- **A shared Team:** `refType: "agent_team"`, `refScope: "shared"`, `ref` its catalog ID. It keeps its coordinator, skills and own handoffs.
- **An org-local Agent or Team:** `refScope: "org_local"`, with the `ref` form the repository uses. A Team still has its `team-config.json`.
- **Org `handoffs`** hold only routes between members, to direct Agents or members inside a Team, such as `/engineering_org/platform_engineering_manager`. Check the whole address. A Team's own routes stay in the Team.

**Delegated copies** (seen in AutoByteus, 2026-10-19): delegating starts an independent copy. A copy of a Team or Agent of the Org carries the Org's rules for its address. A message to an address reaches only the standing instance; a copy is reached only by its run ID, so a reply addressed to a Team does not reach the copy that asked. A copy has one Task at a time.

A shared reference can be written correctly and still not exist in this app: check the catalog, or report it as unchecked.

## 8. Update and restructure safely

**Before creating,** look at the repository's instructions, similar packages and the app's built-in definitions, so the new one does not collide with an existing one.

**Every update judges the structure again.** Many small changes, each right alone, make a package drift, and structure left for later is rarely fixed. The signs:

- a name that no longer fits the content;
- a file that keeps getting sections for other readers;
- one task that sends the reader through many files, or a rule that needs many cross-links;
- fixes that each add a file or section;
- one thing under several names.

Ask whether you would draw these files the same way if you started fresh. Split a file whose parts serve different readers or moments; merge files that do one job.

**Restructure first,** in its own commit that moves text and changes no rule; then the change lands on a structure that fits.

1. Start from the readers and what each needs when.
2. Map every old file, section and name to its new home. Repeats go; no check goes.
3. Keep each requirement as strong as it was, and update every link.
4. See in a live run that the agents still behave as before.

Remove what the change replaces. Keep an old path only for a user of it you can name, and say until when.
