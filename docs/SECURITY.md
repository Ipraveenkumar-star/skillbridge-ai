# Security
- API keys only in server-side env vars; `.env*` is git-ignored.
- Row Level Security on every table.
- Security headers set in `next.config.ts`.
- Planned: zod validation on all routes, PDF upload limits, rate limiting, `npm audit` in CI.
