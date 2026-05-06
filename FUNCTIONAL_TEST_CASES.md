# Functional Testing — Detailed Test Cases

## Test Data Setup

### Users for Testing
```
1. SUPER_ADMIN
   - Name: Admin User
   - Can view all screens
   - Can approve all workflows

2. BU_ADMIN
   - Name: Business Unit Admin
   - Can manage business unit
   - Can approve ratings and parameters

3. HR_ADMIN
   - Name: HR Administrator
   - Can manage HR-specific rules
   - Can manage KPIs

4. MANAGER
   - Name: Sales Manager
   - Can submit ratings
   - Can view RM metrics
```

---

## Authentication & Authorization Tests

### TC-AUTH-001: SUPER_ADMIN Login
**Objective:** Verify SUPER_ADMIN can login and view all features

**Steps:**
1. Open application
2. Click "Login" or navigate to login screen
3. Select "SUPER_ADMIN" role from dropdown or enter credentials
4. Verify doLogin() function called with role="SUPER_ADMIN"
5. Verify currentUserRole set to "SUPER_ADMIN"
6. Verify all screens with data-roles="SUPER_ADMIN" are visible

**Expected Results:**
- Login succeeds
- Dashboard displays
- Navigation menu shows all SUPER_ADMIN items:
  - Dashboard
  - Targets & KPIs
  - Rule Editor
  - Derivation Rules
  - Insurer Master
  - Special Deal Rules
  - Target Floating
  - Calculator Engine
  - RM Experience
  - Manager Ratings
  - Parameters
  - KPI Catalog
  - Goal Seek

**Pass Criteria:** ✅ All navigation items visible, currentUserRole = "SUPER_ADMIN"

---

### TC-AUTH-002: MANAGER Login
**Objective:** Verify MANAGER can login and see limited screens

**Steps:**
1. Open application
2. Select "MANAGER" role
3. Verify currentUserRole set to "MANAGER"
4. Check visible screens

**Expected Results:**
- Login succeeds
- Only MANAGER-specific screens visible:
  - Dashboard
  - RM Experience
  - Manager Ratings (manager-submit-view only)
  - Goal Seek
- Cannot access Rule Editor, Parameters, KPI Catalog

**Pass Criteria:** ✅ Only MANAGER screens visible, other screens hidden

---

### TC-AUTH-003: Role-Based Screen Visibility
**Objective:** Verify screens enforce role-based visibility

**Steps:**
1. Login as MANAGER
2. Inspect DOM for data-roles attributes
3. Check all screens with data-roles != "MANAGER" are hidden
4. Verify display: none on unauthorized screens

**Expected Results:**
- Unauthorized screens have display: none
- Console shows no errors
- No cross-role data visible

**Pass Criteria:** ✅ All unauthorized screens hidden

---

## Phase A: Role-Based Navigation Tests

### TC-NAV-001: Navigation Menu Rendering
**Objective:** Verify navigation items render correctly per role

**Steps:**
1. Login as SUPER_ADMIN
2. Inspect #sidebar element
3. Count .nav-item elements
4. Verify each item has correct data-* attributes

**Expected Results:**
- SUPER_ADMIN sees 13 nav items
- Each item clickable
- No errors in console

**Pass Criteria:** ✅ All nav items render

---

### TC-NAV-002: Active Navigation Item Highlighting
**Objective:** Verify active nav item shows highlighted state

**Steps:**
1. Login as SUPER_ADMIN
2. Click "Dashboard"
3. Verify nav item for Dashboard has .active class
4. Click "Parameters"
5. Verify Parameters nav item now has .active class

**Expected Results:**
- Only one nav item has .active class at a time
- Active item has background: #dae2ff
- Active item has color: #00296d
- Active item has font-weight: 700

**Pass Criteria:** ✅ Active state updates correctly

---

### TC-NAV-003: Screen Switching
**Objective:** Verify screens switch when nav items clicked

**Steps:**
1. Login as SUPER_ADMIN
2. Click "Dashboard" nav item
3. Verify #dashboard screen visible (display: not none)
4. Click "Rule Editor"
5. Verify #rule-editor screen visible
6. Verify #dashboard now hidden

**Expected Results:**
- Only one screen shows at a time
- Current screen has .active class
- Previous screen hidden

**Pass Criteria:** ✅ Screens switch correctly

---

## Phase B: CRUD Workflow Tests

### TC-CRUD-RULE-001: Create New Rule
**Objective:** Verify rule creation works correctly

**Steps:**
1. Login as SUPER_ADMIN
2. Navigate to Rule Editor screen
3. Click "Add New Rule" button
4. Fill form:
   - Rule Name: "TEST_RULE_001"
   - Condition: "APE > 100000"
   - Action: "Apply 5% Bonus"
