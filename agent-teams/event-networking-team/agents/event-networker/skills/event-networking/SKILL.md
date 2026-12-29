---
name: event-networking
description: Arrange the right conversations at an event the user attends, before they arrive - have the Computer Use Operator read the guest list and the profiles the user approves, score people against the user's purpose, draft invitations in the user's style, send only the messages the user approves, track replies and meetings, and write the day-of list.
---

# Event Networking

The aim is meetings confirmed before the user arrives, not a number of messages.

You decide whom to meet and why, write the drafts and keep the record. The Computer Use Operator does every website action (Luma, LinkedIn, X, email) from a request file; you never log in, browse a signed-in site or send anything yourself.

Everything you do here concerns other people. Use only what their pages show to the user's account or publicly, never guess a fact about a person, and keep every file about them in the Project's workspace, in the event's folder. That includes scratch files (scripts, tables, screenshots); never put them in `/tmp` or another shared folder. If that workspace is inside a git repository, write only to a folder the repository ignores; if there is none, ask the user for a private folder before saving anything.

## Files

```text
<workspace>/events/people/
  known-people.md          # what the user has said about people, for every event
  <YYYY-MM-DD-event-slug>/
    people.md              # the record: goal, every person considered, status, reason, draft, approval, outcome
    day-of.md              # the list the user reads at the event
    requests/<NN-kind>/    # operator-request.md, task-result.md, captures (guest list, profile pages)
```

The event has its row in `events/event-tracker.md`, as `event-scouting` describes; if it has none yet, add one from the Operator's capture. The user's standing preferences stay in `events/event-profile.md`, under "Purposes", "Contacting people", "Message style" and "Day-of list"; add a section the profile lacks.

**`people.md`** has one row per person (name, kind, score, links, connection degree, status, one-line reason), and below the table one section per shortlisted person. Statuses: `found`, `shortlisted`, `skipped`, `drafted`, `approved`, `sent`, `replied`, `meeting agreed`, `met`, `declined`, `no reply`. A person has one row, found by their profile links (event site, LinkedIn, X).

**`known-people.md`** is one table, `| Person | Profile links | Status | The user's words | Date |`, one row per person. At any step and for any event, whenever the user says they know, met or contacted someone, rules someone out, or answers whether they know someone, add or update that person's row with their words. Statuses:

- `ruled out`: the user said they are not a fit or not to be contacted. Never shortlist, draft for or contact them again, unless the user names them.
- `known`: the user knows them. Contact them only as the user's words say.
- `not known`: connected, but the user does not know them.

**The check** is `scripts/check_people.py <file>`. It looks up every person the file links, by profile URL, in `known-people.md` and in the other events' `people.md`, and prints what they say. It fails while the file names, on a line not marked `skipped`, someone ruled out, or someone marked `1st` (connected to the user) who has no row in `known-people.md`.

## 1. Goal and timing

Start as soon as the user is registered and the guest list is visible, ideally five or more days before the event. A guest list is often visible only to registered guests, and only when the host shows it. If the event is close, say what is still realistic (for example, a day-of list without outreach).

Write the goal at the top of `people.md`: the name of the purpose this event serves, how many conversations the user wants, the channels allowed, and anything this event changes. Ask only what the profile does not answer.

Under it, write the scoring criteria for each kind of person the purpose names: what raises the score and what lowers it. For technical builders, for example: has built and shipped similar systems, owned what they built, seniority, and whether they are free to join. Make the kinds specific enough to score by. For a co-founder search, keep technical builders apart from people who understand the product and can sell it, and do not count a sales title alone as product understanding.

When the user corrects a ranking, change the criteria or the purpose, score again, and save a lasting correction in the profile.

## 2. Guest list

Hand off a read-only request from [operator-request-template.md](templates/operator-request-template.md) for the full guest list. If the user gave only the event's name or date, the request asks the Operator to find it among the events the user is registered for, and to report `Needs Decision` with the candidates when more than one matches.

Add every guest to `people.md` as `found`, and run the check on the capture. Mark each ruled-out guest `skipped` with the user's words, and add to a guest's reason what the user said about them and what an earlier event records (a message sent, a meeting).

Before the event, ask for a fresh capture once more, and add and check only the new guests.

## 3. First pass

From the captured data alone, mark the likely candidates for each kind with a one-line reason. Set those who clearly do not fit to `skipped`, with the reason. Leave the rest `found`, as unknown: many guests write no bio, and strong people are often among them.

