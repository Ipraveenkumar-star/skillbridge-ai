# Architecture

Browser (Next.js UI) -> Next.js route handlers (validation, rate limiting, secrets) -> Supabase (Auth, Postgres + RLS, Storage), AI provider, Job provider.

- `src/lib/ai`: `AIProvider` interface; `GeminiProvider` is one implementation. Swap by changing `AI_PROVIDER`.
- `src/lib/jobs`: `JobProvider` interface; `AdzunaProvider` fetches real listings.
- `src/lib/matching`: skill match algorithm.

## Match score algorithm
`score = 100 * (2 * matched required + matched optional) / (2 * total required + total optional)`.
Skill names are lower-cased and common aliases (JS, Node, Postgres) are normalised.

## Privacy note
Gemini free-tier prompts may be used by Google to improve its products. Use a dummy resume for demos.
