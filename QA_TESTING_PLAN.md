# TMS Platform — Comprehensive QA Testing Plan

## Testing Scope & Phases

### PHASE 1: FUNCTIONAL TESTING
**Objective:** Verify all core business logic and workflows execute correctly

#### 1.1 Authentication & Authorization
- [ ] Login with each role (SUPER_ADMIN, BU_ADMIN, HR_ADMIN, MANAGER)
- [ ] Role-based screen visibility enforcement
- [ ] Navigation between screens restricted by role
- [ ] Session persistence and logout

#### 1.2 Phase A: Role-Based Navigation
- [ ] Navigation menu appears for current user role
- [ ] Active navigation item highlighting works
- [ ] Screen switching (getElementById) functions correctly
- [ ] No cross-role screen leakage

#### 1.3 Phase B: CRUD Workflows
**Rule Editor**
- [ ] Create new rule with all fields
- [ ] Edit existing rule (verify fields update)
- [ ] Delete rule (verify removal from table)
- [ ] Form validation (required fields)

**Derivation Rules**
- [ ] Add derivation with formula
- [ ] Edit derivation parameters
- [ ] Delete derivation (verify removal)
- [ ] Formula calculation verification

**Insurer Master**
- [ ] Add new insurer
- [ ] Edit insurer details
- [ ] Delete insurer (verify removal)
- [ ] Insurer list updates correctly

**Special Deal Rules**
- [ ] Create special deal rule
- [ ] Apply rules to deals
- [ ] Verify rule conditions

#### 1.4 Phase C: Approval Workflows
**Parameters**
- [ ] Submit parameter request (validates required fields)
- [ ] Parameter appears in "My Requests" with correct status
- [ ] Approve parameter request
- [ ] Reject parameter request (with reason)
- [ ] Pending parameters move to approved on approval
- [ ] Status badges update correctly (Pending → Active, Draft, Archived)

**KPI Catalog**
- [ ] Submit KPI request with all fields
- [ ] KPI appears with Pending status
- [ ] Approve KPI (status → Active)
- [ ] Reject KPI (row removed)
- [ ] Color tokens map correctly to family

**Manager Ratings**
- [ ] MANAGER can submit ratings (1-10)
- [ ] Submit disables all inputs and shows Submitted badge
- [ ] BU_ADMIN/SUPER_ADMIN can see pending ratings
- [ ] Approve ratings (move to approved list)
- [ ] Send back for revision (with reason)

#### 1.5 Phase D: Target Floating & Calc Engine
- [ ] Target calculations execute correctly
- [ ] Floating logic applies as expected
- [ ] Calculator engine produces accurate results

#### 1.6 Phase E: RM Dedicated Experience
- [ ] RM view displays correctly per role
- [ ] RM-specific data shown appropriately
- [ ] RM action buttons function correctly

#### 1.7 Phase F: Goal Seek Workflows
**Input-to-Output Mode**
- [ ] Input hypothetical KPI values
- [ ] Score calculation: (actual/target)*100 for each KPI
- [ ] Weighted scoring: 40% APE + 25% Partners + 25% Activation + 10% Rating
- [ ] Band mapping displays correct label (Band 1-6)
- [ ] Result displays in gs-result-panel

**Output-to-Input Mode (Reverse)**
- [ ] Input target score
- [ ] Validation: target ≤ 100
- [ ] Fixed assumptions: Partners 100%, Rating 80%
- [ ] Algebraic solution for required APE
- [ ] Delta calculation vs current APE (104660)
- [ ] Result displays required APE and delta

---

### PHASE 2: REGRESSION TESTING
**Objective:** Ensure existing functionality remains unaffected by changes

- [ ] All previous phase features still work
- [ ] No broken navigation
- [ ] Modal/drawer patterns still functional
- [ ] Badge styling consistent
- [ ] Table insertions/deletions work correctly
- [ ] Form submissions clear properly
- [ ] Notifications display appropriately

---

### PHASE 3: UNIT TESTING
**Objective:** Test individual functions in isolation

#### 3.1 Data Collection Functions
- [ ] submitParamRequest() collects form values correctly
- [ ] submitKpiRequest() validates required fields
- [ ] submitAllRatings() validates at least one rating
- [ ] Form clearing functions work

#### 3.2 Row Manipulation Functions
- [ ] insertAdjacentHTML() creates correct table rows
- [ ] .remove() deletes rows correctly
- [ ] findIndex/Array.find() locates rows by identifier
- [ ] Status badges insert with correct classes

#### 3.3 Calculation Functions
- [ ] Goal Seek scoring: (actual/target)*100 for each KPI
- [ ] Weighted sum: 0.40*APE + 0.25*Partners + 0.25*Activation + 0.10*Rating
- [ ] Band mapping: Score → correct label
- [ ] Reverse solver: targetScore → requiredAPE

#### 3.4 State Management
- [ ] currentUserRole updates on login
- [ ] Modal data attributes store/retrieve correctly
- [ ] Textarea inputs collect and validate