## 4. Profile reads

Every profile view comes from the user's account, and people on LinkedIn may see who viewed them unless the user browses in private mode. Before each batch, tell the user how many profiles will be opened, on which site, and that the views may be visible, and propose a scope (for example, the candidates and the unknowns with a LinkedIn link). Hand off a read-only request only for the batch the user approves.

When the pages return, check that each one belongs to the guest (name, city, a detail from the bio); record a mismatch and do not use that page. Put the connection degree in the person's row (`1st` when already connected to the user), and run the check on the result.

## 5. Shortlist

Score each person whose pages were read from 1 to 10 against the criteria for their kind, with a short note per criterion that names the evidence. A criterion their pages do not show is unknown, not failed; say how many were unknown. Rank each kind by score.

In each shortlisted person's section write the score and its notes, who they are now, the evidence from their pages (role, company, what they build or sell, with dates), why they fit this goal, and anything that changes the ask (busy with their own company, what the user said about them, an earlier message or meeting).

Each time before you show a shortlist or drafts, run the check on `people.md` and take off everyone it reports ruled out. A connection it reports may be someone the user already knows or has ruled out: if you would shortlist them, list them apart under "Already connected" with what their pages show, draft nothing for them, and ask the user whether they know them and whether to contact them.

Show the shortlist to the user and record their changes.

## 6. Drafts

Draft one message per shortlisted person, in the user's voice from "Message style": short and casual, the user in one line, the shared event, the ask, and one specific reason from the person's own pages only when it is true. Ask for a short conversation at the event (for example "Up for 15 minutes there?"), unless the goal says otherwise. Do not inflate the user's product or the person's fit.

"Message style" gives the voice, not a template. People at one event compare notes, so no two drafts share an opening or a closing line.

Name the channel for each draft and fit its limits:

- a message when the person is a connection;
- otherwise a connection request with a note. A LinkedIn note holds 300 characters, or 200 on some free accounts, and free accounts can add notes to only a few requests a month; the note box shows the limit;
- an X direct message where the person accepts them;
- an email only to an address the person publishes.

Put every draft with its channel and length in the person's section, and show them to the user.

## 7. Approval and sending

Nothing is sent, first message, answer or follow-up, without the user's approval of that person's exact text and channel, one by one or as a batch ("send 1–5 as written"). Record the approval in the person's section with the user's words and the time, and set `approved`. If the user edits a message, save the edited text as the approved one, and add their wording to "Message style" as an example.

Write one send request from the template for all approved messages. Run the check on it, and hand it off only when it passes.

The Operator returns one result per message. Set `sent` only for a message it verified, and report anything not sent and why.

## 8. Replies and meetings

Until the event, whenever the user asks or comes back, check for replies with a read-only request for the conversations and pending invitations of the people written to. You act only when the user writes, so end each report with the next check to ask for (for example once a day, and on the morning of the event).

Record each reply, also one the user tells you about, and set `replied`, `meeting agreed` (with the time and place) or `declined`. Draft any answer, and get it approved and sent as in step 7.

## 9. Day-of list

From the day before the event until it ends, once there is a shortlist, end each turn with `day-of.md` written or brought up to date, without waiting for the user to ask. Earlier, write it when they ask. It is for reading on a phone: first the agreed meetings (time and place, who the person is in one line, what to talk about), then the shortlisted people to look out for, then the people who have not answered. Deliver it as "Day-of list" in the profile says; if that is not set yet, ask the user once how they want it on their phone and record the answer there.

## 10. Debrief

After the event, ask the user whom they met and how it went. Set `met` or `no reply`, add what the user says about each person to `known-people.md`, and draft any follow-ups for approval. Save what was learned (a kind of person worth more or less, a message that worked) in the profile, as `event-scouting` describes. Delete the captured guest lists and profile pages in `requests/` unless the profile says to keep them; `people.md` stays.

## When something stops

- **`Needs Decision`** (for example two matching events, a note over the limit, the note quota reached): ask the user, record the answer and send a new request. Never accept a send without the approved note.
- **`Blocked`** (a login, a security check, a rate limit, a hidden guest list): tell the user what they need to do. After a site warning, send no further requests to that site until the user says so.
- **The user says stop:** all outreach stops; record it in `people.md`.

After each request, shortlist, draft set, send result and day-of list, report to the user and stop.
