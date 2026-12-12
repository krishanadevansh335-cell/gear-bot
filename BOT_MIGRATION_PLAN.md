# BOT_REMOVAL_PLAN.md — GAMING CONTROL CENTER

**Goal:** Reduce from 20 bots to **6–7** (`Gamer Gear`, `Wick`, `Jockie Music`, `DISBOARD`, `Apollo`, `Dank Memer`, `Xenon` on-demand).

## Pre-Removal Verification
1. Redeploy `Gamer Gear` from `main` and verify `/rank`, `/leaderboard`, `/lfg`, `#🎁・𝐆ame-𝐔pdates`, `#🎫・𝐜reate-𝐭icket`, and Control Center buttons.
2. Run a full server backup with `Xenon`.

## Phased Removal (Requires Admin Approval)
* **Phase A (High-Risk Admin Bots):** Kick `APAR`, `Falcon™`, `HypeBot`, `Invite+`, `LFG` (all hold `Administrator` and are unused/redundant).
* **Phase B (Redundant Utility Bots):** Kick `MEE6`, `Arcane`, `Carl-bot`, `Koya`, `Zira`, `GamingNews`, `SteamDB`, `RezaletBot`.

## Rollback
Re-invite any removed bot from the Discord App Directory; Gamer Gear's SQLite data is unaffected.
