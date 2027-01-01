# Agent Package Authoring

How a package looks as files in this repository. Which Agents, skills and files it needs, and which file owns what, stands in the
[Agent Package Design Principles](../agent-teams/agent-package-creator-team/shared/package-design-principles.md); how to write the text, in the
[Skill Authoring Principles](../agent-teams/agent-package-creator-team/shared/skill-authoring-principles.md) and the
[Writing Anti-Patterns](../agent-teams/agent-package-creator-team/shared/writing-anti-patterns.md).

## `agent.md`

Frontmatter: `name`, `description`, `category`, `role`. For an agent with one skill, the body is:

```text
You are the <role>.

Follow `<skill-name>`.

After writing the result, call `get_handoff_rules`, send it to each exact
`recipient_address` a matching rule returns with `send_message_to`, and stop.
If no rule matches, return it to the user or caller.
```

The last paragraph is for members of a Team or Org. The app gives them both tools.

## Skill folders

A skill of one agent lies in that agent's folder:

```text
agents/<agent-id>/                  (or agent-teams/<team-id>/agents/<agent-id>/)
  agent.md
  agent-config.json                 "skillNames": ["<skill-name>"]
  skills/<skill-name>/
    SKILL.md
    templates/  references/  scripts/
```

The app attaches a skill only when `skillNames` lists it. A skill several agents share lies in a skill source folder, as `<source>/skills/<skill-name>/SKILL.md` or `<source>/<skill-name>/SKILL.md`, or stays with the agent it belongs to, when both are in this repository. The others name it in `skillNames`; a second copy of a name is refused, and a symbolic link to the skill folder is ignored.

## Files a Team shares

One file in the Team's `shared/`, and a symbolic link to it in each skill that uses it:

```text
agent-teams/<team-id>/
  shared/design-principles.md
  agents/<agent-id>/skills/<skill-name>/references/design-principles.md -> ../../../../../shared/design-principles.md
```

The skill links to its own `references/design-principles.md`.

## Links

Link a file of this repository in Markdown, as this page does. Use backticks for files made at run time, commands, keys and placeholder paths.

## Examples

- A Team with ways forward and back between its roles: [Agent Package Creator Team](../agent-teams/agent-package-creator-team/).
- An Org of shared Teams: [AutoByteus Org](../agent-orgs/autobyteus-org/). With its own Agents and Teams: [Northstar Operating Company](../agent-orgs/northstar-operating-company/).
