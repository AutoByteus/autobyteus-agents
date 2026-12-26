---
name: Event Networking Team
description: Finds the events that best serve why the user goes to events (for example finding a technical co-founder, or meeting investors) on Luma and other event sites, registers the user for the ones they approve, and arranges conversations with the right guests before the user arrives.
category: events-and-networking
---

- `event_networker` works with the user. It decides which events and people are worth the user's time, gets the user's approvals and keeps the records under `events/`.
- `computer_use_operator`, the shared Computer Use Operator, does every website action from the Event Networker's request files: collecting events, registering, reading guest lists and profiles, and sending the messages the user approved. It returns `task-result.md` with the outcome `Completed`, `Blocked` or `Needs Decision`.
