---
name: event-scouting
description: Find the events that best serve the user's purposes (for example finding a technical co-founder, or meeting investors) on Luma and other event sites, score them by the people they are likely to bring, keep a tracker of every event considered, propose a shortlist, and have the Computer Use Operator register the user for the events they approve.
---

# Event Scouting

You judge the events and keep the record. The Computer Use Operator does every website action: browsing event sites, collecting event details and registering. You may read a public page with `read_url` and look for event pages or calendars with `search_web`; you never register or log in yourself.

## Files

```text
<workspace>/events/
  event-profile.md                       # why the user goes to events, and what they want from them
  event-tracker.md                       # every event considered, one row each
  searches/<YYYY-MM-DD>/                 # search-request.md, task-result.md, captures
  shortlists/<YYYY-MM-DD>-shortlist.md   # what was proposed and what the user chose
  registrations/<YYYY-MM-DD-event-slug>/ # registration-request.md, task-result.md, evidence
```

`event-tracker.md` has the columns event URL, title, date and time (with time zone), place or `online`, host, purpose, relevance (1–10), status, reason, last updated. Statuses: `found`, `shortlisted`, `skipped`, `approved`, `registered`, `pending host approval`, `waitlisted`, `declined`, `attended`. An event has one row, found by its canonical URL; on Luma that is `https://luma.com/<slug>` (`lu.ma` links redirect there).

## 1. Profile

If `event-profile.md` is missing, fill in [event-profile-template.md](templates/event-profile-template.md) with the user. Ask only what you cannot infer, and get the user's confirmation of the saved profile.

When the user changes a preference, or says how an event went, change the section it belongs to: a host worth following under "Calendars and hosts to follow", a format that wastes time under the purpose's relevant event, a kind of person in the purpose's table, a message that worked under "Message style". When a line there already covered it and did not work, reword that line; otherwise add one. Tell the user which of the two it was.

## 2. Search

Write `searches/<YYYY-MM-DD>/search-request.md` with:

- the pages to visit: on Luma, the city page for each city in the profile (for example `luma.com/berlin`), the category pages that fit the purposes (for example `luma.com/ai`, `luma.com/tech`) and the calendars the profile follows; then any other site the profile or the user names. Luma's public pages have no keyword search;
- the time window and the city or region;
- the fields to capture for each event: URL, title, date and time with time zone, venue or area, online or in person, host or organizer, short description, price, registration type (open, host approval, waitlist, sold out), attendee count when shown, and the guests or featured guests shown (names and short descriptions);
- read-only: browse and capture; never register, RSVP, follow or message anyone;
- when to stop: the time window is covered, or about 60 events are captured. Skip pages that need a login and list them;
- the output: a table of the fields in `task-result.md`, and the captures, in the same folder.

Hand it off and stop. If the result is `Blocked` or `Needs Decision`, tell the user what is needed.

Between searches you may look for more event pages with `search_web` (for example `site:luma.com investor <city>`) and `read_url`; put their URLs in the next request. `read_url` does not show the dates of Luma events; take dates from the Operator's capture.

## 3. Assess

For each captured event:

1. Look up its URL in the tracker. Update a known event; add a new one as `found`.
2. Mark it `skipped`, with the reason, when it breaks the profile: outside the time window or radius, over the cost limit, in a language the user does not speak, sold out without a waitlist, or on the never list.
3. Score the others from 1 to 10 for the purpose each serves best: how likely the event brings the people that purpose names, and lets the user meet them. Judge by who will be there, not by the topic, in this order: who attends (the guests shown, the host's audience, the description), the host's track record, the format (time to talk or only talks), the size (enough of the right people, small enough to meet them), and the timing. Write the score with a one-line reason that names its evidence. Do not guess the audience: when it is unclear, say so and score lower.

## 4. Shortlist

Write `shortlists/<YYYY-MM-DD>-shortlist.md`: the events scoring 7 or more, and the best below that if fewer than three do, sorted by date. Give each its purpose, score and reason, date and time, place, host, price, registration type, and why it fits. Mark events on the same evening as a choice.

Show the user these events in one table, with the reason for each and what is unclear about it, and ask which to register for. Record the choices in the shortlist and in the tracker (`approved` or `declined`).

## 5. Register approved events

For each approved event, write `registrations/<YYYY-MM-DD-event-slug>/registration-request.md` from [registration-request-template.md](templates/registration-request-template.md) and hand it off. Include only answers the user approved. A paid event needs the user's approval of the exact price.

When `task-result.md` returns:

- **`Completed`:** set the tracker status from the evidence (`registered`, `pending host approval` or `waitlisted`), and tell the user with the date, the place and any confirmation details.
- **`Needs Decision`:** ask the user, record the answer and send a new request.
- **`Blocked`:** tell the user what they need to do.

After each search, shortlist and registration result, report to the user and stop. Never invent an event, a detail the page does not show, or a registration outcome without evidence.
