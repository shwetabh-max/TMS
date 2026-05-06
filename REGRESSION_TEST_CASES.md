# Regression Testing — Test Cases

## Purpose
Verify that new code changes did not break existing functionality. Run after each phase completion to ensure previous phases still work.

---

## Phase A: Navigation Regression Tests

### RT-NAV-001: Navigation Menu Still Renders
**Objective:** Verify sidebar and nav items still appear correctly

**Test Steps:**
1. Login as SUPER_ADMIN
2. Inspect #sidebar element
3. Count .nav-item elements
4. Verify each item has correct text and icon

**Expected:**
- SUPER_ADMIN sees 13+ nav items
- All text readable
- All icons present
- No console errors

**Status:** 🔄 PENDING

---

### RT-NAV-002: Active Navigation Highlighting Still Works
**Test Steps:**
1. Login as SUPER_ADMIN
2. Click "Dashboard"
3. Verify .active class on Dashboard nav item
4. Click "Parameters"
5. Verify active class switches to Parameters
6. Verify Dashboard no longer has .active

**Expected:**
- Only one nav item active at a time
- Active styling (background, font-weight)
- No lag in switching

**Status:** 🔄 PENDING

---

### RT-NAV-003: Screen Switching Still Functions
**Test Steps:**
1. Click nav items in order: Dashboard → Parameters → Rule Editor → Goal Seek
2. Verify screen changes on each click
3. Verify only one screen visible at a time
4. Check DOM for display: none on hidden screens

**Expected:**
- All screens switch correctly
- No screen visible overlap
- No layout shifts

**Status:** 🔄 PENDING

---

### RT-NAV-004: Role-Based Navigation Unchanged
**Test Steps:**
1. Login as MANAGER
2. Verify MANAGER sees limited nav items
3. Verify MANAGER cannot access admin screens
4. Login as BU_ADMIN
5. Verify BU_ADMIN sees admin items

**Expected:**
- Role isolation still enforced
- No cross-role menu items visible
- Navigation consistent

**Status:** 🔄 PENDING

---

## Phase B: CRUD Operations Regression Tests

### RT-CRUD-001: Rule Editor CRUD Still Works
**Test Steps:**
1. Login as SUPER_ADMIN
2. Navigate to Rule Editor
3. Create rule: "REGR_TEST_RULE"
4. Edit rule (change condition)
5. Delete rule
6. Verify all operations complete

**Expected:**
- Create: Row added to table
- Edit: Row updated with new values
- Delete: Row removed from table
- No data loss or errors

**Status:** 🔄 PENDING

---

### RT-CRUD-002: Derivation Rules CRUD Still Works
**Test Steps:**
1. Navigate to Derivation Rules
2. Add derivation with formula
3. Edit derivation
4. Delete derivation

**Expected:**
- All CRUD operations successful
- Formula validation still works
- Table updates correctly

**Status:** 🔄 PENDING

---

### RT-CRUD-003: Insurer Master CRUD Still Works
**Test Steps:**
1. Navigate to Insurer Master
2. Add new insurer
3. Edit insurer details
4. Delete insurer

**Expected:**
- All operations complete
- Insurer list updates
- No orphaned records

**Status:** 🔄 PENDING

---

### RT-CRUD-004: Special Deal Rules CRUD Still Works
**Test Steps:**
1. Navigate to Special Deal Rules
2. Create rule
3. Edit rule
4. Delete rule

**Expected:**
- All CRUD operations work
- Rule conditions apply
- Rules filter correctly

**Status:** 🔄 PENDING

---

### RT-CRUD-005: Form Validation Still Enforced
**Test Steps:**
1. Try to create rule with empty name
2. Try to add parameter without type
3. Try to add KPI without code

**Expected:**
- All required fields validated
- Error messages clear
- Forms blocked from submission

**Status:** 🔄 PENDING

---

## Phase C: Approval Workflows Regression Tests

### RT-APPROVAL-001: Parameter Request Workflow Still Works
**Test Steps:**
1. Login as BU_ADMIN
2. Submit parameter request with all fields
3. Verify row in My Requests
4. Login as SUPER_ADMIN
5. Approve parameter request
6. Verify moved to approved list
7. Reject parameter request
8. Verify removed from pending

**Expected:**
- Submit: Row created with correct data
- Approve: Row moves to approved with Live status
- Reject: Row removed from pending
- No data loss

**Status:** 🔄 PENDING

---

### RT-APPROVAL-002: KPI Catalog Approval Still Works
**Test Steps:**
1. Login as HR_ADMIN
2. Submit KPI request
3. Verify Pending status
4. Login as SUPER_ADMIN
5. Approve KPI
6. Verify Active status
7. Reject KPI
8. Verify removed

**Expected:**
- Submit: Row with Pending badge
- Approve: Status → Active, action → Edit
- Reject: Row removed
- Color tokens applied

**Status:** 🔄 PENDING

---

