#!/usr/bin/env bash
# SkillBridge AI setup for Git Bash / macOS / Linux. Run from the project folder: bash scripts/setup.sh
set -euo pipefail

echo "1/4 Checking Node.js..."
if ! command -v node >/dev/null 2>&1; then
  echo "Node.js is not installed. Install the LTS version from https://nodejs.org, reopen your terminal, then run this again."
  exit 1
fi
major=$(node --version | sed 's/^v//' | cut -d. -f1)
if [ "$major" -lt 20 ]; then
  echo "Node.js is too old (need 20 or newer). Install the LTS version from https://nodejs.org."
  exit 1
fi

echo "2/4 Installing packages (takes a minute)..."
npm install

echo "3/4 Preparing your private settings file..."
if [ ! -f .env.local ]; then
  cp .env.example .env.local
  echo "Created .env.local. Open it and paste your Supabase URL and anon key."
else
  echo ".env.local already exists, leaving it untouched."
fi

echo "4/4 Running tests..."
npm test

echo
echo "Done. Next: fill .env.local, then run: npm run dev"