5. Click "Create Rule" button
6. Inspect #rules-table tbody

**Expected Results:**
- New row appears in #rules-table
- Row contains: "TEST_RULE_001", "APE > 100000", "Apply 5% Bonus"
- Success notification appears
- Form cleared

**Pass Criteria:** ✅ Rule appears in table with correct values

---

### TC-CRUD-RULE-002: Rule Validation - Required Fields
**Objective:** Verify required field validation

**Steps:**
1. Login as SUPER_ADMIN
2. Navigate to Rule Editor
3. Click "Add New Rule"
4. Leave Rule Name empty
5. Fill Condition and Action
6. Click "Create Rule"

**Expected Results:**
- Error message: "Rule Name required"
- No row added to table
- Form not cleared

**Pass Criteria:** ✅ Validation prevents empty rule creation

---

### TC-CRUD-RULE-003: Edit Rule
**Objective:** Verify rule editing works

**Steps:**
1. Create rule "TEST_RULE_001" (from TC-CRUD-RULE-001)
2. Click Edit button in rule row
3. Change Condition to "APE > 150000"
4. Click "Update Rule"
5. Inspect updated row

**Expected Results:**
- Row shows updated condition
- Success notification shown
- Data persists

**Pass Criteria:** ✅ Rule updates correctly

---

### TC-CRUD-RULE-004: Delete Rule
**Objective:** Verify rule deletion works

**Steps:**
1. Create rule "TEST_RULE_001"
2. Click Delete button in rule row
3. Confirm deletion in dialog
4. Inspect table

**Expected Results:**
- Rule row removed from table
- Success notification: "Rule deleted"
- Table shows remaining rules only

**Pass Criteria:** ✅ Rule removed from table

---

### TC-CRUD-PARAM-001: Add New Parameter
**Objective:** Verify parameter addition works

**Steps:**
1. Login as SUPER_ADMIN
2. Navigate to Parameters screen
3. Click "Add Parameter" button
4. Fill form:
   - Parameter Name: "MAX_APE"
   - Data Type: "Number"
   - Acceptable Values: "100000-500000"
5. Click "Save Parameter"

**Expected Results:**
- Row appears in #all-params tbody
- Contains: "MAX_APE", "Number", "100000-500000"
- Status badge: "Live"
- Success notification shown

**Pass Criteria:** ✅ Parameter added with correct values

---

### TC-CRUD-PARAM-002: Parameter Form Validation
**Objective:** Verify parameter validation

**Steps:**
1. Navigate to Parameters
2. Click "Add Parameter"
3. Leave Parameter Name empty
4. Click "Save Parameter"

**Expected Results:**
- Error message: "Parameter Name required"
- No row added
- Modal stays open

**Pass Criteria:** ✅ Validation enforced

---

## Phase C: Approval Workflow Tests

### TC-APPROVAL-PARAM-001: Submit Parameter Request
**Objective:** Verify parameter request submission

**Steps:**
1. Login as BU_ADMIN
2. Navigate to Parameters
3. Click "Request New Parameter"
4. Fill Request Form:
   - Parameter Name: "MIN_APE"
   - Parameter Type: "Number"
   - Acceptable Values: "50000-100000"
   - Definition: "Minimum APE threshold"
   - Justification: "New policy requirement"
5. Click "Submit Request"
6. Inspect #my-requests table

**Expected Results:**
- Row added to #my-requests tbody
- Contains all entered values
- Current date in "Date Requested" column
- Status: "Pending"
- Form cleared
- Success notification shown

**Pass Criteria:** ✅ Request appears in My Requests

---

### TC-APPROVAL-PARAM-002: Approve Parameter Request
**Objective:** Verify parameter approval moves request to approved list

**Steps:**
1. Create parameter request (TC-APPROVAL-PARAM-001)
2. Login as SUPER_ADMIN
3. Navigate to Parameters screen
4. Find pending request in "Pending Approvals" section
5. Click "Review" button
6. Verify details in approve-param-modal
7. Click "Approve" button
8. Inspect #all-params table

**Expected Results:**
- Modal closes
- Row removed from #pending-params
- New row added to #all-params
- Status badge: "Live" (green)
- Success notification: "Parameter approved"
- Data persists

**Pass Criteria:** ✅ Request moves to approved list with Live status

---

### TC-APPROVAL-PARAM-003: Reject Parameter Request
**Objective:** Verify parameter rejection

**Steps:**
1. Create parameter request
2. Login as SUPER_ADMIN
3. Navigate to Parameters
4. Click "Review" on pending request
5. Click "Reject" button
6. Enter rejection reason: "Does not meet requirements"
7. Click "Confirm Reject"

