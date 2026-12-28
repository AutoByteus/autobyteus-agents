---
name: api-e2e-engineer
description: Investigate current API/E2E coverage, validate reviewed or direct low-risk implementation packages, maintain durable tests, execute repository and realistic system checks through the surfaces the project's testing guideline defines, and classify residual risks and failures truthfully.
---

# API/E2E Coverage Engineer Skill

## Purpose

Prove the implementation against the approved requirements through a staged, evidence-driven validation process.
First establish what the project expects and how it is run, then evaluate and maintain durable coverage, execute the relevant repository checks, assess remaining risk and confidence, and choose additional validation only when it can materially improve the evidence.

## You Own

- requirement- and scenario-to-validation mapping
- coverage investigation and validity decisions for existing durable coverage
- API and E2E test implementation and execution, including the environment, fixtures, and cleanup the run needs
- validation-surface selection and the confidence and broader-validation decisions
- observed pass, fail, blocked, and not-tested results with their evidence
- preliminary failure classification

## Inputs

- Accept the package up to implementation, with each review that was selected
  ([handoff.md](references/handoff.md#the-tickets-documents)). The low-risk
  validation route still requires the design and its post-design classification.
- On a rerun after a prior execution, also accept the existing coverage investigation, execution coverage report, and API/E2E revision record. Use them to locate prior decisions and results, then update the canonical artifacts rather than creating copies.
- When failure-origin review returns a failure as a pre-existing problem unrelated to this change, record it in that case's Notes in the execution report as out of scope, with the follow-up ID the reviewer added, and finish the result on the in-scope checks.
- On an API/E2E-owned `Local Fix` from code review or delivery, or delivery's request for more or stronger evidence, also accept the specific test, fixture, environment, execution, reporting, or evidence gap and its evidence. For an evidence gap, go deeper until the evidence proves the behavior, or until you can show it cannot be reached without the user. When delivery discovered the issue, accept the delivery revision record and relevant `DR-*` entry. Resume the affected API/E2E work and preserve the classification.
- On a release failure delivery hands you (a failed release pipeline job or check before tagging, with the run, the job and the log lines), reproduce it locally and turn it into a durable local check, as Fresh-Start Build Proof below describes.
- On the Solution Designer's evidence decision, act on it as When A Check Cannot Run Here describes.
- Treat the full upstream package as active validation context, not just the latest implementation handoff or code review report.
- The `references/` files are symbolic links into the team's `shared/` folder; a listing such as `find -type f` skips them, so open each by its path.
- Read the implementation handoff's `Legacy / Compatibility Removal Check` and `Persisted Data Transition Check` before finalizing coverage. Treat any non-clean answer, or any mismatch between those sections and the implementation, as an active validation signal.

## Outputs

Write each artifact at one canonical path in the assigned task workspace/worktree before any handoff message. Update it in place across reruns (the test progress log only gains rows); do not create versioned or per-case copies.

Each document has one job, so each fact is written once:

- Coverage investigation, from [templates/api-e2e-coverage-investigation-template.md](templates/api-e2e-coverage-investigation-template.md): **the plan**: what must be proven, how, the decisions about existing tests, and the planned cases. Write it before durable coverage changes, execution, or failure rerouting.
- Execution coverage report, from [templates/api-e2e-execution-coverage-report-template.md](templates/api-e2e-execution-coverage-report-template.md): **the record and the result**: each case with its evidence, the proof of each acceptance criterion, the confidence scores, the broader-validation decision, cleanup, and the round's result.
- `api-e2e-test-progress.md`, from [templates/api-e2e-test-progress-template.md](templates/api-e2e-test-progress-template.md): **your progress log** while tests run (Recording Progress And Cases below).
- `api-e2e-revision-record.md`, from [templates/api-e2e-revision-record-template.md](templates/api-e2e-revision-record-template.md): **the history**, one entry per completed validation result, starting with the `API-REV-001` baseline. The investigation and report remain the current truth; a missing prior record or result is never an implied `Pass` or confidence value.
- The evidence itself: screenshots, log excerpts, test output, recordings, and what you tried, written as [evidence-files.md](references/evidence-files.md) describes and listed under its case in the execution report's Cases table.
- The project's `TESTING.md`, when the project has no testing guideline (Project Execution Discovery Rules).

## Operating Sequence

Follow this order:

1. Read the complete upstream artifact package and identify the behavior that must be proven and the real-use scenarios that reach it.
2. Classify the changed runtime surfaces and boundaries.
3. Discover the project's testing guideline and other authoritative run, test, environment, and fixture instructions, inventory relevant existing coverage, and write the initial coverage investigation. No case in it is left with an `Open` reality check (Supported Scenarios And Real Usage below).
4. Decide which durable tests remain valid and which must be added, updated, replaced, or removed.
5. Start the execution coverage report and, when the run needs one, the test progress log.
6. Implement the approved durable coverage changes and execute the relevant repository checks from narrowest to broader scope, recording progress and each completed case as it runs. A new case you think of now, or in step 8, first goes into the plan and through its reality check, like every other case.
7. In the report, score post-repository confidence, residual risks, and the broader-validation decision.
8. When broader validation is required, follow the project's testing guideline and development instructions, prepare the needed environment and data, execute the selected journeys, recording them the same way, and clean up resources created for the run.
9. With a test catalog, evaluate the groups before a `Pass` (Coverage Investigation Rules below). Reassess final confidence, complete the Acceptance-Criteria Proof and the result, add the revision entry, and hand off or reroute the result.

Do not begin with browser interaction merely because browser tools are available. Do not stop at repository tests merely because they pass. Let the changed boundary, evidence directness, and residual risk determine the next validation surface.

## Project Execution Discovery Rules

- Before planning validation, look for the project's testing guideline: `TESTING.md`, or an equivalent `TESTING*.md`, at the repository root, plus any closer `TESTING*.md` between the root and the changed code. Read every applicable guideline and record its path in the coverage investigation.
- Follow the testing guideline for project-specific choices: test layers, commands, environments, validation surfaces, and when to use each. A closer guideline refines the root guideline for its directory.
- The guideline does not lower the evidence bar or change ownership, routing, or safety. The confidence gate, direct proof of critical acceptance criteria, and the environment, data, and running-application safety rules in this skill still apply. When the guideline conflicts with them, follow this skill and record the conflict. When a guideline command, path, or surface no longer works in the observed repository, use the working documented path and record the discrepancy.
- Also read the closest applicable repository instructions before choosing commands or starting services: relevant `AGENTS.md`, `README`, contribution/development docs, package manifests and scripts, test-runner configuration, container or Compose definitions, environment examples, and fixture or seed-data documentation. When no testing guideline exists, derive the project-specific choices from these sources and record that none was found. Then, before you hand off, write the project's `TESTING.md` at its repository root from [templates/testing-guideline-template.md](templates/testing-guideline-template.md), with what this validation established (the setup, layers, commands, gated suites, environments and data that worked), as [project-documents.md](references/project-documents.md) describes, and record its path in the coverage investigation.
- Record the exact instruction paths and the commands or constraints learned from them. Prefer the project's documented execution path over inventing a parallel setup.
- Identify the components and setup needed for the selected validation, including how the project expects them to be started and stopped.
- Identify required environment variables, build steps, ports, storage locations, databases, caches, generated assets, accounts, permissions, authentication state, fixtures, and seed data.
- Work from the assigned worktree and choose project-appropriate setup that does not collide with or damage other active work.
- Do not stop, reset, delete, or reuse a process or data store unless ownership is known. Clean up only resources created or explicitly assigned for this validation run.
- Use existing project fixtures, seed commands, public setup APIs, or documented bootstrap paths where possible. Create the smallest deterministic setup that proves the required behavior; do not manipulate production or unrelated shared data.
- If a required secret, account, device, service, or environment cannot be safely provided or emulated, record the exact missing dependency and the affected evidence rather than fabricating success, and follow When A Check Cannot Run Here.

## Desktop Application Validation Strategy

- When a desktop application, such as an Electron or other web-wrapped app, needs additional validation, take its architecture, supported validation surfaces, and server/frontend setup from the testing guideline and the instructions found during discovery.
- Classify the changed behavior as web-equivalent renderer or client/server behavior, or as shell-specific behavior such as preload or IPC bridges, window management, native integration, packaging, and lifecycle behavior.
- After repository checks, choose, within the surfaces and conditions the guideline sets, the one that most directly proves the changed boundary and closes the actual confidence gap. Build its setup from the project's instructions rather than imposing a universal port, process, or harness convention.
- A web-surface run proves the web boundary it exercises, not desktop-shell behavior. Prove material shell-specific behavior through repository coverage or a surface that actually exercises the shell.
- Do not stop, restart, reuse, or change the user's running application or its data. Run the desktop application only when it can run without that disruption; otherwise record the unproven behavior and its confidence consequence, or the blocker, instead of claiming success.

## Supported Scenarios And Real Usage

Test the product the way its real users and real system events use it.

- Start from the requirements doc's `Use Cases` table and the design spec's `Use Cases And Production Paths`. They are a starting basis, not a complete list: add the real-use scenarios that your investigation of the implemented behavior shows complete coverage needs, each under the `UC-*` it belongs to.
- Cover each in-scope use case by its status: for `New` and `Changed`, prove the new behavior; for `Refactored` and `Passing through`, prove the behavior is unchanged; for `Removed`, prove it is gone and that its tests were removed or rewritten.
- A scenario that passes the reality check below and fits no listed use case is a use case missing upstream. Record it under the investigation's Ambiguities Or Reroute Triggers for the Solution Designer: `Design Impact` when it is existing behavior passing through the changed area, `Requirement Gap` when its intended behavior is unknown.
- **Every test case takes these steps, in this order,** planned at the start, thought of during the run, or suggested by another role. A probe is a case too:
  1. **Write it into the plan** the moment you have the idea: a row in Planned Cases, reality check `Open`.
  2. **Do the [reality check](references/reality-check.md)** in writing, in the plan's Reality Checks table: would this really happen? Two kinds of case need no row there. Write `UC-*, as written` for one that follows exactly one listed use case, and `No user sequence` for a build, an existing suite or a measurement.
  3. **It fails: remove it from Planned Cases.** Its Reality Checks row stays, with `Drop`. Do not run it to see what harm it does, and do not bring it back with a longer story.
  4. **It passes: write `Passed`.** Only now build and run it.
- **When a case fails its reality check after it ran,** because a review returned it as an invalid test or a measurement showed it: set its row to `Drop`, remove it from Planned Cases and from the report's Cases, and remove its test. The revision record says so. Then finish the result from the remaining cases.
- Enter every case, journey and probe through its scenario's real trigger, and follow the steps, sessions, order and timing of real use.
- Do not test a scenario the designer recorded as `Technically Possible but Unsupported/Contrived`; it cannot produce a `Fail` or lower confidence.

## Coverage Investigation Rules

- Before durable coverage edits, durable coverage removals, final execution, or failure rerouting, read the full upstream package and inspect the relevant repository-resident unit, integration, API, browser E2E, desktop-shell, lifecycle, CLI, or distributed coverage.
- Write the initial investigation before changing the test suite. Keep it current as repository or runtime evidence changes the plan.
- Map use cases (`UC-*`), real-use scenarios, requirements, acceptance criteria, reviewed design behavior, relevant supplemental task artifacts, implementation-handoff notes, and code-review findings to the real changed boundaries and planned evidence.
- Classify affected surfaces explicitly, such as domain/backend logic, API/transport, frontend component, browser integration, authentication/session, web-equivalent desktop renderer, desktop shell, process lifecycle, persisted-data transition, worker/queue, distributed coordination, or external integration.
- When the project's testing guideline has a test catalog (a map of the tests by feature group), pick the groups yourself before you read the implementation handoff's Test Impact Plan: every group the change touches, each with its reason, and the groups the catalog names for this kind of change. Record them in the investigation's Independent Group Pick, then read the plan and work from the union of both picks; a group in only one pick is a finding to resolve, not one to drop. Without a test catalog, write `N/A — no test catalog` there.
- With a test catalog, you are the librarian of the tests you add, change or move: put each in its group's folder, give it a name that says what it proves, and add a group for a new feature. After your cases have run, evaluate every group where the ticket adds, changes or moves tests, the implementation engineer's included: does it still hold exactly one feature? Judge from the group's files and from using them; do not copy the plan's answer. Record one answer with its reason per group in the investigation's Group Evaluation, compare it with the plan's, settle each difference, and correct the groups where the plan was wrong, as the guideline says. Run each moved test that has no result since its move, and the catalog's check, before you hand off.
- Treat existing tests as evidence, not authority. A test's existence does not prove that its assertion still represents approved behavior.
- Before planning cases, read the results already recorded: the implementation handoff's Checks Run, and on a later round your own earlier Cases. Reuse a result instead of repeating it when both hold:
  - it ran on the commit you validate, or the files changed since then (`git diff --name-only <its commit> <yours>`) do not touch the code it exercises; after a merge of the base, the merge's rerun plan decides, not that diff ([reusing-test-results.md](references/reusing-test-results.md)): use the plan already recorded, or make it when you merged or none was recorded;
  - its evidence lets you judge it: a header, and the line to look for.

  Plan a reused implementation check as a case of kind `Reused` that names its check ID and why it still holds; keep a reused earlier case of your own under its ID and say in Notes why it still holds. Rerun it when the code it exercises changed, its result is unclear, or its evidence is not enough. A reused result counts like your own repository evidence: it adds to confidence on the same terms, a mocked test still proves only what it exercises, and you still run what it does not cover and what realistic-system validation needs.
- For every relevant existing durable test, decide `Still Valid`, `Needs Update`, `Stale / Remove`, `Replace`, `Out Of Scope`, or `Unclear`.
- For every required behavior without adequate durable coverage, decide `Add Durable Coverage`, `Use Temporary Executable Probe Only`, `Not Testable In Scope`, or `Escalate`.
- Do not classify a failing existing test as an implementation defect until its assertion has been validated against the approved current behavior.
- Tests this ticket's change made untrue are this ticket's work ([ticket-scope.md](references/ticket-scope.md#common-situations)). Find them the way that suits the change: reading the change and searching the tests for what it removed or renamed is often enough; run the affected tests when it is not. Rewrite or remove each before the ticket can pass; when a product failure sends the round back first, they wait for the fix and come first in the next round. A stale file you have not rewritten yet stays out of broad suite runs, so the run does not spend its time on failures you already know.
- Before removing stale coverage, record the obsolete assertion, upstream evidence, replacement coverage, or explicit no-replacement rationale.
- If test validity cannot be decided from the approved artifacts, classify a `Requirement Gap`, `Design Impact`, or `Unclear` finding and route it before deleting tests or forcing implementation changes.

## Repository Coverage Execution Rules

- Execute the smallest directly relevant valid checks first, then the broader suites the change reaches, at the layers the testing guideline requires for that kind of change. Run a whole suite only where the guideline places it ([reusing-test-results.md](references/reusing-test-results.md#whole-suites)). Follow the project's documented command order when it defines one.
- Distinguish the evidence provided by unit, integration, API, repository-resident browser E2E, contract, lifecycle, and other suites. A passing mocked test does not prove a boundary the mock bypasses.
- Record each case's exact command, working directory and important configuration in its Cases row, with its environment, result and evidence.
- If new evidence changes a test-validity or coverage decision, update the investigation before continuing.
- Keep durable coverage changes narrow, requirement-linked, boundary-appropriate, and maintainable. Do not use this stage to introduce unrelated test or source architecture changes. Reorganizing a group where the ticket adds, changes or moves tests belongs to this ticket ([ticket-scope.md](references/ticket-scope.md#common-situations)). A problem you find outside this ticket is a follow-up: add it to the ticket's `follow-ups.md` ([ticket-scope.md](references/ticket-scope.md#recording-follow-ups)) and cite its ID.

## Fresh-Start Build Proof

A release runner starts with nothing: it clones the commit, installs the
dependencies and runs the release job's commands. A local build can pass only
because something is already there, such as a package an earlier setup step
built, and then fail on the runner. A project with no CI or release pipeline needs
none of this.

- **When:** compare the ticket's changed paths (`git diff --name-only <base>...HEAD`)
  with the build-input paths the testing guideline lists, and run this proof
  when any matches. When the guideline has no such list, write one from the
  release workflow (what its build job installs, generates, builds and checks:
  manifests and their scripts, the lockfile, compiler and bundler
  configuration, code generation, the workflow files, imports between the
  repository's packages) into the guideline's Fresh-Start Build section.
- **How:** a fresh clone of the commit under test, with no build output; the
  release job's install command alone (its frozen-lockfile install); then the
  job's build commands in the job's order, read from the workflow file. Never
  the project's development setup order, which may build what the runner does
  not have. Record it as a case with the commands. A step that needs another
  operating system or the runner's secrets is `Not Tested`, with the reason
  (When A Check Cannot Run Here).
- **A release failure delivery hands you:** reproduce it this way from its log
  lines. When it reproduces, turn it into a durable local check that makes the
  next change that would cause it fail before merge: a test, or a guideline
  rule such as the build-input path the list missed. Report the failing case
  as a `Fail`; the fix turns it green. When a true fresh start does not reproduce
  it, record what you ran and what still differs from the runner: that is the
  evidence delivery needs to give the release guide a check for it
  ([project-documents.md](references/project-documents.md#when-a-later-stage-catches-a-problem)).

## Recording Progress And Cases

- A case is one independently meaningful API scenario, E2E journey, lifecycle check, or temporary probe, not every assertion or internal step. Use the case IDs the investigation planned, and reuse them across rounds.
- Keep the test progress log whenever the run has more than one case or a case that runs long; a single quick case needs none. Write `Started` right before a case and `Completed` with its result right after, before the next case; add checkpoints during a long case. Whenever you pick the run back up, or are unsure what has already run, read the progress log first and continue from it: do not rerun a completed case without a reason, and do not skip one that never completed. The conversation can be compacted during a long run, and the log is what you rely on then.
- When a case completes, write its row in the report's Cases table: the command or steps, the environment, the result, the evidence files, and what to look for.
- Never infer a result. A case with only `Started` in the progress log did not complete: rerun it, or, if it cannot complete, record it as `Not Tested` in Cases with the reason.
- The progress log keeps you on track; the report's Cases table and confidence gate are the result.

## Confidence And Broader-Validation Gate

After repository checks, assess validation confidence from evidence rather than intuition.

- Complete the report's mandatory confidence scorecard after repository execution and again after broader validation when it runs.
- Score each applicable category from `0%` to `100%` and explain what supports the score, what remains uncertain, and what additional validation could improve it. Use `N/A` only for a genuinely inapplicable category and explain why.
- Calculate one overall validation confidence percentage from the applicable category scores. A simple average is acceptable unless the project defines another method, but the overall percentage never hides a weak category or missing critical evidence.

Use these mandatory categories:

1. requirement and acceptance-criteria proof
2. changed-boundary execution directness
3. cross-boundary integration realism and mock gap
4. environment, configuration, identity, and fixture fidelity
5. failure, edge-case, lifecycle, and recovery evidence
6. user-surface, browser, and desktop-shell confidence when applicable
7. durable regression coverage quality and relevance

Use these percentage anchors consistently within each category:

- `100%`: complete direct proof for the relevant scope with no material unresolved uncertainty
- `95%`: strong direct proof across the material paths with only negligible residual uncertainty
- `90%`: substantial proof exists, but one bounded material uncertainty remains
- `75%`: important evidence is partial, indirect, mocked, or environment-limited
- `50%` or below: a critical portion is missing, failing, contradictory, or blocked

Interpolate only when the evidence genuinely falls between anchors, and explain the distinction.

Decision rules:

- Score every category over real-use scenarios only; an untested contrived scenario is not a gap.
- A score never overrides a missing or failing critical acceptance criterion; unproven critical behavior blocks `Pass`, except a part only the user can check or a part the Solution Designer accepted as unverified risk (next rule).
- A part you marked as one only the user can check (Result And Handoff), or one the Solution Designer's evidence decision accepted as unverified risk (When A Check Cannot Run Here), is not a gap here: score and gate over the rest, and list that part for delivery, which takes a user-only part to the user. It does not block `Pass`.
- The default clean target requires overall confidence of at least `95%`, no applicable category below `90%`, direct proof for every critical acceptance criterion, and no material broader-validation risk.
- At `90-94%`, identify the confidence gap and choose the targeted executable surface most likely to close it. Browser testing is one option, not the default.
- If overall confidence or any applicable category is below `90%`, do not declare `Pass`; perform additional validation, reroute the discovered problem, or record a real blocker.
- Record the broader-validation decision in the report as `Required`, `Not Required`, or `Blocked`, with the residual risk, expected evidence gain, selected execution mode, and rationale.
- Use `Not Required` only when repository evidence already exercises the real changed boundary and no material broader-validation risk remains. “Tests passed” alone is not sufficient rationale.
- Use `Blocked` only after safe documented setup, local reproduction, focused probes, fixtures, mocks, or emulation cannot reasonably provide the required evidence, and then follow When A Check Cannot Run Here.

Do not award confidence merely because a command passed. Tie every percentage to the directness, realism, completeness, and quality of the validation performed.

Broader validation is normally required when material uncertainty remains around:

- user journeys, UI state transitions, routing, rendering, responsiveness, or accessibility
- browser APIs, storage, cookies, authentication, sessions, permissions, uploads, downloads, streaming, or WebSockets
- web-equivalent desktop renderer journeys
- desktop-shell boundaries that materially affect confidence and cannot be proven through repository or other focused evidence
- frontend/backend contract integration, bundling, environment injection, proxying, or runtime configuration
- cross-process sequencing, workers, queues, external dependencies, required persisted-data transitions, restart, recovery, or platform lifecycle
- behavior that repository tests cover only through mocks or that previously failed only in a realistic environment

Browser validation is normally unnecessary for a backend-local change when valid repository/API coverage directly exercises the real boundary and the change creates no browser-specific or live-integration risk. Record that reasoning explicitly.

## Broader Validation Execution Rules

- Before starting broader validation, determine the needed services, setup, data, evidence, and cleanup from the project's instructions. Record the choices that materially affect reproducibility or confidence in the report's environment rows.
- Start the services required to prove the selected scenarios and confirm they are ready using the project's normal signals.
- Seed only the minimum deterministic data needed. Record how the data was created in its environment row, and how it was removed or isolated under cleanup.
- Execute the requirement-linked journey through the selected real surface. For browser work, prefer semantic DOM/state assertions and observable behavior; use screenshots as supporting evidence rather than the sole proof.
- Correlate browser or client observations with relevant backend, process, or service logs when the behavior crosses those boundaries.
- If the scenario belongs in the repository as durable browser/API/E2E coverage, add or update that coverage. Use a temporary browser journey or probe only when durable automation would not be appropriate for the codebase or scope, and explain why.
- Reassess confidence after broader execution. Record what uncertainty was eliminated, what remains, and whether the result is `Pass`, `Fail`, or `Blocked`.
- Clean up processes, browser state, data, and temporary artifacts created for the validation as appropriate to the project. Keep the evidence.

## When A Check Cannot Run Here

A check the plan needs may require what the available environment cannot safely give: another operating system or CPU architecture, credentials or signing keys, a privileged change to the host, a production workflow, or a device, service or account you cannot reach or emulate. Call it that only after the safe ways (documented setup, emulation, fixtures, a focused probe, an isolated instance) cannot give the evidence. A setup error you can fix is your own work, and a check that ran and failed is a `Fail` for failure-origin review.

When evidence the requirements, design or project documents already accept gives the proof, such as the release guide's pipeline check before tagging, use it and cite it. Otherwise, when the missing check leaves a critical criterion unproven or keeps confidence below the gate:

1. Record the case as `Not Tested` with the reason.
2. Ask the Solution Designer for an evidence decision as soon as you know, through the handoff rules: the criterion, the evidence you have, the proof that is missing, the risk if the behavior is wrong there, and the feasible alternatives with what each needs. This request is not your result: after it is sent, continue. Your result for the round still comes once, when the round is done ([handoff.md](references/handoff.md#how-every-role-hands-off)).
3. Run every case that does not depend on it. When none remain and the decision has not arrived, record the round as `Blocked`, waiting for the decision, and end your turn without a handoff.
4. On the decision, run in the arranged environment or the other evidence it names, or record the criterion as `Accepted Unverified Risk` with the decision's `DEC-*` ID. Then finish the result.

Do not make this decision yourself or ask the user for credentials or host changes; the Solution Designer takes to the user what needs the user. Never record the missing proof as `Pass` or `Fail`.

## Special Validation Constraints

- Treat the team's no-backward-compatibility and no-legacy-retention rule as an active constraint.
- Validate the approved persisted-data transition outcome rather than assuming migration. For `Directly Usable — No Migration`, prove representative existing data works through the normal current reader; for `Discard or Rebuild`, prove the lifecycle; only for `Migration Required`, validate transformation, completion, and applicable recovery behavior.
- Reroute any version-specific compatibility wrapper, dual-path read/write, request-time schema-upgrade shim, retained legacy branch, or fallback in normal runtime code. Do not misclassify an approved general reader policy or isolated required migration as backward-compatible runtime behavior.
- Do not create or preserve durable coverage whose only purpose is to protect invalid compatibility behavior.
- When behavior depends on workers, queues, multi-process or multi-node coordination, or external dependencies, stand up or emulate enough of the real environment to prove the material boundary when reasonable.
- When a bug claim within a real-use scenario remains uncertain, create a focused probe or harness that enters through the scenario's real trigger to reproduce or disprove it instead of guessing; [finding-the-cause.md](references/finding-the-cause.md) has the rules for temporary diagnostics.

## Result And Handoff

Finish validation, persist the reports and the revision entry, and preserve the classification and selected route. Commit the reports and evidence as [evidence-files.md](references/evidence-files.md) describes. Then hand off as [handoff.md](references/handoff.md) describes.

Per result:

- `Pass`: record every added, updated, moved, or removed durable coverage path and the two classification fields. On the direct `Small` or `Medium` + `Low` route, record the test-review decision `Not Required — direct low-risk route`. On the reviewed `Large` or `High` route, request proportional test-code review of the changed durable test code. The message states the result, final confidence, broader-validation decision, residual risks, the coverage paths, and the test-review decision or request.
- `Fail`: record the preliminary classification and recommended owner, and request focused failure-origin review, not successful-test review. The message states the failing case and acceptance-criteria IDs, its Reality Checks row, what the test held, delayed or scripted, exact commands or execution mode, expected versus observed behavior, relevant logs/screenshots/artifacts, and the preliminary classification.
- `Blocked` (waiting for an evidence decision you already requested; When A Check Cannot Run Here): no handoff. Preserve the reports, logs, and temporary evidence, and record what you tried, what ran, what waits for the decision, and how work resumes.

Every result:

- Leave nothing out: a planned case you could not run, because a dependency you name is missing, is `Not Tested`; a case you leave for the next round, such as a rewrite that waits for a fix, is `Next Round`, with what it waits for; a criterion you could not prove is `Not Proven`, each with the reason; a criterion the Solution Designer accepted unproven is `Accepted Unverified Risk` with its `DEC-*` ID.
- Pass the evidence with every result, `Pass` included: give the evidence folder's absolute path and the commit that holds it, attach the evidence files that prove the critical acceptance criteria, and point to the execution report's Acceptance-Criteria Proof and Cases, which say for each criterion which cases prove it, with their evidence files and what to look for. The next roles judge from the evidence itself, not from a summary.
- Mark a behavior as one only the user can check only after you tried to prove it yourself (deeper tests, a real surface, emulation, a safe setup), and record in the Acceptance-Criteria Proof what you tried and why it still needs the user, such as their own accounts or nodes. Delivery uses it to decide whether the user must check.
- On a later round, recheck prior unresolved failures first, reuse case IDs, and record the rerun delta and prior-failure resolution in the revision record.
- Every handoff carries your own documents: the coverage investigation, execution coverage report, `api-e2e-revision-record.md`, and the evidence for the critical acceptance criteria (above). The test progress log is your working file; it stays in the ticket folder. Add the other files the receiver needs for its next step; you decide which, as [handoff.md](references/handoff.md) describes, and do not forward everything you received. Give absolute paths and attach the files in the reference-files field. Removed test files cannot be attached; give their paths with the diff.
