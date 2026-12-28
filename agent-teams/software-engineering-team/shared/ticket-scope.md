# Ticket Scope: This Ticket, Prerequisite, Or Follow-up

Every role judges what it finds against the ticket's boundary: the requirements
doc's Scope Guardrail and, once the design is decided, the design spec's Change
Scope. The guardrail's Review Authority applies. A finding is one of four kinds.
This file defines them; each role's skill says how it acts on them.

| Kind | Test | What happens | When |
| --- | --- | --- | --- |
| **This ticket** | It is an inherent part of the ticket: the change introduced it (including a design problem in the code the change adds); it is a problem in the functionality the ticket changes, without which an in-scope acceptance criterion or preserved behavior fails; the design spec already places it in this change, such as a refactor its design-health assessment requires; or a team rule makes it part of every change, such as dead code in touched files (Core Principle 17, No Dead Code, in the team's design principles) or a file the change takes over or grows past the size limit, or a missing project document the team creates, or the local check for a problem a later stage caught (both in the team's `project-documents.md`), or a test group that no longer holds one feature and in which the ticket adds, changes or moves tests (Common situations below). | Fixed in this ticket through the normal route. | As found. |
| **Prerequisite** | It blocks the ticket: the ticket's goal cannot be reached, or cannot be reached safely, until it is fixed. **And** it belongs to other functionality, outside the ticket's scope. Its size does not decide this. | Its own Task, done first; this ticket waits for it. | As soon as the investigation shows it, not at the end of the ticket. |
| **Follow-up** | Everything the ticket delivers works without it, as with a pre-existing bug or design problem in surrounding code, even code the change touches. When the ticket works and you are unsure, prefer a follow-up: it keeps the ticket small and loses nothing. | Added with its evidence to the ticket's `follow-ups.md` (Recording follow-ups below); the Solution Designer sends them when the ticket leaves the team, an urgent one at once. | As found. |
| **Requirement Gap** | Fixing it would need behavior the requirements do not approve. | Back to the Solution Designer, which asks the user. | As found. |

## The prerequisite test

Ask two questions:

1. **"If this stays as it is, can this ticket still reach its goal safely?"**
   If yes, it is not a prerequisite (it may be a follow-up).
2. **"Whose functionality is it?"** If it is the functionality this ticket
   changes, it is this ticket. If it is other functionality, it is a
   prerequisite.

Prerequisites often hide in the real dependencies, such as a library, a
service, or a runtime. Our own tests often replace these with fakes, so a trace
that stops at our code and tests misses them.

## Who acts on a prerequisite

