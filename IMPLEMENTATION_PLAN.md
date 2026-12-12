# GAMING CONTROL CENTER — Implementation Plan

## Critical Priority (Do Before Public Launch)
1. **Redeploy Hosted Bot from `main`:** Ensure the 24/7 host runs commit `5140ae0`+ (60%+ Steam INR deals, India/Asia LFG filter, interactive Meme/Trivia XP, Control Center, and Ticket handlers).
2. **Enable 2FA for Moderation & Raid Alerts:** In Discord Server Settings → Safety Setup, enable **Require 2FA for Moderator Actions** and **Raid Protection Alerts**.
3. **Standardize Branding (`GAMING SHAMING` → `GAMING CONTROL CENTER`):** Replace all remaining `GAMING SHAMING` strings in `discord-gaming-verification/src/` and pinned server embeds.

## High Priority
4. **Remove Redundant Bots (Manual Approval):** Remove overlapping/unused bots (`MEE6`, `Arcane`, `Carl-bot`, `Koya`, `Zira`, `LFG`, `GamingNews`, `SteamDB`, `HypeBot`, `Invite+`, `APAR`, `Falcon™`, `RezaletBot`) and keep `Gamer Gear`, `Wick`, `Jockie Music`, `DISBOARD`, `Dank Memer`, `Apollo`.
5. **Expand AutoMod Rules:** Add Discord AutoMod rules for phishing/scam links and spam keywords alongside `Block Mention Spam`.
6. **Test Onboarding with a Non-Admin Account:** Walk through Welcome → Rules → Verification → Control Center → `/lfg` → Ticket creation using a regular member account.
7. **Persistent SQLite Volume & Backups:** Verify the host mounts a persistent volume for `verification.db` and schedule automated backups.

## Medium Priority
8. **Centralize Hardcoded IDs:** Move channel and role IDs in `discord-gaming-verification/src/index.js` into a single `config.js` module.
9. **Improve Error Logging & Task Retries:** Replace silent `catch (_) {}` blocks with structured warnings and add timeouts/retries to RSS/API pollers.
10. **Untrack `dist/`:** Remove compiled `dist/` from Git and build via `npm run build` during deployment.

## Low / Future Priority
11. **Modularize `index.js`:** Split the 2,700-line `index.js` into `commands/`, `events/`, `automation/`, and `tickets/` modules.
12. **Scheduled Gaming Events & Tournaments:** Use Discord Native Events + `/lfg` for weekly community tournaments as the server grows toward 500–1,000+ members.
