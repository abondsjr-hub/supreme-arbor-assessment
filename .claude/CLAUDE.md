# CLAUDE.md — Supreme Arbor Assessment

## Project Overview
- **Stack:** Vite + React + TypeScript + Supabase
- **Hosting:** Vercel (Hobby plan, team: xrpldegen-ux)
- **Repo:** Local at `C:\Supreme Arbor\supreme-arbor-assessment`
- **Live URL:** https://supreme-arbor-assessment.vercel.app

## Critical Vercel Deployment Rules

### Git Email Must Match Vercel Account
Vercel Hobby plan blocks deploys if the git author email doesn't match the team owner. This project uses:
```
git config user.email "xrpldegn@gmail.com"
```
For Groves/TreeScope projects on a different Vercel account, use:
```
git config user.email "abondsjr@thegroveslandscaping.com"
```
These are set **per-repo** (no `--global` flag), so each project folder remembers its own.

### Environment Variables
Vite bakes `VITE_*` env vars into JS at build time. After adding/changing env vars in Vercel dashboard, you MUST redeploy:
```
npx vercel --prod
```
Required vars:
- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`

### Deploy Commands
Standard deploy (Vercel builds remotely):
```
npx vercel --prod
```

If Vercel's build server fails, use prebuilt deploy:
```
npm run build
mkdir -Force .vercel\output
# Create .vercel/output/config.json with: {"version": 3, "routes": [{"handle": "filesystem"},{"src": "/.*", "dest": "/index.html"}]}
xcopy dist .vercel\output\static\ /E /I /Y
npx vercel deploy --prebuilt --prod
```

### If Deploy Gets Stuck or Corrupted
Nuclear option — delete and recreate:
1. Delete project in Vercel dashboard (Settings > scroll to bottom)
2. `Remove-Item -Recurse -Force .vercel` (PowerShell) 
3. `npx vercel --prod` — set up fresh, auto-detects Vite
4. Skip git repo connection (say "no" when asked)
5. Re-add environment variables in Vercel dashboard
6. Redeploy: `npx vercel --prod`

## PowerShell Gotchas
- **Never use `echo` for JSON** — PowerShell parses curly braces as code blocks
- **Never use `Out-File` for JSON** — adds UTF-8 BOM that breaks parsers
- **Use `notepad filename.json`** to manually edit JSON files
- **`rmdir /s /q` doesn't work in PowerShell** — use `Remove-Item -Recurse -Force`

## Build Info
- `npm run build` compiles 320 modules, outputs to `dist/`
- Build time: ~15 seconds
- Large chunk warning (947kb) is non-blocking — can optimize later with code splitting

## vercel.json
Keep it minimal:
```json
{"rewrites": [{"source": "/(.*)", "destination": "/index.html"}]}
```
Do NOT add `"framework": "vite"` — that's not a valid vercel.json field and causes deploy errors.

## Two GitHub Accounts in Play
- `abondsjr-hub` — personal/Groves projects
- `xrpldegen-ux` — this project's Vercel account
Make sure the correct GitHub account has repo access when connecting Git to Vercel.
