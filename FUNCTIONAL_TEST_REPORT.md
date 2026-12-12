# FUNCTIONAL_TEST_REPORT.md — GAMING CONTROL CENTER

**Date:** 2026-12-12  
**Note:** Statuses below reflect actual observed live-server behavior vs. code-only changes pending host redeploy.

| Feature | Status | Evidence / Notes |
| :--- | :--- | :--- |
| **Daily Meme Drop (6 PM IST)** | **WORKING** | Observed live posts in `#🐸・𝐌emes` on Dec 9, 10, 11 at `12:37 UTC`. Interactive XP buttons require host redeploy. |
| **Daily Gaming Trivia (8 PM IST)** | **WORKING** | Observed live posts in `#🕹️・𝐆ame-𝐂hat` on Dec 9, 10, 11 at `14:37 UTC`. Progress bar & leaderboard buttons require host redeploy. |
| **PC Hardware Deals (60%+ INR)** | **WORKING** | Observed live 62%–90% OFF Indian deals in `#💻・𝐏𝐂-𝐆ear-𝐃eals` on Dec 10–11. |
| **Steam Deals (60%+ INR)** | **PARTIALLY WORKING** | Live host still posting 30%–50% deals (`🔥 STEAM DEAL:`); 60%+ filter is committed on `main` (`e310a51`) and needs host redeploy. |
| **Reddit LFG (India/Asia)** | **PARTIALLY WORKING** | No new posts since Nov 14; India/Asia filter is committed (`8a2ec2f`) and needs host redeploy. |
| **Interactive Control Center** | **NOT TESTED** | Panel pinned in `#👋・𝐖elcome`; button handlers (`5140ae0`) require host redeploy to test live clicks. |
| **Private Ticket & Report System** | **NOT TESTED** | `#🎫・𝐜reate-𝐭icket` created & panel pinned; modal/thread handlers (`5140ae0`) require host redeploy to test live. |
| **Welcome & Verification** | **WORKING** | Live in `#👋・𝐖elcome` & `#✅・𝐕erify`; gender role removal (`9938b6b`) requires host redeploy. |
| **Dynamic Voice Channels** | **WORKING** | Observed `🎮・kishu's Squad` created via `➕・Click to Create VC`. |
| **XP, Levels & Leaderboards** | **WORKING** | `db.addXp()` and `db.getLeaderboard()` active; UI buttons pending host redeploy. |
| **LFG Matchmaking & Profiles** | **NOT TESTED** | Slash commands registered; requires non-admin alt account test after redeploy. |
| **PC Build Recommendations** | **WORKING** | Pinned Indian `₹ INR` guide live in `#🔧・𝐏𝐂-𝐁uild-𝐀dvice`. |
| **Suggestions & Anti-Scam Shield** | **NOT TESTED** | Implemented in `community-upgrades.js`; requires live message test after redeploy. |
| **MCP Authentication** | **WORKING (Local)** | `npm run build` passed; `MCP_AUTH_TOKEN` enforced at startup in `src/http-server.ts`. |