### RT-APPROVAL-003: Manager Ratings Approval Still Works
**Test Steps:**
1. Login as MANAGER
2. Submit ratings batch
3. Verify inputs disabled
4. Login as BU_ADMIN
5. Review pending ratings
6. Approve ratings
7. Verify moved to approved tab
8. Send back ratings
9. Verify returned

**Expected:**
- Submit: Form locked, Submitted badge
- Approve: Batch moved to approved
- Send back: Batch returned with reason
- No data loss

**Status:** 🔄 PENDING

---

### RT-APPROVAL-004: Approval Modal Functions Still Work
**Test Steps:**
1. Open parameter request modal
2. Fill form and submit
3. Open approve modal
4. Verify data loads correctly
5. Click approve/reject buttons
6. Verify modal closes
7. Verify actions complete

**Expected:**
- Modals open/close correctly
- Data loads in modals
- Buttons functional
- No modal bugs

**Status:** 🔄 PENDING

---

## Phase D: Target & Calculator Regression Tests

### RT-CALC-001: Target Calculation Still Works
**Test Steps:**
1. Navigate to Target Floating
2. Enter base target
3. Select floating rule
4. Click Calculate
5. Verify result

**Expected:**
- Calculation executes
- Result displayed
- Formula shown
- Correct math

**Status:** 🔄 PENDING

---

### RT-CALC-002: Calculator Engine Still Works
**Test Steps:**
1. Navigate to Calculator Engine
2. Enter test values
3. Click calculate
4. Verify result
5. Test multiple scenarios

**Expected:**
- Calculations accurate
- Results consistent
- No calculation errors

**Status:** 🔄 PENDING

---

## Phase E: RM Experience Regression Tests

### RT-RM-001: RM View Still Displays
**Test Steps:**
1. Login as MANAGER
2. Navigate to RM Experience
3. Verify RM list visible
4. Check RM data displays
5. Verify action buttons work

**Expected:**
- RM list renders
- Data displayed correctly
- Buttons functional
- No missing data

**Status:** 🔄 PENDING

---

### RT-RM-002: RM Filtering Still Works
**Test Steps:**
1. View RM list
2. Check filtering options work
3. Filter by department
4. Filter by status
5. Verify results correct

**Expected:**
- Filters functional
- Results accurate
- No data loss in filtering

**Status:** 🔄 PENDING

---

## Phase F: Goal Seek Regression Tests

### RT-GOALSEEK-001: Input-to-Output Mode Still Works
**Test Steps:**
1. Navigate to Goal Seek
2. Enter KPI values:
   - APE: 110000
   - Partners: 8
   - Activated: 45
3. Click Calculate Score
4. Verify result displays
5. Verify math correct

**Expected:**
- Score calculated: ~86.27
- Band displayed: Band 5
- Format correct
- Result in gs-result-panel

**Status:** 🔄 PENDING

---

### RT-GOALSEEK-002: Output-to-Input Mode Still Works
**Test Steps:**
1. Switch to Output-to-Input mode
2. Enter target score: 75
3. Click Calculate Required APE
4. Verify required APE displayed
5. Verify delta calculated

**Expected:**
- Required APE: 51000
- Delta: -53660
- Format correct
- Result in gs-reverse-panel

**Status:** 🔄 PENDING

---

### RT-GOALSEEK-003: Goal Seek Validation Still Works
**Test Steps:**
1. Enter target score > 100
2. Click Calculate
3. Verify validation error
4. Enter valid score
5. Verify calculation succeeds

**Expected:**
- Invalid input rejected
- Valid input accepted
- Error message clear
- Calculation accurate

**Status:** 🔄 PENDING

---

## Cross-Phase Integration Tests

### RT-INTEGRATION-001: Navigation + CRUD Integration
**Test Steps:**
1. Login as SUPER_ADMIN
2. Create parameter via Parameters screen
3. Navigate to Rule Editor
4. Create rule
5. Navigate back to Parameters
6. Verify parameter still there

**Expected:**
- Parameter persists across navigation
- No data loss
- Screens maintain state
- All data visible

**Status:** 🔄 PENDING

---

### RT-INTEGRATION-002: Approval + Notification Integration
**Test Steps:**
1. Submit parameter request
2. Verify notification shown
3. Approve request
4. Verify approval notification shown
5. Check request moved to approved

**Expected:**
- Notifications display for all actions
- Notifications clear
- Data updates with notification
- No notification conflicts

**Status:** 🔄 PENDING

---

### RT-INTEGRATION-003: Modal + Form + Table Integration
**Test Steps:**
1. Open add parameter modal
2. Fill form with data
3. Submit form
4. Verify row in table
5. Click edit in table row
6. Verify form pre-populated
7. Update and submit
8. Verify table updated

**Expected:**
- Form → Table integration works
- Edit flow works
- Data consistency maintained
- No sync issues

**Status:** 🔄 PENDING

---

## UI/Layout Regression Tests

### RT-UI-001: Layout Still Responsive
**Test Steps:**
1. Resize browser to 375px (mobile)
2. Verify no horizontal scroll
3. Verify all elements visible
4. Resize to 1280px (desktop)
5. Verify multi-column layout