#### 3.5 DOM Functions
- [ ] document.getElementById() locates all target elements
- [ ] querySelector/querySelectorAll() find rows correctly
- [ ] insertAdjacentHTML() positions rows properly
- [ ] Event listeners attached correctly

---

### PHASE 4: UI/UX TESTING
**Objective:** Verify visual presentation and user experience

#### 4.1 Responsive Design
- [ ] Layout responsive on mobile (375px width)
- [ ] Layout responsive on tablet (768px width)
- [ ] Layout responsive on desktop (1280px width)
- [ ] No horizontal scroll on any viewport

#### 4.2 Visual Hierarchy
- [ ] Headlines use correct font (Manrope)
- [ ] Body text uses correct font (DM Sans)
- [ ] Font sizes follow design tokens
- [ ] Color contrast meets WCAG AA standards

#### 4.3 Component Styling
- [ ] Badges display with correct background/text colors
- [ ] Cards have proper shadow and border
- [ ] Buttons have correct styling and hover states
- [ ] Input fields consistent across forms
- [ ] Icons render correctly (Material Symbols Outlined)

#### 4.4 Modal/Drawer Behavior
- [ ] Modals center on screen
- [ ] Overlay captures clicks and closes
- [ ] Drawer slides in from side
- [ ] Close buttons positioned correctly
- [ ] Form fields properly spaced

#### 4.5 Tables
- [ ] Headers align correctly
- [ ] Rows align with headers
- [ ] Long content wraps or truncates appropriately
- [ ] Action buttons positioned in last column
- [ ] Scrolling works on overflow

#### 4.6 Notifications
- [ ] Success messages display with correct styling
- [ ] Error messages clearly visible
- [ ] Notification positioning doesn't overlap content
- [ ] Auto-dismiss timing appropriate

---

### PHASE 5: DESIGN SYSTEM TESTING
**Objective:** Verify design token consistency and adherence

#### 5.1 Color Palette
- [ ] Primary color (#00296d) used consistently
- [ ] Secondary color (#4f5f7b) applied correctly
- [ ] Error color (#ba1a1a) for error states
- [ ] Warning color (#e65100) for warnings
- [ ] Success color (#003521) for active/success states

#### 5.2 Spacing & Layout
- [ ] Padding values consistent (8px, 12px, 16px, 20px increments)
- [ ] Gap values consistent in flex layouts
- [ ] Margin values follow design tokens
- [ ] Alignment grid respected

#### 5.3 Typography
- [ ] Headline font: Manrope (sizes: h1-h6 hierarchy)
- [ ] Body font: DM Sans (weights: 400, 500, 600, 700)
- [ ] Font sizes proportional
- [ ] Line heights readable (1.5-1.75)

#### 5.4 Border Radius
- [ ] Components use correct border-radius: 12px (nav items), 16px (cards), 999px (badges)
- [ ] Consistency across similar components

#### 5.5 Shadows & Elevation
- [ ] Cards have subtle elevation
- [ ] Modals have shadow depth
- [ ] Buttons show depth on hover/active
- [ ] No excessive shadows

#### 5.6 Icons
- [ ] Material Symbols Outlined 20px default
- [ ] 16px for buttons and modals
- [ ] Icon fill state (FILL 0 or FILL 1) appropriate
- [ ] Icon colors match text color context

---

## Test Execution Strategy

### Test Data Requirements
- **Users:** 4 roles with sample data (SUPER_ADMIN, BU_ADMIN, HR_ADMIN, MANAGER)
- **Parameters:** Sample data for approval workflows
- **KPIs:** Test data with various families (Finance, Operations, Compliance)
- **Ratings:** Batch manager rating data
- **Rules:** Sample rule conditions and derivations

### Test Environment
- Browser: Chrome, Firefox, Safari (latest versions)
- Viewport sizes: 375px (mobile), 768px (tablet), 1280px+ (desktop)
- Network: Normal 4G, Slow 3G (for performance)
- Devices: Desktop, iPad, iPhone

### Testing Tools
- Manual testing (primary for UI/UX)
- Browser DevTools (console for errors, network for API calls)
- Screenshot comparisons (design system verification)
- Form validation testing (edge cases)

---

## Defect Tracking

### Severity Levels
- **Critical:** Blocks core functionality, data loss, security issue
- **High:** Major feature broken, incorrect calculation, workflow blocked
- **Medium:** Minor UI issue, non-critical workflow issue
- **Low:** Cosmetic issue, documentation, enhancement

### Defect Log Format
```
Issue #[N]: [Component] - [Description]
Severity: [Critical/High/Medium/Low]
Status: Open/In Progress/Fixed/Closed
Steps to Reproduce: [Steps]
Expected Result: [Expected]
Actual Result: [Actual]
Environment: [Browser/OS/Viewport]
Root Cause: [If known]
Notes: [Additional context]
```

---

## Sign-Off Criteria

All testing phases complete with:
- ✅ Zero critical defects
- ✅ All high defects resolved
- ✅ Medium defects tracked with action plan
- ✅ UI/UX meets design standards
- ✅ Design system compliance verified
- ✅ Performance acceptable (<2s load time)
- ✅ Accessibility baseline met (WCAG AA)