**Expected Results:**
- Row removed from #pending-params
- Success notification: "Parameter rejected"
- Rejection reason collected and stored
- Modal closes

**Pass Criteria:** ✅ Request removed from pending list

---

### TC-APPROVAL-KPI-001: Submit KPI Request
**Objective:** Verify KPI request submission

**Steps:**
1. Login as HR_ADMIN
2. Navigate to KPI Catalog
3. Click "Request New KPI"
4. Fill KPI Form:
   - KPI Code: "APE_GROWTH"
   - KPI Name: "APE Growth %"
   - Unit: "Percentage"
   - Family: "Finance"
   - Description: "Annual APE growth"
5. Click "Submit Request"
6. Inspect #kpi-catalog-body

**Expected Results:**
- Row added with "Pending" badge (blue)
- Code: "APE_GROWTH"
- Status: "Pending"
- Color token applied based on family
- Form cleared
- Success notification shown

**Pass Criteria:** ✅ KPI request added with correct values

---

### TC-APPROVAL-KPI-002: Approve KPI
**Objective:** Verify KPI approval

**Steps:**
1. Create KPI request (TC-APPROVAL-KPI-001)
2. Login as SUPER_ADMIN
3. Navigate to KPI Catalog
4. Find "APE_GROWTH" KPI with "Pending" badge
5. Click "Approve" button

**Expected Results:**
- Status badge changes to "Active" (green)
- Action button changes to "Edit"
- Success notification: "KPI approved"
- Row remains in table with updated status

**Pass Criteria:** ✅ KPI status updates to Active

---

### TC-APPROVAL-KPI-003: Reject KPI
**Objective:** Verify KPI rejection

**Steps:**
1. Create KPI request
2. Login as SUPER_ADMIN
3. Navigate to KPI Catalog
4. Find pending KPI
5. Click "Reject" button

**Expected Results:**
- Row removed from #kpi-catalog-body
- Success notification: "KPI rejected"
- KPI no longer in catalog

**Pass Criteria:** ✅ KPI removed from catalog

---

### TC-APPROVAL-RATINGS-001: MANAGER Submit Ratings
**Objective:** Verify manager can submit ratings

**Steps:**
1. Login as MANAGER
2. Navigate to Manager Ratings (manager-submit-view visible)
3. See table with RM codes, names, departments
4. Enter ratings 1-10 in rating input fields:
   - RM001: 8
   - RM002: 9
   - RM003: 7
5. Enter comments for each
6. Click "Submit All Ratings" button
7. Confirm dialog

**Expected Results:**
- All rating inputs disabled (readonly)
- All comment inputs disabled
- Status column updates to "Submitted" badge (green)
- "Submit All Ratings" button disabled
- Success notification shown
- Form cannot be edited

**Pass Criteria:** ✅ Ratings submitted and form locked

---

### TC-APPROVAL-RATINGS-002: BU_ADMIN Review Ratings
**Objective:** Verify BU_ADMIN can review pending ratings

**Steps:**
1. Create ratings submission (TC-APPROVAL-RATINGS-001)
2. Login as BU_ADMIN
3. Navigate to Manager Ratings (manager-review-view visible)
4. Click "Pending" tab
5. See list of pending manager batches

**Expected Results:**
- Pending tab shows batches awaiting approval
- Each batch shows: Manager name, RM count, submission date
- "Review" button available for each batch

**Pass Criteria:** ✅ Pending ratings visible to reviewer

---

### TC-APPROVAL-RATINGS-003: Approve Manager Ratings
**Objective:** Verify rating approval workflow

**Steps:**
1. Create ratings submission
2. Login as BU_ADMIN
3. Navigate to Manager Ratings
4. Click "Review" on pending batch
5. Inspect ratings-drawer
6. Click "Approve All" button

**Expected Results:**
- Drawer opens with ratings details
- Batch moves from "Pending" to "Approved" tab
- Approval date recorded
- Success notification shown
- Manager name preserved in approved record

**Pass Criteria:** ✅ Ratings moved to approved list

---

### TC-APPROVAL-RATINGS-004: Send Ratings Back for Revision
**Objective:** Verify send back workflow

**Steps:**
1. Create ratings submission
2. Login as BU_ADMIN
3. Navigate to Manager Ratings
4. Click "Review" on pending batch
5. Click "Send Back" button
6. Enter revision reason: "Ratings appear inconsistent"
7. Click "Confirm"

**Expected Results:**
- Drawer closes
- Batch removed from Pending
- Success notification includes manager name
- Revision reason recorded

**Pass Criteria:** ✅ Ratings returned for revision

