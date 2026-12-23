# Package Anti-Patterns

Real mistakes. A new entry has one cause and its incident in one or two sentences; a mistake with a cause already here extends that entry. Numbers stay as they are, because other files cite them.

## Package design

### 1. Forbidding user-directed collaboration

- **Incident:** The Solution Designer refused "send to @Product Team" because no rule matched and its text banned `delegate_task` (2026-10-07).
- **Instead:** Say what a tool rule protects ("do not go around a configured route"). When the user names a collaborator, the role sends it the context ([§6](package-design-principles.md#6-design-team-coordination-and-routing)).
- **Check:** Search for `delegate_task`, "only" and "never contact" near routing text. Does each "no rule matches" path also handle someone the user named?

### 2. An outcome only a parent can route

- **Incident:** The Solution Designer's `Product Design Requested` had a route only in the Orgs; the Team on its own had nowhere to send it.
- **Instead:** Give each outcome a destination in the package that contains the role, or say which parent provides it and what the role does without one ([§2](package-design-principles.md#2-design-responsibilities-before-files)).
- **Check:** For every outcome a role hands off, find its route in the Team config.

### 3. A member describing another team's internals

- **Incident:** The Solution Designer's skill described the Product UI/UX Designer's modes, repository and setup steps.
- **Instead:** Describe the role's own outcome and what it hands over ([§3](package-design-principles.md#3-give-each-rule-one-authoritative-file)).
- **Check:** Search a member's skill for other teams' member names and terms.

### 4. One rule, fact or kind of record in several places

- **Incidents:** The `delegate_task` ban sat in five files, so fixing one left the others refusing (2026-10-14). The API/E2E report wrote each result in up to seven places, and follow-ups lived in five documents with two senders (2026-10-18, 2026-10-20).
- **Instead:** State it once at its owner and point to it elsewhere. For documents: keep those the agents need, write each fact in one, and let several roles add records of one kind to one file. Compare old and new so no check is lost: that comparison once restored three ([§2](package-design-principles.md#2-design-responsibilities-before-files), [§3](package-design-principles.md#3-give-each-rule-one-authoritative-file)).
- **Check:** Search the repository for a distinctive phrase of the rule. Count the places a template writes each fact (a result, a commit, a path). For each check a role runs, see whether an earlier role already recorded it. Count the documents that hold each kind of record: more than one, with a reader who needs them all, fails.

### 5. Colliding with an existing identity

- **Incident:** A new "Project Task Manager" had the name of an agent built into the server, and the user saw the wrong one.
- **Instead:** Extend, replace or rename on purpose ([§8](package-design-principles.md#8-update-and-restructure-safely)).
- **Check:** Search for the display name, ID and purpose in every repository the app loads and in its built-ins.

### 12. Hard-coding recipients in a skill

- **Incident:** Five STORM Team skills named their next member and the agents had no `get_handoff_rules`, so the Team's ways back and any renamed member depended on skill text (2026-10-07). Two Article Writing Team agents lacked the tool too, so their configured routes were out of reach (2026-10-14).
- **Instead:** The skill finishes, names the outcome and says "hand off"; the recipients come from `get_handoff_rules` ([§3](package-design-principles.md#3-give-each-rule-one-authoritative-file)).
- **Check:** Search each skill for its Team's `memberName` values and addresses. Every agent in a Team with `handoffs` has the tool, and the transition in its `agent.md`.

### 18. Handoffs that forward everything

- **Incident:** Skills said to send "the complete cumulative package", so each role forwarded every file it had received; one message attached 1,618 files (2026-10-15).
- **Instead:** The sender sends its result and the files the receiver opens for its next step; older material is reachable through links ([§2](package-design-principles.md#2-design-responsibilities-before-files)).
- **Check:** Search handoff text for "complete", "cumulative", "all relevant", "preserve". Does a list of files grow with every handoff?

### 25. A link that exists only for another file's links

- **Incident:** A shared file linked two design files, so they were linked into delivery and API/E2E, which never use them; every change to them sent those agents a notice (2026-10-20).
- **Instead:** A role links only files its skill names. A shared file links only files every reader of it has, and names the others in plain text.
- **Check:** `check-links.py` of `agent-package-creation` reports links no file of the skill names.

### 30. More Agents than the work needs

- **Incidents:** A teacher's planner and designer worked better as one Agent; a researcher's brief to a separate writer carried less than the research (2026-10-25); a reviewer of the reviewer only added a run and a wait (2026-11-02).
- **Instead:** Apply the question in [§1](package-design-principles.md#1-choose-the-package-boundary-from-the-work). Before adding a checker of a checker, give the first one the questions it misses.
- **Check:** For each handoff, what does the receiver not know that the sender knew? Would one Agent do it without that loss? Two Agents writing one record is the clearest sign.

### 33. Making a role find earlier work by guessing words

- **Incident:** A content creator searched 186 posts with guessed words, skipped the look-up for 4 of 8 new pieces and missed answers worded differently; the user asked for "a book's table of contents" (2026-11-03).
- **Instead:** Give the role a record arranged by what it looks for: topics that point to the items, with what each says, updated where items are made and corrected when a look-up misses.
- **Check:** For each step that says to look at earlier work, name the record and how it is arranged.

### 35. A link that leaves the skill folder

- **Incident:** Skills linked `../../../../shared/writing-principles.md`. The link worked in the repository, but the app installs each skill on its own, and both agents worked without the standard (2026-11-05).
- **Instead:** Put a symbolic link to the shared file into each skill's `references/`, and link to that, with the hint of [20](#20-symlinked-references-the-reader-cannot-see-in-a-listing).
- **Check:** Resolve every link in a skill folder; none points outside it.

### 36. Leaving behind what a role created in the user's shared space

- **Incidents:** The Computer Use Operator left tabs open in the user's browser in 32 of 97 tasks (2026-11-08). A Product designer ran `tailscale serve` without reading the configuration and replaced the entry the user's phone used (2026-11-16).
- **Instead:** A role that works in a space others use (a browser, a desktop, processes, a shared folder) reads the state before it changes it, adds only where nothing exists, knows its own items (such as the tab IDs its calls returned), removes them when the task ends in any way, leaves others' alone, and reports what it left and why.
- **Check:** For each tool that creates shared state (`open_tab`, `start_background_process`, desktop input, `run_bash` that changes machine settings), find the step that reads first and the step that cleans up.

### 37. An agent's own reusable knowledge kept in a Project's folder

- **Incident:** The Computer Use Operator kept what it knew of each website in each Project, so Projects learned the same sites again and three sites had drifting copies (2026-11-09).
- **Instead:** Keep it in semantic memory ([§2](package-design-principles.md#2-design-responsibilities-before-files)).
- **Check:** For each file a skill keeps for later tasks: is it the Project's, or would another Project use it too?

## Skill content

### 9. Procedures that assume an external system's behavior

- **Incidents:** A procedure used Luma's keyword search, which its public pages don't have. A line about `list_running_agents` promised what the tool's own description excludes (2026-11-19).
- **Instead:** Look at the site, API or tool before writing steps for it.
- **Check:** List each outside system the skill needs, and where each assumed ability was seen.

### 13. Treating a proxy signal as decisive evidence

- **Incidents:** A file's size was taken as proof of copied real data (2026-10-07); an invented limit of six returns stopped a study that still had useful work (2026-10-28); counting tests displaced the decision about the goal (2026-11-01).
- **Instead:** Size, age, method, names and counts are reasons to look closer. Only a confirmed failure or an explicit request blocks work or starts new work, and progress is measured by the user's goal.
- **Check:** For every rule that blocks work or forces an action, name the evidence it needs. For every limit on retries or rounds: is it the user's or a real resource limit, or invented?

### 15. One full procedure for every request

- **Incidents:** The Project Task Manager investigated, planned and asked for approval when the user had said "delegate this Task to the software team" (2026-10-08). The Creator ran its whole process for a two-line tool grant; the user: "very much heavy process just to add new line" (2026-11-19).
- **Instead:** Give the small, common request its own short path. An explicit instruction from the user is the approval.
- **Check:** Walk the smallest realistic request through the skill and mark each step that adds nothing for it.

### 16. Re-reading state instead of keeping it

- **Incident:** The Project Task Manager listed every Project, agent and Task for each request, and kept no record between conversations (2026-10-08).
- **Instead:** Read only what the next decision needs, with the tools' filters. Keep lasting knowledge in a record the role reads first and updates.
- **Check:** For each listing a skill asks for, what does the role do differently with the answer?

### 19. A trigger the agent cannot observe

- **Incident:** Text told agents to act "after compression" or "when work spans many sessions" (2026-10-13); an agent cannot tell that its context was compacted.
- **Instead:** Use what it can see: it picks work back up, it is unsure what ran, a file's content.
- **Check:** Search for "compaction", "compression", "session", "context window", "forget".

### 20. Symlinked references the reader cannot see in a listing

- **Incident:** The Solution Designer listed its folder with `find -type f`, which skips symbolic links, and told the user twice that `design-principles.md` did not exist (2026-10-16).
- **Instead:** Where a skill names such a file, add: some files are symbolic links; open them by path.
- **Check:** `find <package> -type l` lists the links; `find -L <package> -type l` lists broken ones.

### 21. A tool list that does not match the work

- **Incident:** The Article Writer had `generate_speech` without a step that makes speech, and a step that edits images without `edit_image` (2026-10-14).
- **Instead:** Make the list from the skill's actions ([§5](package-design-principles.md#5-attach-skills-deliberately)).
- **Check:** Each tool has a step, and each step that edits an image, hands off or runs a process has its tool.

### 22. A review standard the reviewer cannot read

- **Incident:** The Article Reviewer judged platform fit and mobile legibility by rules that sat only in the writer's skill (2026-10-14).
- **Instead:** Put a standard both apply into a file shared by the Team, linked from both skills.
- **Check:** For each thing a reviewer judges, find the file that sets the bar, and that the reviewer can open it.

### 29. A role that asks what the evidence already answers

- **Incident:** A teacher got six questions that her own modules and a normal school day answered: "think about the reality … instead of asking me those questions" (2026-10-24).
- **Instead:** The role decides from the user's material and normal use, delivers, and lets the user correct. It asks only where a wrong guess would make the result unusable, in one short line.
- **Check:** Search for "ask", "confirm" and "approval": does each say why the role cannot know?

### 43. A step that guards every change stands only at the start

- **Incident:** This Creator's analysis was the first step of one long skill. When a run failed or an idea came later, the text of that moment said "correct and rerun", so it edited a rule four times without the analysis; the user had to ask twice, after four earlier updates that only added words to the first step (2026-12-22).
- **Instead:** A step that must come before every action of a kind gets its own skill or section, named in `agent.md`. Each place that can lead to the action (a failed check, a new request, a correction) points back to it, and a record or check shows when it was skipped.
- **Check:** For each "before you …" rule, list every place in the package that leads to that action. Does each lead through the step? What would show that it was skipped?
