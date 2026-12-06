# Source of truth: updating the portfolio

All portfolio content comes from two sources, and both are kept in this folder:

| Source | Where | How to read it |
|---|---|---|
| Resume | `resume/resume.pdf` (text copy in `resume/resume.md`) | `pdftotext -layout resume/resume.pdf -` |
| LinkedIn | https://www.linkedin.com/in/kousthub-shetty (last snapshot in `linkedin/linkedin.md`) | Claude in Chrome, using Kousthub's signed-in browser. There's no LinkedIn MCP connector; read the pages listed in `linkedin.md`. |

The site shows whatever is in **`src/config/site.ts`**. Every page reads from it, so updating that file updates the UI.

## When Kousthub asks for an update

Any request such as "update my portfolio", "sync my resume", "I updated LinkedIn" or "new resume" means:

1. **Get the new data.**
   - New resume: if Kousthub gives a path, use that file. Otherwise use the newest `*resume*.pdf` in `~/Downloads` and confirm the file name with Kousthub. Copy it to `resume/resume.pdf` **and** `public/resume.pdf` (that's the site's "Download Resume" file), then regenerate `resume/resume.md`.
   - LinkedIn: open the profile pages in Chrome and compare them with `linkedin/linkedin.md`.
2. **Find the differences** between the new data and `src/config/site.ts`.
3. **Merge them into `site.ts`. Never remove anything.**
   - Add new skills, projects, jobs, certifications, achievements, education entries and languages.
   - Update changed facts (role, dates, numbers, descriptions) in place.
   - Don't delete a skill, project, language, certification or any other entry just because the new resume or profile leaves it out. Resumes get trimmed to fit one page; the site keeps everything. Remove an entry only when Kousthub explicitly asks.
   - Also update the content that repeats facts: `home` (bio, focus chips, featured, recent work, milestones/timeline), `achievements`, and the `pages` copy, so they don't contradict the new data.
   - When the resume and LinkedIn disagree, keep the resume value, add the conflict to the table in `linkedin/linkedin.md`, and tell Kousthub.
4. **Update the UI if the data needs it.** For example, a new skill needs a brand icon in `src/components/Skills.tsx`, a new certification issuer needs an icon on the About page, and a new achievement category needs a badge colour. Follow the `frontend-design` skill for any UI change.
5. **Check:** `npx tsc --noEmit`, `npx eslint src` and `npx next build` must pass. Look at the changed pages at http://localhost:3000.
   Then run `npm run build:single` to regenerate the single-file `index.html` (repo root) so it matches the app.
6. **Record it:** refresh `linkedin/linkedin.md` (date and any new LinkedIn-only items), and add a line to the log below.
7. **Report** to Kousthub what was added, what was changed, what was left alone, and any conflicts.

## Update log

| Date | Source | What changed |
|---|---|---|
| 2026-12-06 | Resume (`resume - 2026 (4).pdf`) + LinkedIn | Folder created. Resume already matched `site.ts`. Resume PDF added to the site. |
| 2026-12-06 | GitHub (public repos) + project tech | Added 20 skills used in projects/jobs/resume but missing from Tech Stack (e.g. FastAPI, Firebase, Neo4j, Razorpay, React Native, Tailwind CSS, Linux, Postman, Mocha & Chai). Added projects RAG Engine (featured), Spectre, Serverless Image Resizer, Kousty.pe. Linked Dental Classification, Seminar Hall and Semaphore to their repos; Semaphore now mentions React (Vite) and Sendinblue. Nothing removed. Skipped: crispy-adventure (Express starter), Kous.Tube (video downloader), Lawsuits/temfile (empty repos). |
| 2026-12-06 | Kousthub's request | Removed the Spectre project. Kous.Tube stays off the portfolio. Keep both out of future updates. |
| 2026-12-06 | Kousthub's request | Added the Ghostwriter project (Chrome extension + Ghostbridge relay; private repo, so no link on the card). Added skills Chrome Extensions and OpenAI API. |