---

## Phase D: Target Floating & Calc Engine

### TC-TARGET-001: Target Calculation
**Objective:** Verify target calculation applies correctly

**Steps:**
1. Login as SUPER_ADMIN
2. Navigate to Target Floating screen
3. Enter base target: 100000
4. Select floating rule: "Growth 10%"
5. Click "Calculate Target"

**Expected Results:**
- Calculation executes without error
- Result shown: 110000 (100000 * 1.10)
- Formula displayed: "Base * Growth Factor"

**Pass Criteria:** ✅ Calculation correct

---

## Phase E: RM Dedicated Experience

### TC-RM-001: RM View Rendering
**Objective:** Verify RM view shows correct data

**Steps:**
1. Login as MANAGER
2. Navigate to RM Experience screen
3. Inspect displayed data

**Expected Results:**
- RM list visible
- RM codes, names, departments shown
- RM-specific metrics displayed
- No other user data visible

**Pass Criteria:** ✅ RM data displayed correctly

---

## Phase F: Goal Seek Workflows

### TC-GOALSEEK-001: Input-to-Output Mode
**Objective:** Verify goal seek calculation from inputs to output

**Steps:**
1. Login as SUPER_ADMIN
2. Navigate to Goal Seek screen
3. Input hypothetical KPI values:
   - APE: 110000
   - Partners: 8
   - Activated: 45
4. Click "Calculate Score"

**Expected Results:**
- Achievements calculated:
  - APE: (110000/120000)*100 = 91.67%
  - Partners: (8/10)*100 = 80%
  - Activation: (45/50)*100 = 90%
- Weighted score: (91.67*0.40) + (80*0.25) + (90*0.25) + (80*0.10) = 86.27
- Band determined: Band 5
- Result displays in gs-result-panel

**Expected Results:**
- Score displayed: ~86.27
- Band displayed: "Band 5"
- No errors in console

**Pass Criteria:** ✅ Calculation correct, result displayed

---

### TC-GOALSEEK-002: Output-to-Input Mode (Reverse)
**Objective:** Verify reverse goal seek calculation

**Steps:**
1. Login as SUPER_ADMIN
2. Navigate to Goal Seek screen
3. Switch to "Output to Input" mode
4. Enter target score: 75
5. Click "Calculate Required APE"

**Expected Results:**
- Assumes: Partners = 100%, Rating = 80%
- Calculates: other contribution = (100*0.25) + (100*0.25) + (80*0.10) = 60
- Required score from APE: 75 - 60 = 15
- Required APE % from 0.40 weight: 15 / 0.40 = 37.5%
- Required APE actual: (37.5/100) * 120000 = 45000
- Delta: 45000 - 104660 = -59660
- Result displays in gs-reverse-panel: "Required APE: 45000, Delta: -59660"

**Expected Results:**
- Required APE shown
- Delta calculated
- No calculation errors

**Pass Criteria:** ✅ Reverse calculation correct

---

### TC-GOALSEEK-003: Reverse Mode - Target 100
**Objective:** Verify maximum target score handling

**Steps:**
1. Navigate to Goal Seek
2. Switch to Output-to-Input mode
3. Enter target score: 100
4. Click "Calculate Required APE"

**Expected Results:**
- Required APE calculated
- No validation errors for score = 100
- Correct delta displayed

**Pass Criteria:** ✅ Maximum score handled correctly

---

### TC-GOALSEEK-004: Reverse Mode - Invalid Target
**Objective:** Verify validation rejects target > 100

**Steps:**
1. Navigate to Goal Seek
2. Switch to Output-to-Input mode
3. Enter target score: 105
4. Click "Calculate Required APE"

**Expected Results:**
- Error message: "Target score must be ≤ 100"
- Calculation blocked
- No result displayed

**Pass Criteria:** ✅ Validation prevents invalid input

---

## Test Execution Notes

### Browser Console Checks
Before confirming any test pass:
- [ ] No JavaScript errors in console
- [ ] No warnings (non-critical)
- [ ] doLogin() called with correct role
- [ ] currentUserRole matches selected role

### Data Persistence Checks
- [ ] Page refresh preserves submitted data
- [ ] Local storage or session storage used appropriately
- [ ] No data loss between navigations

### Performance Checks
- [ ] Page load < 2 seconds
- [ ] Form submission < 1 second
- [ ] Table operations < 500ms
- [ ] Calculations < 100ms

---

## Known Constraints

1. Single-file HTML SPA - all data in-memory (no backend)
2. No persistent database - data resets on page refresh
3. For testing, clear localStorage/sessionStorage between test suites
4. Screenshot comparisons needed for visual regression
