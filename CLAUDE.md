# Sarin's job search hub

A personal job search tool for **Sarin Jose**, a trained mechanical engineer based in **Brighton, UK**.
Sachin (his brother) builds and maintains it; Sarin is the person who uses it.

## Who it is for

- Background: Third Engineer at sea (marine), Setter Technician in regulated pharmaceutical manufacturing.
- Target sectors: mechanical and maintenance engineering, pharma / regulated manufacturing (GMP),
  marine engineering, and operations roles.
- Location: Brighton. Prefer roles within a reasonable commute (Sussex coast, Crawley/Gatwick, etc.)
  unless Sarin says otherwise. Do not assume he will relocate.
- Job boards that work well for him: Reed, Indeed, Totaljobs, JustEngineers, Randstad, LinkedIn.

## What is in the repo

| Path | What it is |
|---|---|
| `index.html` | The whole app: job finder, tracker, interview schedule, apply helper, resume editor. Plain HTML/CSS/JS, no build step. |
| `js/claude-shim.js` | Gives the page `window.claude.use('sample')`, backed by the Anthropic API with a key Sarin saves in Settings. Everything else resolves to `null`. |
| `data/inbox.json` | One-way bridge from Claude Code to the app. The app reads it on load. |
| `.claude/commands/` | Slash commands: `/find-jobs`, `/prep`, `/check-interviews`. |

### How the app stores data
- Jobs and resume live in the browser's `localStorage` (key `job-hub-v1`). Nothing is on a server.
- Settings has **Export my data** / **Import data** (JSON backup) — this is also how to move data between devices.
- An uploaded resume file (PDF/.docx, under 1.5 MB) is kept in `localStorage` key `job-hub-file` so Sarin can download it again. PDF and Word text are read in the browser with pdf.js and mammoth from cdnjs.
- The API key is in `localStorage` key `job-hub-key`. Never commit a key, never write one into any file.

### `data/inbox.json` format
Claude Code writes this file; the app merges it on load.

```json
{
  "updated": "2026-12-18",
  "leads": [{ "title": "", "company": "", "location": "", "salary": "", "posted": "", "url": "https://...", "source": "", "summary": "" }],
  "interviews": [{ "company": "", "title": "", "when": "YYYY-MM-DDTHH:MM", "type": "", "with": "", "where": "", "notes": "" }],
  "prep": { "Company name": "COMPANY\n- ...\nTHE ROLE NEEDS\n- ...\nLIKELY QUESTIONS\n- ...\nASK THEM\n- ..." }
}
```
- `leads` show in **Find jobs** when Sarin has not run a search in the page.
- `interviews` are added to the matching tracked job (matched by company name) and skipped if already there.
- `prep` fills the **Prep note** for a tracked job with the same company name.
- `when` is local UK time, no timezone suffix.

## Rules for working on this project
- Keep it a single static site: no framework, no build step, no backend. It must run from GitHub Pages
  and from `npx serve .` (opening the file directly works too, but `data/inbox.json` will not load).
- Keep the existing look (Space Grotesk + Inter, white with green `#00a862`) and the `esc()` rule:
  anything from the web, email or the user is escaped or set with `textContent`, links only if `https://`.
- Do not break saved data: keep the `job-hub-v1` shape (`{jobs, cv}`) or migrate it.
- In UI copy, write full forms ("We have", "do not") rather than contractions.
- Never invent jobs, interview times or company facts. If something is not confirmed, say so.
- Never apply for jobs, send emails or reply to recruiters on Sarin's behalf. Draft only.

## Running it
```bash
npx serve .          # then open the printed localhost URL
```
Check the web search tool version in `js/claude-shim.js` (`web_search_20250305`) and the model name
against the current Anthropic docs if calls start failing.
