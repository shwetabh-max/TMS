# CLAUDE.md

Working folder for Shwetabh's Policybazaar product work. Independent projects — never assume they share code or data models.

## Active projects

| Path | What it is | How to run |
|---|---|---|
| `Attendance_Capture_Project/` | Training attendance app (sessions, check-in, rotating-QR, anti-gaming). Next.js + Postgres + Vercel. Built through handover; dormant since 2 Jun 2026 | launch config `attendance-app` (port 3000); see its WORKPLAN.md |
| `phoenix-call-audit/` | Phoenix AI Call Audit React prototype (Vite), Editorial Finance DLS, 8-role drill-down | launch config `phoenix-call-audit` (port 5183); see its WORKPLAN.md |
| `Phoenix-AI-Call-Audit-Frontend-Requirements.md` | FRD for phoenix-call-audit — **v1.6** (role-aware Process→Cluster→Team→Agent→Call drill-down, 8 roles, PQS 0-100). Changed shape many times; always re-read before trusting structure | reference doc |
| `partner-brand-engine-PRD.md` | PB Partners agent brand-pages SEO product — **PRD v1.2** (F7 Content Engine, F8 Launch Journey) | reference doc |
| `partner-brand-engine-demo/` | Interactive 10-screen mobile demo of the Brand Engine (Vite + React, editorial-finance DLS) | launch config `brand-engine-demo` (port 5191); see its WORKPLAN.md |
| `zomato-design/` | **v2, installed to `~/.claude/skills/zomato-design`** — consumer-app design language: real Sushi tokens (from Zomato's compose-sushi repo), blue-budget rule, own signatures (navy ink, gold ticks, no tapering headers), witty-voice system with tone dial. Edit here, then re-copy to `~/.claude/skills/` | edit as files; benchmark via `zomato-design-workspace/` |
| `zomato-design-workspace/` | Eval harness + benchmark runs for the zomato-design skill (with/without-skill comparisons, grading) | see `iteration-1/benchmark.md`; previews via launch configs `claim-tracker-preview` / `renewal-notifications-preview` |
| `deckwork/` | Python scripts that generate PPTX decks (`build_*.py`) | `python3 <script>.py` |

Dev servers: prefer the named configs in `.claude/launch.json` — ports are pinned there.

## Archived (do not resume without asking)

- **`Archive/TMS/`** — the Target & Incentive Management System (cohorts, KPIs, targets, incentives). **Shelved July 2026.** Contains the last complete project (`TMS_Complete_Project/`, was deployed to Vercel, repo https://github.com/shwetabh-max/TMS), the final single-file prototype (`TMS_prototype_final_2026-05-23.html`), and all docs (PRD, test cases, requirements synthesis, training deck) under `docs/`. Older copies/zips were discarded. If Shwetabh mentions "TMS", "cohorts", "targets" or "incentives", confirm whether he really wants to revive this before touching it.

## Brand assets

Real PBpartners logos live at `~/.claude/skills/master-design/assets/brand/` (`pbpartners-logo.svg` full lockup, `pbpartners-icon.svg` round mark). **Never generate a placeholder logo** — copy the real SVG into the project. Brand colors: `#0065FF` (bright blue), `#0D2D55` (navy).

## State files (read first, keep current)

Every active app project keeps a `WORKPLAN.md` in its root — sections: **Now building · Done (by batch) · Decisions (locked) · Constraints · Run & login** (dev-loop skill format). Rules:

1. **On starting work in a project, read its WORKPLAN.md before anything else** — it is the source of truth for current state; on "continue", resume from it silently.
2. **Before ending any session where work landed**, update in the same turn without being asked: the project's WORKPLAN.md, the table above if a version/status changed, and any memory index line quoting the old version.
3. A new top-level folder here gets a row in the table above the session it's created.

## Definition of done for builds

Product-grade builds (not throwaway mocks) end **verified + deployed + confessed**: exercised with realistic data at scale, validators run (Lighthouse / structured-data / role smoke flows) and failures fixed, live URL delivered, and a closing list of everything cut/stubbed/deferred with reasons. See `~/.claude/CLAUDE.md` for the full standard.

## Conventions

- Shwetabh is a product manager, not a full-time engineer: explain trade-offs in plain language, verify UI changes in the browser and show proof (screenshot) rather than asking him to check.
- Prefer comprehensive upfront analysis over iterative discovery — surface all issues found, not just the first one.
- Any UI/design work: the `master-design` skill applies (it contains the brand-asset rules).
- **Design-system routing:** consumer-facing / B2C / delight-first surfaces (customer apps, agent public pages, trackers, offers feeds, notification copy) → `zomato-design` skill. Dense internal B2B dashboards → `editorial-finance-design` / `policybazaar-for-business-design`. Hybrid surfaces: zomato-design governs look & voice, the DLS governs data-density patterns.
- **Blue discipline (all design work):** never drown a screen in `#0065FF` — one primary action + small functional accents per screen; navy `#0D2D55` is the ink for headlines and hero numbers. Full rule: "blue budget" in the zomato-design skill.
- Never keep duplicate copies of a project folder; if a snapshot is needed, put it in `Archive/`.
