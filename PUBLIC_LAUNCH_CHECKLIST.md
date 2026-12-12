# PUBLIC_LAUNCH_CHECKLIST.md — GAMING CONTROL CENTER

## 1. Recommended Server Description
> Welcome to **GAMING CONTROL CENTER** — India's curated gaming & PC hardware hub. Find squads with `/lfg`, jump into instant voice rooms, track 60%+ Steam INR & PC gear deals, level up with daily trivia & memes, and build your rig with real Indian street pricing.

## 2. Launch Readiness Checklist
- [x] Fix branding in Gamer Gear source code (`GAMING SHAMING` → `GAMING CONTROL CENTER`)
- [x] Enforce mandatory `MCP_AUTH_TOKEN` in `src/http-server.ts`
- [x] Keep gender private & remove unused `Male` role
- [x] Add interactive Control Center (`#👋・𝐖elcome`) and Private Tickets (`#🎫・𝐜reate-𝐭icket`)
- [ ] Redeploy hosted bot from `main`
- [ ] Enable **Require 2FA for Moderator Actions** & **Raid Protection Alerts**
- [ ] Configure Discord Native Onboarding prompts & default channels (currently `0` prompts)
- [ ] Remove 13 redundant bots (after testing Gamer Gear replacements)
- [ ] Archive/merge unused genre categories (keep Dynamic VC + `/lfg` active)
- [ ] Test full member flow with a non-admin alt account

## 3. Growth Milestones
* **100 Members (Public Invite Launch):** Bump on DISBOARD, run weekly `/lfg` squad nights, keep chat concentrated in `#💬・𝐆eneral-𝐂hat` and `#🕹️・𝐆ame-𝐂hat`.
* **500 Members:** Add scheduled weekend tournaments via Apollo/Native Events and expand AutoMod keyword filters.
* **1,000+ Members (Official Discord Discovery):** Requires 1,000+ members, 8+ weeks server age, active community engagement, and 2FA moderation enabled.
