---
description: Search the web for current jobs that fit Sarin and add them to data/inbox.json
argument-hint: [role or sector, e.g. "pharma maintenance"] [location]
---

Find currently open jobs for Sarin (see CLAUDE.md for his background and location).

Focus: $ARGUMENTS
If no focus is given, cover all four target sectors: mechanical/maintenance engineering,
pharma/GMP manufacturing, marine engineering, and operations — around Brighton.

1. Search the web (Reed, Indeed, Totaljobs, JustEngineers, LinkedIn, company career pages).
   Prefer postings from the last 30 days. Skip anything that looks closed or is a duplicate.
2. Keep only real postings you actually found, up to 12, each with a working `https://` link.
3. Read `data/inbox.json`, replace `leads` with the new list and set `updated` to today's date.
   Keep `interviews` and `prep` exactly as they are.
4. Reply with a short table: title, company, location, salary (or "not stated"), and one line on
   why it fits Sarin. Do not apply for anything.
