---
description: Check Sarin's Gmail for interview invitations and add them to data/inbox.json
argument-hint: [days to look back, default 14]
---

Look for interview invitations in Sarin's email from the last $ARGUMENTS days (14 if no number is given).

1. Use the Gmail connector / MCP tools if they are available in this session. If they are not,
   stop and tell Sachin how to connect Gmail (in Claude: Settings → Connectors), then end.
2. Search for messages about interviews, assessments or "next steps" from employers and agencies
   (e.g. `interview OR "next stage" OR assessment newer_than:14d`). Read each likely thread.
3. For each confirmed interview, record: company, job title, `when` (YYYY-MM-DDTHH:MM, UK local
   time as written), type (phone / video / on-site), who with, where or join link, and a note of
   under 20 words. If only slots are offered and nothing is booked, put it in the reply instead,
   not in the file.
4. Read `data/inbox.json`, replace `interviews` with the confirmed list, set `updated` to today.
   Keep `leads` and `prep` exactly as they are.
5. Reply with the list (soonest first) and anything that needs Sarin to reply or pick a slot.
   Never reply to, send, delete or label emails.
