# Skill Authoring Principles

- **The frontmatter `description`** says the task and its boundary, so the skill is picked for the right requests. No personality, no list of tools.
- **The body follows the work:** trigger → inputs → steps and decisions → outputs → checks and recovery → handoff or stop. It says what a finished output contains. An approval or safety gate stands next to the action it controls.
- **An update keeps** the trigger, outputs, approvals, recovery and stopping point, unless the user approves a change or evidence shows a contradiction.

## Write for a capable model

Ask of each instruction whether a very capable person would do it anyway from the purpose and context. Write only what the model cannot know or would not do by itself: project facts and team conventions, permissions and boundaries, actions that cannot be undone, lessons from real incidents.

Leave the way open where several ways work. Give exact steps or a script where the work is fragile or always the same.

## Ground each instruction

- State a fact about a file, tool, default or runtime effect only when you saw it: in the request, the repository, the tool's own description, a run. Call an assumption one.
- Keep a prohibition only when you can name the mistake it prevents, and say what to do instead.

## Supporting files

- `references/`, `templates/`: a standard or output shape only some steps need.
- `scripts/`: an operation that is repeated and always the same.
- `assets/`: files copied into outputs, never hidden instructions.

A small skill needs only `SKILL.md`. A skill does not promise an Agent or tools it does not have. Before handing off, look for unfinished placeholders.
