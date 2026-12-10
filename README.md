# SkillBridge AI

Career development and job readiness platform: resume analysis, real job matching, skill gaps, learning roadmap, mock interviews and application tracking.

**Status:** foundation + authentication + last-activity dashboard. See `docs/PROJECT_ROADMAP.md`.

## Stack
Next.js, TypeScript, Tailwind CSS, Supabase (Postgres, Auth, Storage), Gemini API, Adzuna API, Vitest, Vercel.

## Local setup
Windows PowerShell: `.\scripts\setup.ps1`  |  Git Bash: `bash scripts/setup.sh`
Then run both SQL files in `supabase/migrations/` in the Supabase SQL Editor, fill `.env.local`, and run `npm run dev`.
Full guide: `docs/SETUP_AND_HOSTING.md`.
Open http://localhost:3000. Fill `.env.local` with your own keys (never commit it).

## Tests
```
npm test
```

## Deployment URL
_Not deployed yet._

## Repository
_Add your GitHub URL here._

## Screenshots
_Added once the dashboard exists._

Job listings by Adzuna (https://www.adzuna.in).
