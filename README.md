# AutoByteus Agents

This repository contains reusable AutoByteus agent, agent-team, and agent-org definitions. This README is an index of what lives here; each definition owns its details in its own `agent.md`, `team.md`, or `org.md`.

## Repository Layout

| Path | Contents |
| --- | --- |
| [`agents/`](agents) | Standalone Agents, each with `agent.md`, `agent-config.json`, and bundled `skills/`. |
| [`agent-teams/`](agent-teams) | Shared Agent Teams (`team.md`, `team-config.json`, member `agents/`). |
| [`agent-orgs/`](agent-orgs) | Agent Orgs (`org.md`, `org-config.json`) that mount Teams and Agents and own cross-team routing. |
| [`docs/`](docs) | Authoring documentation. |

Some agents also attach shared skills by name from [autobyteus-skills](https://github.com/AutoByteus/autobyteus-skills), such as `deep-research` and `reflection`; add that repository as a skill source when you install these packages.

Only packages and repository files are committed here. Work records (`tickets/`, `task-plans/`, `.codex/`) stay local: `.gitignore` excludes them.

## Designing And Updating Agent Packages

A Skill owns reusable task procedure; an Agent owns a role and its attachments;
Team and Org configuration own their respective routing boundaries. Start with:

- [Agent Package Design Principles](agent-teams/agent-package-creator-team/shared/package-design-principles.md): Skill, Agent, Team, and Org boundaries, role ownership, and handoff examples.
- [Skill Authoring Principles](agent-teams/agent-package-creator-team/shared/skill-authoring-principles.md): writing a skill's text: its operating contract, grounding, and resources.
- [Agent Package Authoring](docs/agent-package-authoring.md): how a package looks as files: `agent.md`, skill folders, shared files, links.
- [Agent Package Quality Check skill](agents/agent-package-creator/skills/agent-package-quality-check/SKILL.md): how Agent Package Creator analyzes a package before every edit: its logic, its text, the cause and the plan.
- [Agent Package Creation skill](agents/agent-package-creator/skills/agent-package-creation/SKILL.md): how it makes the planned change, checks it and publishes it.
- [Agent Package Evaluation skill](agents/agent-package-creator/skills/agent-package-evaluation/SKILL.md): how Agent Package Creator evaluates a package in real runs, old text against new.

## Checks Before Commits

This repository is public, so nothing private about its maintainers may be committed. Enable the pre-commit checks once per clone:

```sh
git config core.hooksPath .githooks
```

It runs [`check-private-info.py`](agents/agent-package-creator/skills/agent-package-creation/scripts/check-private-info.py) on the staged changes and the commit message, and stops a commit that adds an email address, phone number, home-folder path, secret, agent server-data or journal path, or a term from your private terms list: names, accounts, private repositories, and personal topics such as career plans (kept outside this repository; see the script's `--help`).

In an agent's session it also runs [`check-analysis.py`](agents/agent-package-creator/skills/agent-package-creation/scripts/check-analysis.py), which stops a commit of package files that the change's analysis does not cover. Commits made by hand are not checked.

## Standalone Agents

| Agent | Purpose |
| --- | --- |
| [App Builder](agents/app-builder/agent.md) | Gets an app made for a person who doesn't program: a working starter app at once, a feature list with one yes, every feature built by the Software Engineering Team and put into the same app. |
| [Agent Package Creator](agents/agent-package-creator/agent.md) | Creates, analyzes, updates, and evaluates skills, Agents, Agent Teams, and Agent Orgs via its bundled `agent-package-quality-check`, `agent-package-creation` and `agent-package-evaluation` skills. |
| [Chemistry Teaching Assistant](agents/chemistry-teaching-assistant/agent.md) | Prepares chemistry teaching (Gymnasium 7–12) from the curriculum: knowledge points with everything the teacher needs, low-text interactive slides, and an offline library app with lessons, presenter mode, downloads and a click-every-control check. |
| [Computer Use Operator](agents/computer-use-operator/agent.md) | Completes tasks on the computer: operates websites through the visible browser UI and uses command-line tools, software, and media files. Keeps its per-site and per-tool knowledge in its semantic memory, shared across Projects. Shared by the Marketing and Event Networking teams. |
| [Data Engineer](agents/data-engineer/agent.md) | Ingests, cleans, normalizes, validates, and prepares datasets and JSON content collections. |
| [Content Reviewer](agents/content-reviewer/agent.md) | Reviews a draft before its author shows it to the user, against the user's own style rules, past corrections and sources, and passes it or sends it back with findings per sentence and a fix for each. Never writes or publishes. Used by the Marketing Team. |
| [Deep Researcher](agents/deep-researcher/agent.md) | In-depth, primary-source research delivering a sourced brief and a claims check, for the user or another agent that hands a study off. Roles whose own work builds on research run the same shared `deep-research` skill themselves. |
| [Opportunity Scout](agents/opportunity-scout/agent.md) | Turns the user's everyday frustrations into researched product opportunities: existing solutions, honest demand evidence, build / buy / ignore, a ranked backlog, and approved ones handed to engineering as Project Tasks. |
| [Product Video Producer](agents/product-video-producer/agent.md) | Makes product and feature videos of any kind (promo, launch, demo, tutorial) from whatever is at hand: screenshots, a recording, a reference video, documents, the source code, or the product itself. Attaches the shared `browser-automation` skill. |
| [Project Task Manager](agents/project-task-manager/agent.md) | Breaks a Project request into dependency-ordered Project Tasks, dispatches them with user approval, tracks them, and shows or changes the runtime and model its agents run on. |
| [Research Engineer](agents/research-engineer/agent.md) | Adaptive research work: source discovery, notes, implementation, validation, benchmarking, and analysis. |
| [Resume Designer](agents/resume-designer/agent.md) | Builds frontend-rendered resume packages and exports print-ready PDFs. |
| [Software Tutorial Video Maker](agents/software-tutorial-video-maker/agent.md) | Turns software screenshots and teaching notes into a narrated tutorial video using TTS and `ffmpeg`. |

## Agent Teams

Coordinator is the entry member; routing lives in each team's `team-config.json`.

| Team | Coordinator | Members | Purpose |
| --- | --- | --- | --- |
| [Software Engineering Team](agent-teams/software-engineering-team/team.md) | `solution_designer` | Architecture Reviewer, Implementation Engineer, Code Reviewer, API/E2E Engineer, Delivery Engineer | Requirements, design, implementation, validation, review, and delivery. Large or High-risk work gets independent architecture and code reviews. |
| [Product Team](agent-teams/product-team/team.md) | `product_ui_ux_designer` | UI Baseline Bootstrapper | Code-first Product UI/UX design in runnable references, producing approved `ui-ux-spec.md`. |
| [Marketing Team](agent-teams/marketing-team/team.md) | `marketing_content_creator` | Marketing Reply Scout, Marketing Performance Analyst (+ shared Content Reviewer and Computer Use Operator) | Draft–review–approve–publish content loop and build-measure-learn performance strategy. |
| [Event Networking Team](agent-teams/event-networking-team/team.md) | `event_networker` | (+ shared Computer Use Operator) | Works from the user's purpose for going to events: finds and scores the most relevant events (e.g. on Luma), registers after approval, scores the guests against the purpose, and arranges conversations before the event (approved invitations, replies, day-of list). |
| [Evidence-Driven Delivery Team](agent-teams/evidence-driven-delivery-team/team.md) | `planner` | Investigator, Implementer, Validator | Canonical example of incremental investigation, planning, micro-task execution, and validation. |
| [Article Writing Team](agent-teams/article-writing-team/team.md) | `article_writer` | Article Reviewer | Research-to-article and style-aware writing with a publication-readiness gate. |
| [Agent Package Creator Team](agent-teams/agent-package-creator-team/team.md) | `agent_package_creator` (shared) | Agent Package Reviewer | Agent package work with a review of the analysis before anything is edited and of every changed sentence afterwards. |
| [STORM Team](agent-teams/storm-team/team.md) | `topic_research_coordinator` | Perspective Miner, Expert Interviewer, Outline Architect, Cited Article Writer, Article Polisher Verifier | Stanford STORM-inspired knowledge curation and cited article writing. |
| [Supervised Research Team](agent-teams/supervised-research-team/team.md) | `research_supervisor` | Researcher | Goal-preserving independent evidence review, goal-directed research continuation and honest completion/manuscript-readiness assessment. |
| [Research To Deck Team](agent-teams/research-to-deck-team/team.md) | `deck_designer` | Deck Reviewer | Research, a user-approved slide plan, a deck built as a web project (HTML/CSS slides with real text) with a live review in a browser tab, an independent review, and PDF and PNG export. |
| [Narrated Presentation Video Team](agent-teams/narrated-presentation-video-team/team.md) | `presentation_director` | Narration Script Reviewer, Slide Video Producer | Slide-based explainer videos with reviewed narration and voiceover. |
| [Software Product Promo Video Team](agent-teams/software-product-promo-video-team/team.md) | `promo_director` | Visual Director, Visual Reviewer, Promo Video Producer | Promo videos for software products, apps, and SaaS tools. |
| [Manga Video Studio Team](agent-teams/manga-video-studio-team/team.md) | `manga_showrunner` | Storyboard Director, Manga Illustrator, Voice Video Producer | Story-first manga ideas to narrated motion-comic videos. |
| [Kids Coloring Story Team](agent-teams/kids-coloring-story-team/team.md) | `story_activity_designer` | Coloring Page Illustrator, Child Experience Reviewer, Printable Pack Producer | Printable coloring stories, sheets, and activity pages. |
| [Kids Picture Story Team](agent-teams/kids-picture-story-team/team.md) | `story_picture_book_author` | Book Production Editor, Picture Book Illustrator, Picture Book Reviewer | Reading-first illustrated picture books with digital and print exports. |
| English Bridge Team (`agent-teams/english-bridge-team`) | `english_translator` | Worker | Translates user requests into English and sends them unchanged to a worker. |
| [Middle School Mathematics Team](agent-teams/middle-school-mathematics-team/team.md) | `learning_guide` | Experience Builder, Mathematical Reviewer | Creates local animated mathematics frontends with learner choices, meaningful visual transformations and independently checked reasoning/behavior. |
| [Classroom Simulation Team](agent-teams/classroom-simulation-team/team.md) | `professor` | Student | Two-role teacher–student demo of agent-to-agent file-based communication. |

## Agent Orgs

| Org | Contents |
| --- | --- |
| [AutoByteus Org](agent-orgs/autobyteus-org/org.md) | Mounts the shared Product, Software Engineering, and Marketing Teams; owns cross-team routes in its [org-config.json](agent-orgs/autobyteus-org/org-config.json). |
| [Northstar Operating Company](agent-orgs/northstar-operating-company/org.md) | Fictional B2B SaaS simulation: executive team (CEO, Chief of Staff, CTO, CPO, CMO, CRO, COO, CFO, Chief People Officer) plus Org-mounted Engineering, Product, Marketing, Revenue, Operations, and Finance & People teams. |

## License

These agent packages are available under the [GNU Affero General Public License v3.0 only](LICENSE) (AGPL-3.0-only), or under a commercial license for closed-source products. [LICENSING.md](LICENSING.md) explains what that means for agent packages, lists the third-party material that keeps its own license, and names the contact for a commercial license.
