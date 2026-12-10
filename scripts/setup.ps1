# SkillBridge AI setup for Windows PowerShell. Run from the project folder: .\scripts\setup.ps1
$ErrorActionPreference = "Stop"

Write-Host "1/4 Checking Node.js..." -ForegroundColor Cyan
if (-not (Get-Command node -ErrorAction SilentlyContinue)) {
  Write-Host "Node.js is not installed. Install the LTS version from https://nodejs.org, reopen VS Code, then run this again." -ForegroundColor Red
  exit 1
}
$major = [int]((node --version).TrimStart("v").Split(".")[0])
if ($major -lt 20) {
  Write-Host "Node.js is too old (need 20 or newer). Install the LTS version from https://nodejs.org." -ForegroundColor Red
  exit 1
}

Write-Host "2/4 Installing packages (takes a minute)..." -ForegroundColor Cyan
npm install

Write-Host "3/4 Preparing your private settings file..." -ForegroundColor Cyan
if (-not (Test-Path ".env.local")) {
  Copy-Item ".env.example" ".env.local"
  Write-Host "Created .env.local. Open it and paste your Supabase URL and anon key."
} else {
  Write-Host ".env.local already exists, leaving it untouched."
}

Write-Host "4/4 Running tests..." -ForegroundColor Cyan
npm test

Write-Host ""
Write-Host "Done. Next: fill .env.local, then run: npm run dev" -ForegroundColor Green
