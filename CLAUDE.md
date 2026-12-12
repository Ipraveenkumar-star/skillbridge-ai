# SkillBridge AI: instructions for Claude Code

- The owner is a non-coder: write all code, explain each terminal command (command, where to run, why, expected output, next step, if error). Prefer Windows PowerShell commands.
- Build one module at a time; run `npm run build` and `npm test` before each commit. Never claim success without running them.
- Use Conventional Commits. Never commit `.env*` files (only `.env.example`). Never force push.
- Keep API keys server-side. Validate all input with zod. Every table needs Row Level Security.
- Do not use mock data as real results; label any demo mode clearly.
- Job data comes from Adzuna: show "Jobs by Adzuna" attribution.
- See docs/ARCHITECTURE.md and docs/PROJECT_ROADMAP.md.
