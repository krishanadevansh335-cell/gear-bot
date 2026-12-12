# DEPLOYMENT_PLAN.md — GAMING CONTROL CENTER

## 1. Current State
* **Repository:** `https://github.com/krishanadevansh335-cell/gear-bot.git` (`main`)
* **Local Status:** Branding (`GAMING SHAMING` → `GAMING CONTROL CENTER`) and `MCP_AUTH_TOKEN` enforcement are ready locally; previous commits (`5140ae0`) are on `main`, but the 24/7 host is running an older deployment.

## 2. Required Environment Variables
* `DISCORD_BOT_TOKEN`
* `DISCORD_GUILD_ID` (`924325170972340264`)
* `MCP_AUTH_TOKEN` *(Mandatory — server exits at startup if missing)*

## 3. SQLite Persistence & Backups
* Mount a persistent volume for `discord-gaming-verification/verification.db` so XP, verification sessions, and feed deduplication survive redeploys.
* Schedule daily automated backups of `verification.db` before any major update.

## 4. Deploy & Rollback Commands
```bash
# Build & verify before deploy
npm run build
node --check discord-gaming-verification/src/index.js

# Rollback to previous commit if needed
git checkout <previous-commit-sha>
```
