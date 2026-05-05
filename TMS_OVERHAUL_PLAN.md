# TMS Platform — Overhaul Plan

**Date:** May 5, 2026
**Scope:** 14 items from user review + PRD alignment (Modules 1–9)
**Constraint:** No changes to existing design language (CSS tokens, card/table styling, color palette, typography)

---

## Current State

- 28 screens in a single-file HTML SPA (455 KB)
- 5-section nav: OVERVIEW, GOVERNANCE, EXECUTION, VISIBILITY, SYSTEM
- Single login → role dropdown (Super Admin / HR Admin / BU Admin / Manager / RM)
- Navigation is identical for all roles — no role-based filtering active
- Most screens are static layouts with demo data, minimal interactivity

---

## Foundational Decisions (read before items)

### A. Role–Access Model: Who Requests, Who Approves, Who Views

The PRD defines four admin-side roles. The confusion arises because "view access" was listed alongside "full access" without clarifying who initiates changes. Here is the definitive breakdown based on PRD intent:

| | SUPER_ADMIN | BU_ADMIN | HR_ADMIN | MANAGER |
|---|---|---|---|---|
| **Identity** | Platform owner, final authority | Business unit head, owns target design | HR ops, owns employee data | Team lead, owns team ratings |
| **Can create/edit** | Everything | Targets, cohorts, rules, KPIs, insurer, deals, derivations, weights, calc engine | Employee data, cohort uploads | Manager ratings for own team |
| **Can approve** | Parameter requests, KPI requests, rating submissions | Nothing (requester, not approver) | Nothing | Nothing |
| **Can request** | N/A (doesn't need to — has direct access) | New parameters, new KPIs | New parameters | Nothing |
| **View-only access** | N/A | N/A | Governance screens (rules, KPIs, bands, etc.), Performance, T2A | Performance (team), Projections (team), T2A (span) |

**Key principle:** BU_ADMIN is the primary **author** of business configuration (targets, rules, KPIs, deals, derivations). SUPER_ADMIN is the **approver** for net-new structural changes (new parameters, new KPIs). HR_ADMIN is the **author** of employee data and has read-only access to everything else. MANAGER only submits ratings and views team data.

This means:

- **Rule Editor, Derivation Rules, Insurer Master, Special Deal Rules, Scoring Bands:**
  BU_ADMIN creates/edits, SUPER_ADMIN creates/edits, HR_ADMIN views only.
  No approval workflow needed — these are direct CRUD screens.

- **Parameters:**
  BU_ADMIN and HR_ADMIN can **request** new parameters.
  SUPER_ADMIN **approves** (structural change to cohort definition).

- **KPI Catalog:**
  BU_ADMIN can **request** new KPIs.
  SUPER_ADMIN **approves** (structural change to target framework).

- **Manager Ratings:**
  MANAGER **submits** ratings for direct reports.
  BU_ADMIN **reviews and approves** submissions.
  SUPER_ADMIN has full visibility.

---

### B. Standardized Modal/Panel Pattern

**Current state (inconsistent):** The codebase uses 3 different patterns arbitrarily:
1. **Center modal** — fixed overlay + centered white card (`add-kpi-modal`, `add-user-modal`, `generic-add-modal`, etc.)
2. **Right slide panel** — fixed overlay + right-aligned panel (`emp-detail-panel`)
3. **Inline expand** — div that pushes page content down (`upload-panel`, `create-band-panel`)

**Standardized to 2 patterns:**

| Pattern | Name | When to use | Visual |
|---|---|---|---|
| **Center Modal** | `tms-modal` | Short forms, confirmations, single-action dialogs (add rule, add insurer, approve/reject, confirm delete) | Fixed overlay `rgba(0,0,0,0.5)`, centered white card `max-width:520px`, `border-radius:14px`, `padding:28px`, X close button top-right |
| **Right Drawer** | `tms-drawer` | Detail views, multi-tab panels, extended forms that need context from the main screen (rules panel, employee detail, rating detail, bulk upload preview) | Fixed overlay `rgba(0,0,0,0.4)`, white panel `width:560px` slides from right, header bar with title + close, scrollable body, sticky footer with actions |

**Eliminated:** Inline expand (pushes content down, breaks scroll position, inconsistent with the rest). All existing inline expands (`upload-panel`, `create-band-panel`) will be converted to center modals or right drawers depending on content size.

**Implementation:** Add two reusable CSS classes (`.tms-modal`, `.tms-drawer`) to the existing `<style>` block. Refactor existing modals to use these classes instead of inline styles. All new modals/panels follow these two patterns.

**Toast notifications** stay unchanged — `showNotif()` with the existing slide-in-from-right animation.

**Confirm dialogs** stay as native `confirm()` calls for destructive actions (delete, close period, deactivate) — these are intentionally jarring.

---

## Item-by-Item Plan

### 1. Fix Left Navigation — Role-Based Filtering

**Problem:** Every role sees all 28 nav items.

**Solution:**

Add `data-roles` attribute to each `.nav-item`. On login, filter based on role.

| Nav Item | SUPER_ADMIN | BU_ADMIN | HR_ADMIN | MANAGER | RM |
|---|---|---|---|---|---|
| **OVERVIEW** | | | | | |
| Dashboard | Y | Y | Y | Y | — |
| **GOVERNANCE** | | | | | |
| Cohorts | Y | Y (edit) | Y (upload) | — | — |
| Target Plans | Y | Y (edit) | — | — | — |
| Target Floating | Y | Y | — | — | — |
| Employees | Y | own BU | Y (upload) | — | — |
| Parameters | Y (approve) | Y (request) | Y (request) | — | — |
| KPI Catalog | Y (approve) | Y (request) | — | — | — |
| Scoring Bands | Y | Y (edit) | view | — | — |
| Rule Editor | Y | Y (edit) | view | — | — |
| Derivation Rules | Y | Y (edit) | view | — | — |
| Insurer Master | Y | Y (edit) | view | — | — |
| Vehicle Classes | Y | Y (edit) | view | — | — |
| Special Deal Rules | Y | Y (edit) | view | — | — |
| **EXECUTION** | | | | | |
| Calc Engine | Y | Y | — | — | — |
| Calc Failures | Y | Y | — | — | — |
| Performance View | Y | Y | view | team view | — |
| Projections | Y | Y | — | team view | — |
| Projection Config | Y | Y | — | — | — |
| Manager Ratings | Y | Y (approve) | — | submit | — |
| **VISIBILITY** | | | | | |
| T2A Navigator | Y | Y | view | span | — |
| Peer Comparison | Y | Y | — | — | — |
| Goal Seek | Y | — | — | — | — |
| **SYSTEM** | | | | | |
| User Management | Y | — | — | — | — |
| Period Management | Y | — | — | — | — |
| Audit Log | Y | — | — | — | — |
| Security Config | Y | — | — | — | — |

**RM gets a separate dedicated layout** (see Item 10). No sidebar nav for RM.

**Removed from nav:**
- "Employee View (RM)" — redundant, RM has own layout (Item 14)
- "Set Weights" — absorbed into Target Plans (Item 7)

**Implementation:**
- Add `data-roles="SUPER_ADMIN,BU_ADMIN,HR_ADMIN"` etc. to each `.nav-item`
- In `doLogin()`: if RM → show `#rm-layout`, hide `#admin-layout`. Otherwise iterate `.nav-item` elements, hide those not matching role.
- Hide section headers (GOVERNANCE, EXECUTION, etc.) if all children are hidden
- Remove duplicate nav items (lines 428–444 are remnants)
- For "view" access roles: same screen loads but edit/create buttons are hidden via `data-edit-roles`

---

### 2. Target Plans Screen — Rules/Edit Flow + Filter Chips

**Problem:** Active | Draft | Archived chips don't filter. No rules/edit workflow.

**Who does what:**
- BU_ADMIN: creates plans, edits drafts, configures rules, activates
- SUPER_ADMIN: same + can archive
- HR_ADMIN: no access to this screen

**Filter Chips:**
- Wire existing buttons (All / Active / Draft / Archived) to filter table rows
- On chip click: iterate `<tr>` rows, match status badge text, show/hide
- Highlight active chip with filled style, others get outlined style

**Rules Flow (Right Drawer — `tms-drawer`):**
- Triggered by "Rules" action button on each plan row
- Drawer title: "Target Configuration — {Plan ID}"
- Five tabs matching PRD §2.1.2 sequence:
  1. **Gate Criteria** — table: KPI, scope, operator, threshold, exclusion, active toggle
  2. **Caps & Limits** — table: KPI, component, cap type (% / absolute), cap value, active toggle
  3. **Boosters** — table: KPI, component, multiplier, gate dependency
  4. **Scoring Bands** — table: min %, max %, score
  5. **Weights** — KPI weight sliders (moved from standalone Set Weights screen)
- "Add" button per tab → **Center Modal** (`tms-modal`) with form fields per rule type
- Edit (pencil icon) → same modal pre-populated
- Delete → `confirm()` dialog → remove row
- Drawer footer: "Save Changes" / "Cancel"

**Edit Flow:**
- Draft plans: "Edit" button enables inline editing of plan fields
- "Save" → toast notification
- "Activate" → `confirm()` → badge changes to Active

---

### 3. Target Floating Workflow

**Problem:** Screen exists but is mostly static.

**Who does what:**
- BU_ADMIN: selects cohort, distributes targets, exports
- SUPER_ADMIN: same

**Workflow per PRD §2.3:**

**Step 1: Cohort Selection Panel**
- Dropdown: Select active cohort (only approved + targets defined)
- Auto-populate: Start Date, End Date (read-only), Business Unit, Cohort Name
- On selection: refresh downstream employee table

**Step 2: Employee Target Table**
- Columns: Employee Name, Employee ID, IRM Code, Designation, Zone, Cohort Target, Proration %, Adjusted Target, Status (Pending / Floated / Acknowledged)
- Proration: based on joining date and active days in period
- Inline edit on Adjusted Target (for manual overrides)

**Step 3: Distribution Actions**
- "Distribute All" → applies proration, sets status to Floated
- "Recalculate" → re-runs proration
- "Export Goal Sheets" → download toast
- "Send Notifications" → toast with count

**Step 4: Summary Tiles**
- Total Cohort Target | Distributed | FME Count | Variance | Notifications Sent

---

### 4. Parameters — Request & Approval Workflow

**Problem:** No role separation between requesting and approving.

**Who does what:**
- **Requesters:** BU_ADMIN and HR_ADMIN — can see live parameters, can submit a request for a new parameter
- **Approver:** SUPER_ADMIN only — sees pending requests queue, approves or rejects

**Requester View (BU_ADMIN, HR_ADMIN):**
- Tab 1: "Live Parameters" — read-only table of current parameters
- Tab 2: "My Requests" — table of own submitted requests with status (Pending / Approved / Rejected)
- "Request New Parameter" button → **Center Modal** (`tms-modal`):
  - Parameter Name, Data Type, Acceptable Values, Justification textarea
  - Submit → creates request as "Pending Approval", toast: "Request submitted"

**Approver View (SUPER_ADMIN):**
- Tab 1: "Live Parameters" — full CRUD (can add directly without request flow)
- Tab 2: "Pending Requests" with badge count
  - Table: Parameter Name, Requested By, Role, Date, Justification, Actions
  - "Approve" → **Center Modal** with optional comment → parameter goes live, requester notified
  - "Reject" → **Center Modal** with mandatory reason → requester notified

**Separation enforced:** The "Request" button only appears for BU_ADMIN/HR_ADMIN. The "Pending Requests" tab only appears for SUPER_ADMIN. SUPER_ADMIN's direct "Add Parameter" bypasses the request queue.

---

### 5. KPI Catalog — Request & Approval Workflow

**Problem:** Same gap as Parameters.

**Who does what:**
- **Requester:** BU_ADMIN — business owns KPI definitions, submits new KPI proposals
- **Approver:** SUPER_ADMIN — approves structural additions to the KPI framework

(HR_ADMIN has no access to KPI Catalog per nav matrix.)

**Requester View (BU_ADMIN):**
- KPI list (can view all, can edit descriptions of existing)
- "Request New KPI" → **Center Modal** (`tms-modal`):
  - KPI Code, KPI Name, Category (Revenue / Activity / Quality), Measurement Unit, Description
  - Submit → "Pending Approval"

**Approver View (SUPER_ADMIN):**
- Full CRUD on existing KPIs
- "Pending KPI Requests" tab with badge
- Approve / Reject with comment (same modal pattern as Parameters)
- Approved KPIs appear in catalog and become selectable in Target Plan configuration

---

### 6. Build Workflows for Rule Editor, Derivation Rules, Insurer Master, Special Deal Rules

**Problem:** These screens show data tables but lack CRUD workflows.

**Who does what (all four screens share the same model):**
- **BU_ADMIN:** Full CRUD — creates, edits, deletes rules. This is the primary author.
- **SUPER_ADMIN:** Full CRUD — same access as BU_ADMIN.
- **HR_ADMIN:** View only — sees the same tables but all edit buttons, add buttons, delete buttons, and toggles are hidden.
- No approval workflow — these are operational configuration screens, not structural changes.

#### 6a. Rule Editor

Per PRD boundary conditions (§3.3): gates, caps, boosters, and scoring bands per KPI per sub-cohort.

**Workflow:**
- Filter bar: Sub-Cohort dropdown → KPI dropdown → Rule Type tabs (Gate / Cap / Booster / Band)
- Table shows matching rules with type-specific columns
- "Add Rule" → **Center Modal** (`tms-modal`) with fields from PRD schema:
  - Gate: scope, entity field, operator, threshold, exclusion flag, active
  - Cap: component, cap type (% / absolute), cap value, base component, active
  - Booster: component, multiplier, gate dependency, active
  - Band: min achievement %, max achievement %, score
- Edit (pencil icon) → same **Center Modal** pre-populated
- Delete → `confirm()` → remove row, toast confirmation
- "Save Changes" → toast: "Rules saved for {Sub-Cohort} / {KPI}"
- HR_ADMIN: filter bar works, table is visible, but Add/Edit/Delete buttons hidden

#### 6b. Derivation Rules

**Workflow:**
- Two tabs: "Prime/Growth Rules" and "Tier Rules" (existing structure)
- "Add Rule" → **Center Modal** (`tms-modal`):
  - Priority (auto-incremented), Zone, Segment, City Tier, Derived Value
- Edit row → same **Center Modal** pre-populated
- Delete → `confirm()` → remove row
- Priority reorder: up/down arrow buttons on each row
- "Save Order" button → toast
- HR_ADMIN: view only, no action buttons

#### 6c. Insurer Master

**Workflow:**
- Table: Insurer Code, Insurer Name, Category (Strategic Private / Non-Strategic / PSU), Booster Multiplier, Active toggle
- "Add Insurer" → **Center Modal** (`tms-modal`)
- Edit → same modal pre-populated
- Active/Inactive toggle → inline, toast confirmation
- "Bulk Import" → **Right Drawer** (`tms-drawer`): file picker → validation summary → preview table → Confirm Import
- HR_ADMIN: view only, no action buttons or toggles

#### 6d. Special Deal Rules

**Workflow:**
- Table: UTM Field, Pattern, Match Type, Active (existing structure)
- "Add Rule" → **Center Modal** (`tms-modal`): field dropdown, pattern input, match type, active checkbox
- Edit → same modal pre-populated
- Delete → `confirm()`
- "Test Rule" button (existing `testSpecialDeal()` stays) — available to all roles including HR_ADMIN (read-only testing)
- HR_ADMIN: view only, no Add/Edit/Delete

---

### 7. Set Weights Placement

**Problem:** Set Weights is oddly placed as standalone nav item.

**Per PRD Module 1 §2.1.2.b:** Weights allocation is a step within Target Plan configuration.

**Solution:**
- Remove "Set Weights" from sidebar navigation
- Integrate as the 5th tab ("Weights") in the Target Plans rules **Right Drawer** (see Item 2)
- When editing a Target Plan:
  - "Configure in UI" → weight sliders (existing `sw-kpi-rows` widget)
  - "Configure in Excel" → download template, re-upload via **Center Modal**
- Weight validation: sum must = 100% per cohort before plan can be activated
- The `screen-set-weights` HTML gets repurposed as tab content inside the drawer

---

### 8. Calc Engine — Employee ID Field + Cohort Scope

**Problem:** No field to enter a specific Employee ID. No option to run for a selected cohort.

**Who does what:**
- BU_ADMIN, SUPER_ADMIN: full access to run calculations
- All others: no access

**Solution:**

Modify the existing Scope dropdown to have 3 options:

**Scope = "Specific Employee ID":**
- Show text input with placeholder "Enter Employee ID (e.g., EMP-10042)"
- Validate format
- Run → full step-by-step computation log (existing behavior)

**Scope = "Select Cohort":**
- Show Cohort dropdown (active cohorts)
- On selection: preview text "{N} employees in this cohort"
- Run → summary table (Employee ID, KPI Scores, Final Score, Status)
- Click any row → **Right Drawer** (`tms-drawer`) with full computation log for that employee

**Scope = "All Employees":**
- Existing behavior (processes all)

---

### 9. Manager Ratings Workflow

**Problem:** Manager Ratings screen lacks interactive workflow.

**Who does what:**
- **MANAGER:** Submits ratings for direct report RMs. Cannot see other managers' submissions.
- **BU_ADMIN:** Reviews and approves submitted ratings. Can send back for revision.
- **SUPER_ADMIN:** Full visibility + export.

**MANAGER View:**
- Table: RM Name, RM Code, Zone, Current Period, Rating (1–10 number input), Comments (text input)
- Pre-populated with manager's direct reports only
- "Submit All Ratings" → `confirm()` → status changes to "Submitted", inputs become read-only
- Cannot edit after submission unless BU_ADMIN sends back
- Status badges: Draft / Submitted / Approved / Sent Back

**BU_ADMIN View:**
- Overview table: Manager Name, Team Size, Submitted (X/Y), Status
- Click manager row → **Right Drawer** (`tms-drawer`) showing their submitted ratings
- Actions in drawer footer: "Approve All" / "Send Back" (with **Center Modal** for reason)
- Approved ratings feed into Module 2 calculation engine

**SUPER_ADMIN View:**
- Same as BU_ADMIN + Export button + period-level summary tiles
- Can override individual ratings if needed

---

### 10. RM Screens — Separate Dedicated Login & View

**Problem:** RM consumption screens (Performance, Projections, Goal Seek, Peer Comparison) are nested inside admin layout. RM should have a dedicated experience.

**Per PRD:**
- Module 2: RM sees own KPI achievement — "Where am I now?"
- Module 3: RM sees projected achievement — "Where will I reach?"
- Module 4: RM simulates effort increase — "What if I do better?"
- Module 5: RM compares vs peers — "How am I vs others?"
- Module 9: RM reports issues

**Solution:**

**Separate RM Layout (`#rm-layout`):**
- When RM role selected at login → hide `#admin-layout`, show `#rm-layout`
- Full-screen desktop layout (not phone frame)
- Top header: RM name, zone, role, period, logout
- Horizontal tab bar (not sidebar):
  - **Home** — KPI summary tiles (4 KPI cards with target, achievement, T2A %)
  - **Performance** — Module 2: own KPIs, achievement %, banding, computation log
  - **Projections** — Module 3: where will I reach, method used (Own T2A / Cohort / Linear), confidence indicator
  - **Goal Seek** — Module 4: both modes (see Item 13 for full spec, RM version)
  - **Peers** — Module 5: peer comparison within own cohort only
  - **Help** — Module 9: report issue form (category, description, screenshot upload)

**Data isolation:** Every RM screen shows ONLY the logged-in RM's data. The RM cannot navigate to other RMs' data, switch hierarchy, or access admin screens.

**Reuse:** RM screens reuse the same card/table/badge design language from admin screens but are independent HTML sections (not shared divs).

---

### 11. T2A Navigator Workflow

**Problem:** Filters don't work, no drill-down interaction.

**Who does what:**
- SUPER_ADMIN, BU_ADMIN: full access, all hierarchy
- HR_ADMIN: view only, all hierarchy
- MANAGER: own span of control only

**Global Filters (wire up):**
- Time Filter: Monthly / Quarterly / YTD / MTD / LMTD — updates all data views
- Hierarchy Filter: PAN India → Zone → Area → ASM → RM — drill-down on row click
- Geography Filter: Territory / State / City Tier dropdown
- On any filter change: re-render all sections below

**KPI Achievement Trend (PRD §5.2):**
- Line chart (CSS/SVG based) showing performance over time for selected level
- Performance bracket selector: 80% / 100% / 120% buttons
- On selection: show "% of employees above threshold"

**Partner Funnel View (PRD §5.3):**
- Funnel bars: Recruited → Activated → Active → Productive
- Conversion ratios between stages
- Click any stage → **Right Drawer** (`tms-drawer`) with partner/employee list at that stage

**Hierarchical Performance View (PRD §5.4):**
- Expandable table: NSH → Zone Head → Area Head → ASM → RM
- Each row: Name, Target, Achievement, T2A %, Active Partners
- Click row → expands to show next level (drill-down)
- Rollup formula: Leader T2A = Sum(RM achievements) / Sum(RM targets)
- Hover on T2A cell → tooltip showing aggregation math

---

### 12. Peer Comparison Workflow

**Problem:** Screen lacks interactive comparison.

**Who does what:**
- SUPER_ADMIN, BU_ADMIN: compare any hierarchy level
- MANAGER: no access (PRD Module 5 §2: NSH, ZH, AH, ASM roles)

**Filters:**
- Hierarchy level selector: Zones / Area Heads / ASMs / RMs
- KPI selector: APE Achievement %, Recruitment, Activation, etc.
- Time period filter (same as T2A Navigator)

**Bar Chart:**
- Horizontal bars showing KPI achievement % per peer
- Dashed average line across all peers
- Color: above average = green bar, below = default blue bar
- Double-click peer → drill into their team (navigate T2A Navigator filtered to that peer)

**Table View:**
- Peer Name, Target, Achievement, T2A %, Rank
- Sortable columns (click header to sort)
- Current user's row highlighted with accent background

**Partner Funnel:**
- Mini funnel per peer (Recruited → Activated → Active → Productive)
- Side-by-side comparison of conversion ratios

---

### 13. Goal Seek Workflow

**Problem:** Needs full Module 4 workflow with both modes.

**Who does what:**
- SUPER_ADMIN: can run for any employee (admin simulation)
- RM: runs for self only (via RM layout, Item 10)

**Mode A: Input → Output ("What if I do better?")**

- Table pre-populated with Module 3 baseline projections
- Columns: KPI Name, Baseline Projection, Target, Baseline %, Effort Increase % (input, 0–50%), Revised Projection, Revised %, Revised Score
- Overall effort % input at top (applies to all, then override per-KPI)
- "Simulate" button:
  - Revised = Baseline × (1 + Effort %)
  - Re-apply scoring bands → revised KPI score
  - Compute revised weighted final score
- Output: side-by-side summary (Baseline Final Score vs Revised Final Score, delta)
- Band Threshold Alert: chip saying "You are X% from Band Y — Z% more effort to cross"
- Gate re-evaluation: if revised value crosses gate threshold, re-activate KPI with message

**Mode B: Output → Input / Goal Seek**

- Single input: Desired overall KPI score (e.g., 100%)
- "Calculate" button:
  - Back-calculate per-KPI achievement using PRD §4.2.2 formula:
    `X = T / [W₁ + W₂×(ProjY/ProjX) + W₃×(ProjZ/ProjX)]`
  - Convert achievement % to raw metric values
- Hard caps: APE ≤ ₹90L, Recruitment ≤ 20, Activation ≤ 20
- If cap breached: flag KPI, show gap message: "Score of {T}% is not achievable within KPI limits"
- Output table: KPI | Your Projection | Required | Additional Effort | Cap Status

**Toggle:** Two tabs at top of screen — "What If?" and "Goal Seek"

---

### 14. Remove Employee View

**Problem:** "Employee View (RM)" in VISIBILITY nav is redundant.

**Solution:**
- Remove the nav item (`navigate('rm-view')` at line 400)
- RM experience is now the dedicated RM layout (Item 10)
- Admin-side employee inspection stays via `emp-detail-panel` on the Employees screen
- The `screen-rm-view` div remains in HTML (no deletion) but is unreachable from nav

---

## Modal/Panel Standardization — Migration List

All existing modals/panels to be migrated to the two standard patterns:

| Current ID | Current Pattern | Migrate To | Reason |
|---|---|---|---|
| `cohort-wizard` | Center modal (ok) | `tms-modal` (wide variant) | Multi-step wizard, keep centered |
| `upload-panel` | Inline expand | `tms-modal` | Short upload form |
| `add-kpi-modal` | Center modal (ok) | `tms-modal` | Already correct pattern |
| `create-band-panel` | Inline expand | `tms-modal` | Short form, should not push content |
| `emp-detail-panel` | Right slide (ok) | `tms-drawer` | Already correct pattern |
| `add-rule-modal` | Center modal (ok) | `tms-modal` | Already correct |
| `add-rule-modal-real` | Center modal (ok) | `tms-modal` | Already correct |
| `generic-add-modal` | Center modal (ok) | `tms-modal` | Already correct |
| `add-user-modal` | Center modal (ok) | `tms-modal` | Already correct |
| `add-insurer-modal` | Center modal (ok) | `tms-modal` | Already correct |
| `kpi-edit-modal` | Center modal (ok) | `tms-modal` | Already correct |
| `request-param-modal` | Center modal (ok) | `tms-modal` | Already correct |
| `upload-excel-modal` | Center modal (ok) | `tms-modal` | Already correct |
| `weights-upload-modal` | Center modal (ok) | `tms-modal` | Already correct |
| `reactivate-modal` | Center modal (ok) | `tms-modal` | Already correct |
| `deactivate-modal` | Center modal (ok) | `tms-modal` | Already correct |
| `cf-resolve-modal` | Center modal (ok) | `tms-modal` | Already correct |
| `bulk-upload-cohorts-modal` | Center modal (ok) | `tms-modal` | Already correct |
| `bulk-upload-targets-modal` | Center modal (ok) | `tms-modal` | Already correct |

**Summary:** 2 inline expands need migration. 16 center modals just need class standardization. 1 right slide already matches drawer pattern.

**New modals/drawers to create:**
- Target Plans rules drawer (`tms-drawer`)
- Calc Engine per-employee log drawer (`tms-drawer`)
- Manager Ratings detail drawer (`tms-drawer`)
- T2A Navigator partner list drawer (`tms-drawer`)
- Insurer bulk import drawer (`tms-drawer`)
- Parameter request modal (`tms-modal`)
- Parameter approve/reject modal (`tms-modal`)
- KPI request modal (`tms-modal`)
- KPI approve/reject modal (`tms-modal`)

---

## Implementation Phases

### Phase A: Foundation — Modal Standard + Role Filtering (Items 1, 7, 14 + modal cleanup)
**Effort:** ~3 hours

1. Add `.tms-modal` and `.tms-drawer` CSS classes
2. Migrate 2 inline expands to center modals
3. Standardize class names on existing modals (no visual change — just consistent classes)
4. Add `data-roles` to all nav items
5. Write role-filtering logic in `doLogin()`
6. Add `data-edit-roles` to edit/add/delete buttons for view-only role enforcement
7. Remove Set Weights from nav, remove Employee View from nav
8. Clean up duplicate nav items (lines 428–444)

### Phase B: CRUD Workflows — Direct Edit Screens (Items 2, 6)
**Effort:** ~4 hours

1. Target Plans: filter chips + rules Right Drawer (5 tabs) + edit flow + activate
2. Rule Editor: CRUD with Center Modals per rule type
3. Derivation Rules: CRUD with Center Modal + priority reorder
4. Insurer Master: CRUD modal + bulk import Right Drawer
5. Special Deal Rules: CRUD modal + test

### Phase C: Request/Approval Workflows (Items 4, 5, 9)
**Effort:** ~3 hours

1. Parameters: requester tab (BU/HR) + approver tab (Super) + request/approve modals
2. KPI Catalog: requester tab (BU) + approver tab (Super) + request/approve modals
3. Manager Ratings: MANAGER submit flow + BU_ADMIN review drawer + approve/send-back

### Phase D: Target & Calc Workflows (Items 3, 8)
**Effort:** ~3 hours

1. Target Floating: cohort selection → employee table → distribute → export
2. Calc Engine: scope dropdown (Employee ID / Cohort / All) + conditional fields + log drawer

### Phase E: RM Dedicated Experience (Item 10)
**Effort:** ~4 hours

1. Build `#rm-layout` HTML structure with horizontal tab nav
2. Home screen: KPI summary tiles
3. Performance screen: own KPIs, achievement, banding
4. Projections screen: projected values, method indicator
5. Goal Seek screen: both modes (reuse Item 13 logic)
6. Peer Comparison screen: own cohort peers only
7. Help screen: issue report form
8. Wire `doLogin()` to show RM layout for RM role

### Phase F: Visibility & Simulation Workflows (Items 11, 12, 13)
**Effort:** ~4 hours

1. T2A Navigator: wire all 3 filter types + drill-down table + funnel interaction + drawer
2. Peer Comparison: bar chart + table + funnel + drill-down
3. Goal Seek: Mode A (Input→Output) + Mode B (Output→Input) with full PRD formula

---

## Total Estimated Effort: ~21 hours

---

## Design Language Preserved

All new elements will use:
- Existing CSS variables (`--primary: #003521`, `--accent: #4a5af9`, etc.)
- Existing card style (white bg, `border: 1px solid #e2e8f0`, `border-radius: 12px`)
- Existing table style (header row, alternating subtle bg)
- Existing button styles (`.btn-primary`, outlined buttons)
- Existing badge styles (`.badge-active`, `.badge-draft`, `.badge-archived`)
- Existing toast notification (`showNotif()`)
- Material Symbols Outlined icon set
- Inter/system font stack
- **Two standardized overlay patterns only:** `.tms-modal` (centered) and `.tms-drawer` (right slide)

No new CSS frameworks, no new color tokens, no layout changes to the shell.
