# WORKPLAN — Training Attendance Capture

> State file (dev-loop format). Read this before touching the project; update it before ending any session where work landed.
> Last updated: 2026-07-07 (created during context-layer audit)

## Now building

Nothing — **dormant since 2 Jun 2026**, built through developer handover. If resuming, first re-verify the app still runs (`npm run dev`) and check `BUILDER_HANDOFF.md` / `DEPLOYMENT.md` for what was handed off.

## Done

- Full build per `ATTENDANCE_CAPTURE_PLAN.md` v3 (2026-05-29): sessions across Online/Offline/EC/Hybrid formats, rotating-QR check-in (20s refresh, 35s TTL), 6-digit codes, device-conflict + geofence anti-gaming, trainer overrides with audit log, compliance reporting, absenteeism view.
- Handover kit exists: `BUILDER_HANDOFF.md`, `DEPLOYMENT.md`, `README.md`, `READMEDEV.md`, test-case table (plan §19).

## Decisions (locked)

- **Self-sufficient auth boundary**: main portal issues a signed JWT; this app validates with a public key, JIT-provisions users, then runs fully self-contained (no main-system API calls). Dev work uses a hardcoded login bypass — clearly marked in READMEDEV as the thing the dev team replaces.
- Not related to the shelved incentive TMS (`Archive/TMS/`) — separate DB and data model.
- Out of scope (plan §20): native app, push notifications, meeting embeds, calendar automation, biometrics, waitlists.

## Constraints

- DevOps owns GCP/keys; no personal-email accounts; Neon Postgres + Vercel deployment.
- Next.js version in this repo has breaking changes vs. training data — read `node_modules/next/dist/docs/` guides before writing code (see AGENTS.md).

## Run & login

- `launch.json` config **`attendance-app`** → `npm run dev` (port 3000).
- Dev login: hardcoded bypass (see READMEDEV.md for credentials per role).
