# Setup and hosting (short version)

1. Run `scripts/setup.ps1` (PowerShell) or `bash scripts/setup.sh` (Git Bash).
2. Supabase: create a free project. In SQL Editor run `supabase/migrations/0001_core_schema.sql`, then `0002_activity_log.sql`.
3. Copy Project URL and anon key (Project Settings > API) into `.env.local`.
4. `npm run dev`, open http://localhost:3000, create an account, sign in.
5. Push to GitHub (`git add .`, `git commit`, `git push`).
6. Vercel: Add New Project > import the repo > add the two `NEXT_PUBLIC_SUPABASE_*` env vars > Deploy.
7. Supabase > Authentication > URL Configuration: set Site URL to your Vercel URL and add `<your-url>/auth/callback` to Redirect URLs.
8. Test the live site: sign up, sign in, sign out, sign in again and check "Where you left off".

Free-tier limits change. Check supabase.com/pricing and vercel.com/pricing before relying on them.