**Expected:**
- Mobile: Single column, no scroll
- Tablet: Two columns, appropriate spacing
- Desktop: Full layout visible
- No broken elements

**Status:** 🔄 PENDING

---

### RT-UI-002: Modal/Drawer Still Styled Correctly
**Test Steps:**
1. Open parameter modal
2. Check centering
3. Check overlay visible
4. Check close button positioned
5. Check form fields styled

**Expected:**
- Modal centered
- Overlay visible and clickable
- Close button obvious
- Form fields styled correctly
- No visual regressions

**Status:** 🔄 PENDING

---

### RT-UI-003: Badges Still Display Correctly
**Test Steps:**
1. View pending items (badge-pending)
2. View approved items (badge-active)
3. View archived items (badge-archived)
4. Verify colors correct
5. Verify text readable

**Expected:**
- All badge types visible
- Colors consistent with design
- Text contrast good
- No visual changes

**Status:** 🔄 PENDING

---

### RT-UI-004: Tables Still Formatted Correctly
**Test Steps:**
1. View all tables (rules, parameters, KPIs, ratings)
2. Check header alignment
3. Check row alignment
4. Check cell content display
5. Check action buttons positioned

**Expected:**
- Headers align with columns
- Rows well-formatted
- No overflow issues
- Action buttons in correct position

**Status:** 🔄 PENDING

---

## Browser Compatibility Tests

### RT-BROWSER-001: Chrome Latest
**Test Steps:**
1. Open in Chrome (latest version)
2. Run all regression tests
3. Check console for errors
4. Check layout rendering

**Status:** 🔄 PENDING

---

### RT-BROWSER-002: Firefox Latest
**Test Steps:**
1. Open in Firefox (latest version)
2. Run smoke tests
3. Check rendering

**Status:** 🔄 PENDING

---

### RT-BROWSER-003: Safari Latest
**Test Steps:**
1. Open in Safari (latest version)
2. Run smoke tests
3. Check rendering

**Status:** 🔄 PENDING

---

## Performance Regression Tests

### RT-PERF-001: Page Load Time
**Test Steps:**
1. Clear cache (DevTools → Network → "Disable cache")
2. Load page
3. Record load time in Network tab
4. Expected: < 2 seconds

**Status:** 🔄 PENDING

---

### RT-PERF-002: Form Submission Time
**Test Steps:**
1. Open parameter modal
2. Fill form
3. Record time from click to row appears
4. Expected: < 1 second

**Status:** 🔄 PENDING

---

### RT-PERF-003: Table Operations Time
**Test Steps:**
1. Create 10 parameters
2. Delete 5 parameters
3. Record time
4. Expected: < 500ms per operation

**Status:** 🔄 PENDING

---

## Data Integrity Regression Tests

### RT-DATA-001: No Data Loss on Operations
**Test Steps:**
1. Create multiple records
2. Perform CRUD operations
3. Navigate between screens
4. Verify all data intact

**Expected:**
- No data loss
- All records accessible
- No corruption

**Status:** 🔄 PENDING

---

### RT-DATA-002: Form Clearing Works
**Test Steps:**
1. Fill parameter form
2. Submit successfully
3. Verify form cleared
4. Verify no data remains

**Expected:**
- All fields empty after success
- No residual data
- Ready for new entry

**Status:** 🔄 PENDING

---

## Regression Test Execution Summary

| Category | Count | Status |
|----------|-------|--------|
| Navigation | 4 | 🔄 PENDING |
| CRUD | 5 | 🔄 PENDING |
| Approvals | 4 | 🔄 PENDING |
| Calculations | 2 | 🔄 PENDING |
| RM Experience | 2 | 🔄 PENDING |
| Goal Seek | 3 | 🔄 PENDING |
| Integration | 3 | 🔄 PENDING |
| UI/Layout | 4 | 🔄 PENDING |
| Browser | 3 | 🔄 PENDING |
| Performance | 3 | 🔄 PENDING |
| Data Integrity | 2 | 🔄 PENDING |
| **TOTAL** | **35** | **🔄 PENDING** |

---

## Regression Test Execution Schedule

Phase completion → Regression tests run immediately

1. After Phase A: Run RT-NAV-001 through RT-NAV-004
2. After Phase B: Run RT-CRUD-001 through RT-CRUD-005
3. After Phase C: Run RT-APPROVAL-001 through RT-APPROVAL-004
4. After Phases D-E: Run RT-CALC-001, RT-CALC-002, RT-RM-001, RT-RM-002
5. After Phase F: Run RT-GOALSEEK-001 through RT-GOALSEEK-003
6. Full regression: Run all tests before final sign-off

---

## Known Constraints

- Single-file SPA means no backend state (data in-memory only)
- Page refresh clears all test data (use localStorage for persistence if needed)
- No database transactions (atomic operations limited to client-side)
- Network requests none (all operations synchronous client-side)
