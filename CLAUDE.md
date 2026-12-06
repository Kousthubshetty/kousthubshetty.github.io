@AGENTS.md

# Portfolio content updates

The resume and LinkedIn profile are the source of truth for this portfolio. They live in `source-of-truth/`.

**Whenever I ask for an update** (to my portfolio, resume, LinkedIn, skills, projects, experience or anything else about my profile), follow `source-of-truth/README.md`:

- Read the latest resume and LinkedIn data, then merge it into `src/config/site.ts` and update the UI to match.
- Never remove existing skills, projects, languages, certifications or other entries unless I ask for that explicitly.
- Keep the files in `source-of-truth/` and its update log current.

# Single-file site

`index.html` in the repo root is generated from the Next.js app by `npm run build:single` (`scripts/build-single-html.mjs`). Never edit it by hand. Re-run the script after any change to `src/` or `public/resume.pdf`.

# UI work

Invoke the `frontend-design` skill before writing any UI code.
