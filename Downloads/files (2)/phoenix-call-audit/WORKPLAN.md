# WORKPLAN — Phoenix AI Call Audit prototype

> State file (dev-loop format). Read this before touching the project; update it before ending any session where work landed.
> Last updated: 2026-07-07 (created during context-layer audit; state reconstructed from FRD v1.6 + session memory)

## Now building

Nothing in flight. Prototype is at FRD **v1.6** parity, verified in-browser across all roles and drill levels (zero console errors at last check).

## Done (by milestone)

- **v1.4 base build**: Overview (S-01), Call Audits list (S-07), Call Review (S-09 flagship — attention-first scorecard, waveform, transcript, live PQS recompute), demoted "Task Analytics Feed (preview)" screen (not in nav, banner marks it as living in Phoenix natively). Editorial Finance DLS, tokens in `src/styles/tokens.css` (extended with score-band/fatal/waived tokens).
- **v1.5 drill-down**: role-aware Process → TL → Agent → Call home, `^` role switcher (bottom-left, demo), context-aware back, wired SVRM Scorecards / Queue Settings / Checklists, transcript speaker-filter pills, Ask Phoenix removed, Share→Download. Deterministic org data in `src/data/org.js` (seeded RNG).
- **v1.6 role-wise feedback pass**: hierarchy deepened to Process → **Cluster** → Team → Agent → Call; Δ-vs-previous-period replaces sparklines; bento category grid; sortable agent table at team level; From-To period selector (presentational on dummy data — flagged in code); Priorities panel ("Work on / Watch / Act") at every level; Leaderboard; QA Admin checklist creation; Platform Admin screen (RBAC/Usage/Audit Log). 8 roles total.

## Decisions (locked — do not re-litigate without checking the FRD)

- Module only **configures parameters + surfaces insights**; transcription/scoring runs in a separate existing AI stack.
- **PQS 0–100 integer**; color bands relative to each queue's pass threshold T (never fixed 80/60).
- **No task-altitude screen** in this module (rollup is an analytics feed to Phoenix's native task screen). No claim/lock, no re-audit revisions, no appeals, no compliance dashboard.
- Follow-up handling = single per-parameter "Relaxes on follow-up" tag; auditor corrections are the AI-training signal.
- Naming: **Ask Phoenix** (per-call scope; removed from prototype in v1.5) · **Audit Bench**.
- Full detail + rationale: memory `project-phoenix-ai-call-audit`, FRD §22–§23.

## Constraints

- FRD (`../Phoenix-AI-Call-Audit-Frontend-Requirements.md`) changed shape repeatedly — **always re-read the current FRD before trusting its structure**. Known quirk: §8+ screen specs carried v1.3 leftovers during the v1.4 pass; verify cleanup before citing.
- Dummy data only; no backend. Period selector is presentational.

## Run & login

- `launch.json` config **`phoenix-call-audit`** → `npm run dev -- --port 5183 --strictPort` (port 5183).
- No login — use the bottom-left `^` role switcher (8 personas). Demo scenario: task T-88213 (4 motor renewals, SVRM Ankit Verma), FRD §18 seed data.
