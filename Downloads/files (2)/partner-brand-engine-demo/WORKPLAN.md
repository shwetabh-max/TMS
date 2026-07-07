# WORKPLAN — Partner Brand Engine demo

> State file (dev-loop format). Read this before touching the project; update it before ending any session where work landed.
> Last updated: 2026-07-07 (created during context-layer audit; state reconstructed from PRD v1.2 + session memory)

## Now building

Nothing in flight. Demo is at **PRD v1.2** parity (10 interactive mobile screens). Next natural step (not started): production build — real page-generation pipeline, SEO plumbing (sitemaps, schema.org, hreflang), masked-lead flow, deployed. That is a "verified + deployed + confession list" build per the global definition of done.

## Done (by milestone)

- **v1.1**: 9-screen interactive mobile demo; review growth/drip engine (F2), updates feed (F3), AI intro 6-tone picker (F4), Brand Pulse partner analytics.
- **v1.2 (Brand Engine v2)**: redesigned on the **editorial-finance DLS** + PBpartners brand hues; added F7 Content Engine screens (plans-by-LOB, city pulse, claim stories, blog-syndication widget, transcript Q&A mining, insurer spotlight, AI weekly digest) and F8 Launch Journey (6-step onboarding + weekly rhythm). Now 10 screens.

## Decisions (locked — from the ideation round; do not reopen unprompted)

- Pages at **pbpartners.com/advisors/** (subdirectory); gated cohort indexing via completeness + uniqueness scores.
- **Soft performance data only** (club tier, experience, LOBs) — no policy-sold counts.
- **Hybrid masked lead flow** (virtual numbers, recorded calls, WA Business API); customer number never exposed.
- **Never publish door addresses** — locality + landmark only; calls-first, no walk-in encouragement.
- Multilingual AI-first, shipped as gated language cohorts. No head-term competition with policybazaar.com.
- Full list + rationale: memory `project-partner-brand-engine` and PRD §1–§4.

## Constraints

- The PBpartners app already has a basic "My Brand / My Website" surface — this product is its v2; reference screenshots in `~/Downloads/app-screens-extracted/`.
- Logos from `~/.claude/skills/master-design/assets/brand/` only.

## Run & login

- `launch.json` config **`brand-engine-demo`** → `npm run dev -- --port 5191 --strictPort` (port 5191).
- No login; mobile-viewport demo. PRD: `../partner-brand-engine-PRD.md` (v1.2).
