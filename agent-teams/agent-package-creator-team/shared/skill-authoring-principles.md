# Skill Authoring Principles

- **The frontmatter `description`** says the task and its boundary, so the skill is picked for the right requests. No personality, no list of tools.
- **The body follows the work:** trigger → inputs → steps and decisions → outputs → checks and recovery → handoff or stop. It says what a finished output contains; for an image, a document or a video it also shows one right prompt or output. An approval or safety gate stands next to the action it controls.
- **An update keeps** the trigger, outputs, approvals, recovery and stopping point, unless the user approves a change or evidence shows a contradiction.
- **How much to prescribe:** leave the way open where several ways work. Give exact steps or a script where the work is fragile or always the same.

## Supporting files

- `references/`, `templates/`: a standard or output shape only some steps need.
- `scripts/`: an operation that is repeated and always the same.
- `assets/`: files copied into outputs.

A small skill needs only `SKILL.md`. A skill does not promise an Agent or tools it does not have. Before handing off, look for unfinished placeholders.
