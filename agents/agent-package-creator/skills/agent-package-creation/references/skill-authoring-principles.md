# Skill Authoring Principles

## Write the operating contract

- **New skill:** take its trigger, users, outputs, constraints and stopping point from the request and the repository's conventions.
- **Update:** read the skill and its linked files first. Keep its accepted trigger, outputs, approvals, recovery and stopping point unless the user approves a change or evidence shows a contradiction.
- **The frontmatter `description`:** the task and its boundary, so the skill is selected for the right requests. Not a personality, not a list of tools.
- **The body,** in the order of the work: trigger and purpose → inputs → decisions and work → outputs → checks and recovery → handoff or stop.
  - Say what a finished output contains and what shows it is ready.
  - Put an approval or safety gate next to the action it controls.
  - Leave room for judgement where several approaches work; give exact steps or a script where the operation is fragile or deterministic.

**Write for a capable model.** Before adding an instruction, ask whether such a model would already do it from the purpose and context, as a very capable person would ([text-quality criterion 1](text-quality-criteria.md#1-narrated-default-behaviour)). Add what it cannot know or would not do by default:
- project facts and team conventions;
- permissions and boundaries;
- irreversible actions;
- lessons from real incidents.

Models keep improving, and an instruction they do not need only makes the skill longer.

A Team member's skill classifies the result its handoff rules need; the Team or Org config owns the recipients. An `agent.md` may remind the role to use its skill, but does not repeat it. A standalone skill does not imply an Agent or tools it does not have.

## Ground each instruction

- State facts about files, tools, defaults and runtime effects only from what you observed: the request, the repository, the tool's own description, a run. Mark an assumption as one.
- Keep a prohibition only when you can name the plausible mistake it prevents and what the agent does instead.

## Supporting files

- `SKILL.md` holds the main path.
- `references/` or `templates/` hold a standard or an output shape that only some steps need, each rule in one file.
- `scripts/` hold a repeated deterministic operation; check a changed script by running it.
- `assets/` hold files copied into outputs, never hidden instructions.

A small skill needs only `SKILL.md`. Before handing off, check for unfinished placeholders.