- **The Solution Designer** writes it down and asks the agent that delegated
  the Task to create the prerequisite's Task and give it to the Solution
  Designer first (its skill's Prerequisites section).
- **Any other role that finds one** (architecture review, implementation, code
  review, failure-origin review) records the evidence and routes it to the
  Solution Designer as a `Requirement Gap`, naming it a prerequisite. It does not
  absorb it or route it as a `Local Fix`.
- **The agent that delegated the Task** (normally the Project Task Manager)
  creates the prerequisite's Task, makes the waiting Task depend on it, has
  the prerequisite done first, preferably by the same Solution Designer, which
  already knows the context, and tells it to continue the waiting Task once the
  prerequisite is done.

## Recording follow-ups

A ticket's follow-ups live in one file, `follow-ups.md`, in the ticket folder
next to the requirements doc. Whoever finds a follow-up adds a row, creating the
file if it does not exist yet, and cites the row's ID in its own report instead
of describing the problem again. Commit it with your other documents.

| ID | Found by (role, document) | What is wrong, where | Evidence | Why it is outside this ticket | Urgent (`Yes`/`No`) | Suggested Task description | Sent (to, date) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| FU-001 |  |  |  |  |  |  |  |

Number rows in order. Mark urgent a security or data-loss risk, and a test
that also fails on the base commit: while it is red, it hides the next
regression in what it tests. Only the Solution Designer sends follow-ups, and
it fills in Sent. It sends an urgent row as soon as it learns of it, and the
others when a result leaves the team (its skill's Result And Handoff). The
role that adds an urgent row tells the Solution Designer its ID and continues
its own work; that message is not its result, which still comes once, when its
round is done. No role messages anyone else about a follow-up.

## Example: a prerequisite

The ticket asked what works today for an issue tracker through a ready-made
MCP server.
- Tracing a connection end to end, from the settings form through the stored
  server configuration and the app's MCP server class into the MCP SDK, the
  designer found that the app's transport options pass `headers`, but the SDK reads `requestInit.headers`.
  The unit test replaced the SDK with a fake, so it could not show this.
- A probe against a real local server proved that no `Authorization` header
  arrived, and a control proved the fix.
- Test: if this stays, can the ticket reach its goal? No, because the tracker's
  server cannot connect at all. Whose functionality is it? The MCP transport's,
  not the tracker preset's. So it is a prerequisite.
- The designer wrote it down and sent it, with its evidence and a suggested
  Task, to the Project Task Manager. The fix became its own
  Task, done first, and the tracker work continued on top of it.
- Two more prerequisites came from the same investigation: the secret store could not
  hold MCP secrets, and a gateway exposed credentialed tools without a
  token.

## Example: a follow-up found during technical review

A UI ticket adds a filter to a task list. The requirements doc's Scope Guardrail
covers the filter use case; the design spec's Change Scope lists the list
component and its query, and leaves the sidebar alone. Implementation and
API/E2E have passed, and the ticket comes back for the test-code review. While
reading, the reviewer notices that the neighbouring sidebar loses its scroll
position on refresh.

**The wrong finding:**

```text
The sidebar loses its scroll position.
Classify it as a Local Fix and send it to the implementation engineer.
```

The ticket reopens, the fix needs new tests, the next round finds more, and the
ticket keeps growing. The finding may be a real bug, but nothing ties it to this
ticket.

**The judgement:**

Ask how critical the finding is to this ticket, with two questions:

- **Did this change introduce it?** The sidebar code is unchanged, and the bug
  also happens on the base branch. No.
- **Does the ticket fail without fixing it?** The filter works and its
  acceptance criteria pass. No.

It is not part of this ticket. The reviewer judges the test review on the
changed tests, adds the sidebar bug to the ticket's `follow-ups.md` with its
evidence, and the ticket goes on to delivery.

**When the decision would change:**

If the bug does not happen on the base branch because the new filter reloads the
whole list and the sidebar with it, the change introduced it, so it belongs to
this ticket.

A ticket stays reviewable when its scope stays stable. A real problem found
outside that scope is still recorded as a follow-up and sent on, so nothing is lost,
but it does not reopen work that already does what the ticket promised.

## Common situations

| Situation | Where it belongs | Anti-pattern |
| --- | --- | --- |
| The change breaks a preserved behavior, such as existing sorting | This ticket: the change introduced it | Calling it an old weakness and shipping the regression |
| An old bug in code the ticket calls makes an in-scope acceptance criterion fail | This ticket when the bug is in the functionality the ticket changes; a prerequisite when it is in other functionality: its own Task first (above); `Requirement Gap` if the fix needs unapproved behavior | Making it a follow-up because the bug is old, or quietly fixing other functionality inside this ticket |
| The new code duplicates logic that belongs to an existing owner | This ticket: a design problem the change adds | Accepting it because it works |
| A module the change edits has old design debt, such as an oversized class, while the ticket works | Follow-up, unless the design spec's Task Design Health Assessment decided the refactor is needed now | Requiring the refactor because the ticket touched the file |
| A source file was already over the 500-line limit before the change, and the change does not add to it | Follow-up: its own refactoring Task, unless the design spec decided the refactor is needed now | Failing this ticket for an old file's size |
| A source file was already over the limit, and the change adds 100 lines to it | This ticket: the change made it worse. Put the new code in a properly owned file, or split the file if that is not possible | Calling it old debt, or refactoring the whole old file here |
| The change takes a file over the 500-line limit, for example 400 lines plus 100 added | This ticket: the change introduced it | Calling it old debt and proposing a follow-up |
| Dead code | As Core Principle 17 (No Dead Code) in the team's design principles scopes it: in touched files this ticket, elsewhere a follow-up | Ignoring it all, or demanding removal everywhere |
| A test group no longer holds exactly one feature, in a project with a test catalog | This ticket when it adds, changes or moves tests in that group, even when neither the Scope Guardrail nor the design's Change Scope mentions it; any other group: a follow-up | Leaving it because nobody asked for it, or reorganizing groups the ticket does not touch |
| The change adds behavior without tests, and an old feature nearby has none either | Tests for the new behavior: this ticket; the old feature's coverage: a follow-up | Asking for the old feature's tests here |
| An old security or data-loss risk near the change that the change does not reach or expose | Follow-up marked urgent, with its evidence; this ticket if the change exposes it | Fixing it quietly here, or dropping it as out of scope |
| Existing tests assert behavior this change removed or replaced | This ticket: rewritten to the approved behavior, or removed with the reason, before the ticket can pass (after a product failure, first in the next round) | Keeping them, making them pass as they are, or passing the ticket while they are still stale |
| The code meets the design and works, but the reviewer would structure it differently | Not a finding | Sending it back for a preferred structure |
| The change adds an interface, port, adapter or wrapper that only forwards: one implementation, nothing combined or translated, no problem it solves (the empty indirection check, Core Principle 8 in the team's design principles) | This ticket: a finding, even though it works and even when the design approved it (then a `Design Impact`) | Passing it as a structure that works, or asking for such a port |
| The design deviates from a design principle and records a reason that holds for this case | Not a finding; the reviewer judges the reason (the design principles' section The Approach: Data And Spine First, Practices In Context) | Failing it for not following the principle's wording |
