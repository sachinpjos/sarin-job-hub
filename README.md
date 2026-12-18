# Sarin's job search hub

Find jobs, track applications and interviews, get a short prep note for each company,
and draft cover letters, all in one page.

## Use it
1. Run `npx serve .` in this folder and open the address it prints
   (or host the folder on GitHub Pages).
2. Open **Settings** and paste an Anthropic API key so you can search for jobs and get drafts.
   The key stays in your browser.
3. **Resume** tab: replace the sample with your real details.
4. **Jobs** tab: **Find jobs** → **Save** → **Help me apply** for a prep note, cover letter,
   tailored resume points, form answers and the interview schedule.

Your data stays in your browser. Use **Settings → Export my data** to back it up or move it to another device.

## With Claude Code
Open this folder in Claude Code, then:
- `/find-jobs pharma maintenance Brighton`: finds current roles and adds them to the page
- `/prep "Company name" Role`: writes a crisp prep note
- `/check-interviews`: reads Gmail (once it is connected) for interview invites and adds them to the schedule

Claude Code writes its results to `data/inbox.json`, and the page picks them up the next time it loads.
