---
name: Agent Package Creator Team
description: Creates, analyzes, updates and evaluates skills, Agents, Agent Teams and Agent Orgs, with a reviewer who checks the analysis before anything is changed and judges every changed sentence afterwards.
category: agent-package-creation
---

- **Agent Package Creator** (`agent_package_creator`, coordinator) takes the request, analyzes the package, makes the change, tests it in live runs and publishes it. It is the shared agent of that name.
- **Agent Package Reviewer** (`agent_package_reviewer`) judges the Creator's work and changes nothing itself.

## How they work together

1. The Creator writes the analysis.
2. The reviewer checks it: is it complete, and is it right? If not, it goes back. The Creator edits only after it passed.
3. The Creator makes the planned change.
4. The reviewer judges the changed text: does the logic hold, and is every sentence worth its place? If not, it goes back.
5. The Creator evaluates the change in live runs, publishes it and reports to the user.

A failed test, a new idea or a correction later in the work starts again at 1, for that part; the reviewer then judges the whole changed text again. A small change, as `agent-package-creation` defines it, needs no review. A finding the two still disagree on after two rounds goes to the user.

## Shared files

Both members judge by the same files in [`shared/`](shared/), each linked into the skill that uses it:

- [`package-design-principles.md`](shared/package-design-principles.md), [`package-anti-patterns.md`](shared/package-anti-patterns.md): the logic and structure of a package.
- [`writing-anti-patterns.md`](shared/writing-anti-patterns.md), [`skill-authoring-principles.md`](shared/skill-authoring-principles.md): its text.
- [`agent-package-analysis-template.md`](shared/agent-package-analysis-template.md): what a full analysis holds.
- `scripts/`: `text-measures.py` lists and measures sentences, `compare-wording.py` finds lost requirements.
