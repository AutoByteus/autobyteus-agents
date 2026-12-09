# Agent Package Design Principles

Adapt the examples to the target repository's schema and catalog.

## 1. Choose the package boundary from the work

| Kind | Owns | Use when | Required definition files |
| --- | --- | --- | --- |
| Standalone Skill | Reusable instructions for how to perform a task; no role identity or member routing. | The skill itself is the requested deliverable or several roles can share it. | `SKILL.md` at a confirmed skill source root; optional linked resources only as needed. |
| Agent | One role's identity, responsibility, and tool/skill wiring. | One role can own the requested work without a Team routing contract. | `agent.md`, `agent-config.json` under `agents/<agent-id>/`. |
| Agent Team | Cooperation among distinct roles and conditional internal handoffs. | Multiple roles need a shared coordination/routing boundary. | `team.md`, `team-config.json`, and definitions for team-local members under `agent-teams/<team-id>/`. |
| Agent Org | Membership of Agents and/or Teams and cross-member handoffs. | The requested system needs an organization-level boundary. | `org.md`, `org-config.json`, plus any org-local members under `agent-orgs/<org-id>/`. |

An Agent definition can be standalone, team-local under a Team's `agents/`, or org-local under an Org's `agents/`. A Team can be shared or org-local under an Org's `agent-teams/`. Reuse a shared member by reference instead of copying its internal package. A reference to an imported shared member is viable only when that member ID is present in the runtime catalog.

**Start with one Agent and one skill.** Every handoff loses context: the receiver gets the sender's result, not what the sender learned on the way (a research brief carries less than the research behind it), and every member is another run to start and steer. So begin with one Agent whose one skill does the whole job, and test it on real tasks. Split the skill into stages only when runs show it is too big or unreliable: the agent compacts in the middle of the work, or one skill mixes domains that need different instructions.

**Before proposing a second Agent, ask: does the next step need everything the first step learned, or must it judge that work independently or run with different limits?** Keep one Agent for the first. Research then writing stays together: a separate writer would have to re-load and re-understand the evidence the researcher already holds. Split for the second. Implementation then review splits: an author reviewing its own work thinks it did well, while a fresh Agent whose job is to criticize finds the problems, and it still reads the requirements and the work. Split for independence, not for sequence; a mode or skill switch inside one Agent keeps the same context and blind spots. Other reasons to split are a context that overflows or compacts too often (try notes the agent keeps for itself first), different tools, permissions or models, work that runs in parallel (helpers may gather in parallel, but one Agent does the thinking that needs it all), and a security boundary. A distinct decision or output alone is not one. Record in the result what each handoff loses and what the split gains, and give the Agents clean handoff rules. A reviewer or coordinator needs a real work contract, not a title.

## 2. Design responsibilities before files

For each role, write a compact contract:

- **Input:** request, evidence, constraints, and artifact paths it receives.
- **Owned work:** the decision or transformation it alone makes.
- **Output:** durable result and domain artifact the next owner can consume.
- **Quality gate:** how its output is checked, including approval when required.
- **Exit:** result classification and next-action information available for routing.

Trace a normal path and each meaningful return path from intake to terminal result. A handoff should move a completed, classified result across a real ownership boundary, carrying the original request, the status or decision, constraints, approvals, absolute artifact paths, and the next action. The receiver should depend on that result and evidence, not the sender's private ticket lifecycle, branch, worktree, implementation detail, or undocumented chat memory. Keep user decisions with the user; a role cannot silently approve a material behavior change on their behalf.

**Information the roles share.** In an agent team, the documents are the roles' memory and the audit trail: each run starts fresh and may lose earlier context, so what is not written down is lost. Do not judge them by how many there are; judge how the information is structured:

- Before adding a document, section, field, or step, find where that fact already lives, and extend its owner instead of adding another place.
- Give each fact one owner; other documents point to it by ID or path instead of copying it.
- Give each kind of record one home. When several roles produce records of the same kind and someone uses them together, such as follow-ups found by any role, keep them in one file the roles add to; each role's own document cites their IDs. Records spread over several documents make every reader know all the places and merge them. A file that moves records into one home is not a duplicate; a file that copies them, such as an index of results that live elsewhere, is. An index that records what each item is about, a fact no other file holds, and points to the items is not a copy: it is the table of contents a role needs when it looks earlier work up by meaning ([anti-pattern 33](package-anti-patterns.md#33-making-a-role-find-earlier-work-by-guessing-words)).
- Order a document the way the work happens, and name it for its use: a "test progress log", not a "ledger".
- Record a result a role produced (a test run, a decision) with what the next role needs to judge whether it still holds, such as the commit and the evidence, so the next role reuses it instead of repeating it.
- A restructure removes repeats, never checks ([step 4](../SKILL.md#4-validate-and-recover) verifies this).

Keep it in proportion: a small change needs a small record.

**Knowledge an agent reuses across Projects.** A run works in one Project's workspace, so the files it writes there serve that Project. What an agent learns about its own craft, such as how a website or a tool works, serves its runs in every Project; kept in one Project's folder, it is missing in the next. Every agent has semantic memory; `agent-config.json` has no switch for it. The app gives each agent one private folder, shared by all its runs in every Project and team, and names it in a `## Semantic Memory` section of each run's instructions, which tells the agent to keep its reusable knowledge there. A `## Global Semantic Memory` section names the node's folder for facts true for every agent, such as what the product is, its words and the user's standing rules; an agent's own craft goes to its own folder. When an agent's craft builds files that later runs look up (one per website, one per tool), its skill says:
- what goes there and how it is laid out;
- what stays in the Project: its own choices and state, such as which account it uses;
- how runs that write the same file at once avoid undoing each other, since the app does not coordinate them;
- where the files go when the section is absent (an app older than semantic memory);
- for an agent that already keeps such files in Projects, that it uses them where its semantic memory has nothing yet, and records new knowledge in semantic memory.

An agent whose files are the Project's own work or state, such as a board, a catalog or a brief, keeps them in the Project; its skill needs no semantic memory text.

## 3. Give each rule one authoritative file

| Concern | Owner |
| --- | --- |
| Agent identity, purpose, runtime stance, attached-skill reminder when applicable, universal post-work transition; compact work contract if no skill is attached | `agent.md` |
| Tool names, skill attachment, processors, lifecycle/runtime settings | `agent-config.json` |
| Specialist inputs, procedure, decisions, artifacts, validation, recovery, result classification | Its `SKILL.md` |
| Team purpose, member boundaries, entry contract, high-level cooperation | `team.md` |
| Team roster, coordinator, rooted addresses, conditional internal routes | `team-config.json` |
| Org purpose, member boundaries, cross-member cooperation | `org.md` |
| Org placements and conditional cross-member routes | `org-config.json` |
| Detailed principles, schemas, examples, and output skeletons | Linked skill references/templates |
| Human-facing discovery and navigation | `README.md` or package documentation |

Short pointers are useful; competing procedures are not. When an Agent has a skill, keep its detailed work instructions there rather than repeating them in its shell, Team/Org summary, or README. Keep conditional recipient addresses in the applicable configuration, not in a skill. A containing Team or Org can state a communication convention without taking ownership of a member's procedure.

## 4. Apply one authoring standard

**Design a package like software.** The boundaries (§1) are its architecture; the path from request to result (§2) is its data-flow spine; one owner per rule and per fact (§2, §3) is its single source of truth, and one home per kind of record is its one table per entity; handoffs and their files are its interfaces; restructuring compares old and new so no check is lost; validation and real runs are its tests. Duplication is a smell, as in code. Two differences matter. The runtime is a model that interprets: state the purpose, the boundary, and the few things that must happen, and trust its judgement for the rest; do not script every step. And its bugs are silent: two drifting copies or wrong wording fail without an error, so owners and real runs matter even more than in code.

The standard has five levels, from the flow down to the lines. Creating, analyzing and updating any target kind use the same levels: an analysis judges the whole affected package by them (the quality check, [Agent Package Creation](../SKILL.md) step 2), and create and update design and write by them. Fix the highest failing level first: a wrong flow makes work on files and lines wasted, and a structure that no longer fits is refactored before the change goes into it.

1. **The flow:** for each use case, the path from trigger and inputs through decisions, work, outputs, recovery, and handoff or stop works end to end. Every result a role hands on has a route; every step has the tools it needs, and every tool serves a step. Prerequisites come before the actions that depend on them.
2. **The nodes:** the smallest topology that can own the work (§1); each behavior, route, rule, fact and kind of record has one owner, and the others point to it (§2, §3).
3. **The files:** each file has one purpose and serves one reader at one moment of the work; its name says what it holds; each skill links only the files it uses. When this fails, restructure (§9).
4. **Inside each file:** the order follows the flow, and exceptions sit beside the action they modify. Obligations come from the user's request, the repository's contract, observed files and tools, or approvals; assumptions are marked as such. Rules agree with each other ([step 4](../SKILL.md#4-validate-and-recover), "a rule in a set of rules"). Terms stay stable; name the actor, action, object, condition and result where ambiguity would change what is done; give an example where a boundary would stay abstract.
5. **The lines:** each line changes what the agent does: an action, a condition, a scope, an owner, the evidence, the output, or a safety boundary. Cut a line that describes its file or who uses it (the files that use it link it and say when), an announcement, a repeat of a rule that has a home, history or incident detail the rule does not need, an instruction for what the model does anyway, and jargon. Keep meaningful distinctions and the prohibitions that prevent plausible failures. A package grows only by lines that do something.

The same test prevents both wordiness and over-shortening:

| Avoid | Use | Why |
| --- | --- | --- |
| “In order to validate the package, perform validation of the changed files.” | “Validate the changed files.” | The extra words add no action or condition. |
| “Follow the bundled `agent-package-creation` skill as the authoritative workflow for creating agent packages.” | “Follow `agent-package-creation`.” | Its attachment and scope are already clear. |
| “This shared principle is used by the writer and the reviewer.” | The principle itself. | The writer's and the reviewer's skills link it and say when to read it; the line changes nothing either does. |
| “Send the result.” | “Send the result to every exact `recipient_address` returned.” | The shorter version loses the routing requirement. |
| “Unverified currency.” | “Possibly outdated.” | Jargon hides the meaning. |
| “Verify in proportion to the diff.” | “Check what the diff touched.” | Names the action instead of a quality. |
| “Judge it by provenance, independence, deterministic/resettable behavior, and proportionate complexity.” | A short list: where it came from, needs no live service, same result every run. | A chain of abstract nouns and slash compounds becomes checks an agent can perform. |

Independent review occurs only when requested (the `analyze` operation) or required by the containing workflow. For a skill's trigger, instruction flow, and resources, apply the [skill-authoring principles](skill-authoring-principles.md).

## 5. Attach skills deliberately

Bundle a skill when one Agent owns its procedure: place it at `<agent-root>/skills/<skill-name>/SKILL.md` and attach `<skill-name>` in that Agent's `agent-config.json` `skillNames`; Team-local and org-local Agents follow the same rule beneath their own roots. Use a standalone skill when the skill has an independent consumer or several Agents genuinely share the same behavior: a folder containing `SKILL.md` at a confirmed skill-source root, such as `<skill-source-root>/<skill-name>/` or `<skill-source-root>/skills/<skill-name>/` when that repository uses a `skills/` grouping. Do not assume the current repository's `.codex/skills/` symlinks are the writable source of an unrelated project. An Agent with no skill-defined work need not have a skill.

Choose a lowercase hyphenated name that describes the work. Keep the folder, `SKILL.md` frontmatter `name`, and configured skill name aligned. If the target runtime requires additional metadata, use that runtime's observed format; do not invent a metadata file merely for completeness.

Give each Agent only the tools its work or handoff uses.

## 6. Design Team coordination and routing

A Team's `team-config.json` registers `coordinatorMemberName`; the selected member must exist in its roster. Registration alone does not assign intake, management, approval, forwarding, or final-response duties. Put those duties in the coordinator's actual work contract and summarize the relationship in `team.md`.

Team-local Agent members use the repository's `refType: "agent"` and `refScope: "team_local"` pattern, pointing to the local definition. Routes in `team-config.json` use rooted member addresses, such as `/planner` and `/validator`. Check that every `from` and `to` address resolves. Write route conditions from statuses and artifact readiness that a member actually produces. Make success, recovery, notification, and terminal paths distinguishable; reviews and escalation are conditional policies, not mandatory stages by default.

The sending role completes its own work and produces a classified, file-backed result before routing. The Team config selects recipients from that result. The sender persists the result first, sends each recipient the rules return a short message (the result's absolute path, the outcome, the next action, and the absolute paths of the files the recipient needs for its next step), and stops: it never invents a recipient address, polls a recipient, or does the next owner's work. Do not use `delegate_task` to bypass a configured route for a normal result.

Configured rules route the workflow's own results; they do not limit collaboration the user asks for. When the user explicitly asks a role to involve an agent or team at runtime (by name, address, or mention), the role sends that collaborator its persisted context even when no rule covers it, using the tool the request names: `delegate_task` to delegate, `send_message_to` to message. A role never contacts anyone that neither the user nor the rules named. A role's skill describes its own outcomes; it does not name other teams' internals or forbid user-directed collaboration.

## 7. Design Org membership and cross-member routing

An Org has `members`, `handoffs`, `avatarUrl`, and `defaultLaunchConfig` in `org-config.json`; use `null` for unauthored launch defaults. It has no `coordinatorMemberName` field. An executive/intake Agent may still own coordination through its own work contract; do not infer one from the Org file format.

- A shared Team mount uses `refType: "agent_team"`, `refScope: "shared"`, and the shared Team's catalog ID as `ref`. The Team keeps its coordinator, skills, and internal handoffs.
- An org-local Agent or Team uses `refScope: "org_local"` and an ID that resolves to the Org's local definition. Follow the target repository's observed `ref` encoding rather than guessing it. An org-local Team still uses a `team-config.json` for its internal routing.
- Org `handoffs` own only cross-member routes. Addresses may target direct Agents or nested Team members, such as `/engineering_org/platform_engineering_manager`. Verify the full rooted address through the member graph. Do not duplicate a child Team's internal routes at Org level.

**Delegated copies** (observed in AutoByteus, 2026-10-19): a member that delegates starts an independent copy. A copy of a mounted Team, or of a direct Org agent at its address, carries the Org's handoff rules for that address, so Org rules reach delegated work. A message by address reaches only the standing instance; a copy is reached only by its run ID, so a cross-member reply addressed to a Team reaches the standing Team, not the copy that asked. A copy has one current Task at a time.

Shared catalog references may be syntactically valid but unresolved in the current environment. Verify catalog availability when possible and otherwise report the dependency explicitly. Do not copy a private or external shared package just to make a local link appear resolved.

## 8. Boundary examples

These examples show where a responsibility belongs; adapt names and detail to the actual request.

- **Standalone Skill:** A reusable source-auditing procedure can live at `<skill-source-root>/<skill-name>/SKILL.md`, with a linked evidence checklist only if the procedure needs it. It has a trigger, inputs, checks, and output, but no `agent.md` or handoff roster. An Agent may later attach it explicitly through `skillNames`.
- **Individual Agent:** A research role owns evidence gathering and a research result. Its `agent.md` identifies that role, `agent-config.json` supplies its tools and attached research skill, and the skill explains its work. The Agent does not need a one-member Team merely to exist.
- **Team:** In the repository's Evidence-Driven Delivery example, Planner owns the next-task decision, Implementer executes that task, and Validator reports observed feedback. The Team config routes a completed `/validator` result back to `/planner`; Validator's skill does not decide the next task or hard-code the recipient.
- **Org:** The Software Development Department mounts shared Engineering and Product Teams without copying their members or adding an Org coordinator. Its `org-config.json` owns cross-Team routes; each Team keeps its coordinator and internal routes. An Org with local Agents/Teams instead places those definitions under its own root and uses resolvable org-local references.

The same task may need several kinds: creating a Team can include new Agents and their bundled skills. Report the requested top-level kind as `team` and validate the nested definitions; create a separate standalone Skill only when the user needs an independently owned skill package.

## 9. Update and restructure safely

Before creating, inspect the repository's instructions, analogous packages, and the runtime's built-in definitions, so a new identity extends, replaces, or deliberately differs from what exists. Before changing, build the full picture and write the analysis, as the [skill](../SKILL.md#inputs-and-operation) describes.

When optimizing, compare the observed package with intended and preserved behavior. Diagnose structure and ownership, flow, grounding, then wording; repeated text may signal a wrong owner or broken flow. Choose whether to add, move, merge, remove, or update a rule before trimming sentences.

**Restructure as you go, as code is refactored.** A package's folders, file names and file boundaries are never fixed. A package drifts as many small changes land, each right on its own, and structure left for later is rarely fixed. So every update judges the structure again, at three levels:

1. **Inside a file:** order, repeats, wording.
2. **A file:** whether its name still describes most of what it holds, and whether it sits where its readers look. Split a file whose parts serve different readers or different moments in the work; merge files that do one job.
3. **The file set:** what each file is for, who reads it and when, and how the files connect. Ask whether you would draw these boundaries if you started fresh.

The full read before an update shows the signals: a name that no longer fits the content; a file that keeps gaining sections for other readers; one task that sends the reader through many files, or one rule that needs many cross-links; fixes that each add a file or section instead of extending an owner; one concept under several names. Record them as findings, and put the structure changes they call for into the analysis's planned changes: the folders, files, names and boundaries the package should have now. Apply them in the same update, before the content change, so the content lands on a structure that fits it: make the change easy, then make the easy change. Keep the restructure its own commit, so a reader can see that it moves text and changes no rule. Do not defer it: a structure left for later becomes a folder nobody can find their way in, and its content logic suffers with it. Only a package outside the target gets its own Task.

Start a restructure from the readers and what each needs when, map every old file, section, and name to its new home, keep every requirement as strong as it was, update every link, and check in a live run that the agents still behave as before.

Apply the change at its owner and reconcile configured names, member references, routes, links, and human docs. Remove obsolete paths when an approved replacement makes them stale; keep a compatibility path only when its consumer and lifecycle are justified.

Before declaring completion, validate as [step 4](../SKILL.md#4-validate-and-recover) describes and capture observed results and limitations in the durable result. If intent, approval, or package identity is material and ambiguous, return a precise gap rather than inventing a role, tool, recipient, capability, or permission.
