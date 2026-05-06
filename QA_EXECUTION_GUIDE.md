# QA Testing Execution Guide

## Quick Start: Run Tests in Order

### 1️⃣ FUNCTIONAL TESTING (Highest Priority)
**Duration:** 2-3 hours per role  
**Effort:** Manual browser testing  
**Coverage:** All critical workflows

**Steps:**
1. Open `FUNCTIONAL_TEST_CASES.md`
2. Open TMS application in browser
3. Follow test cases TC-AUTH-001 through TC-GOALSEEK-004
4. Document each test result:
   - ✅ PASS: Test completed as expected
   - ❌ FAIL: Note issue and expected vs actual
   - 🔄 SKIP: Note reason if unable to complete
5. Update TEST_RESULTS.md with results
6. Log defects in TEST_RESULTS.md → Defect Log section

**Browser Setup:**
```bash
# Open DevTools to monitor for errors
Chrome: Ctrl+Shift+I (Windows) or Cmd+Option+I (Mac)
Firefox: F12
Safari: Cmd+Option+I

# Keep Console tab open to catch JavaScript errors
# Monitor Network tab for failed requests (shouldn't occur in SPA)
```

**Test Data Roles:**
```
SUPER_ADMIN:  Full access to all screens and approvals
BU_ADMIN:     Business unit admin, can approve parameters and ratings
HR_ADMIN:     HR-specific features, KPI catalog management
MANAGER:      Limited to Manager Ratings submission and RM view
```

---

### 2️⃣ REGRESSION TESTING (Critical)
**Duration:** 1-2 hours  
**Effort:** Quick verification of previously working features  
**Coverage:** Ensure no regressions from 6 completed phases

**Steps:**
1. Open `REGRESSION_TEST_CASES.md`
2. Follow RT-NAV-001 through RT-DATA-002
3. For each test:
   - Execute steps
   - Verify all expected behaviors
   - Check no new issues
4. Update TEST_RESULTS.md with regression results
5. If failures found: STOP and log critical issues

**Quick Regression Script:**
```javascript
// Run in browser console to check DOM health
const tests = {
  navItems: document.querySelectorAll('.nav-item').length,
  screens: document.querySelectorAll('.screen').length,
  badges: document.querySelectorAll('.badge').length,
  tables: document.querySelectorAll('table tbody tr').length,
  modals: document.querySelectorAll('[role="dialog"]').length
};
console.table(tests);
```

---

### 3️⃣ UNIT TESTING (Implementation Verification)
**Duration:** 1 hour  
**Effort:** Browser console JavaScript execution  
**Coverage:** Individual function behavior

**Steps:**
1. Open `UNIT_TEST_SPECS.md`
2. Open application in browser
3. Open DevTools Console
4. For each test (UT-FORM-001, etc.):
   - Copy test setup code
   - Paste in console and execute
   - Verify console output matches expected
   - Check for errors
5. Update TEST_RESULTS.md with results

**Example Unit Test Execution:**
```javascript
// UT-FORM-001: submitParamRequest() - Valid Input
// Setup test data
document.getElementById('rp-name').value = 'TEST_PARAM';
document.getElementById('rp-type').value = 'String';
document.getElementById('rp-values').value = 'Value1,Value2';
document.getElementById('rp-def').value = 'Test definition';
document.getElementById('rp-just').value = 'Test justification';

// Execute function
submitParamRequest();

// Verify results
const rows = document.querySelectorAll('#my-requests tbody tr');
console.log('✅ Row count:', rows.length);
console.log('✅ Row values:', {
  name: rows[rows.length - 1].cells[0].textContent,
  type: rows[rows.length - 1].cells[1].textContent
});
```

---

### 4️⃣ UI/UX TESTING (Design Verification)
**Duration:** 1.5 hours  
**Effort:** Visual inspection and interaction testing  
**Coverage:** Design system compliance, responsive design, accessibility

**Steps:**
1. Open `UI_UX_TEST_CASES.md`
2. For responsive tests:
   - Use Chrome DevTools Device Emulation
   - Test at 375px, 768px, 1280px
   - Verify layout reflows correctly
3. For visual tests:
   - Compare colors with design tokens
   - Check spacing and typography
   - Verify icons render correctly
4. For accessibility tests:
   - Tab through entire page
   - Use browser accessibility inspector
   - Check focus states

**Responsive Testing in DevTools:**
```
Chrome DevTools:
1. Press F12 (DevTools)
2. Click device toggle icon (top-left)
3. Select device or custom dimension
4. Test at: iPhone SE (375px), iPad (768px), Desktop (1280px+)
```

**Color Verification:**
```javascript
// Check color palette compliance in console
const primaryBlue = '#00296d';
const secondaryBlue = '#4f5f7b';

document.querySelectorAll('[style*="color"]').forEach(el => {
  const color = window.getComputedStyle(el).color;
  if (color.includes('rgb')) console.log(el.className, color);
});
```

---

### 5️⃣ DESIGN SYSTEM TESTING (Compliance Verification)
**Duration:** 30 minutes  
**Effort:** Auditing and measurement  
**Coverage:** Design token consistency

**Steps:**
1. Open `UI_UX_TEST_CASES.md` → Design System Tests
2. Verify color palette (RT-VISUAL-001):
   - Primary: #00296d (dark blue)
   - Secondary: #4f5f7b (muted blue)
   - Badges: 5 color variants
3. Verify typography (RT-VISUAL-002):
   - Headlines: Manrope font
   - Body: DM Sans font
   - Sizes: h1 28px, h2 24px, ... body 14px
4. Verify spacing (RT-VISUAL-004):
   - Padding: 4px, 8px, 12px, 16px, 20px, 24px increments
   - Gaps: 8px, 12px, 16px, 20px, 24px
5. Verify border radius (RT-VISUAL-005):
   - Nav items: 12px
   - Cards: 16px
   - Badges: 999px

**Design Token Audit Script:**
```javascript
// Audit color palette usage
const colors = {
  primary: '#00296d',
  secondary: '#4f5f7b',
  success: '#003521',
  warning: '#e65100',
  error: '#ba1a1a'
};

// Check badge colors
document.querySelectorAll('.badge').forEach(badge => {
  const style = window.getComputedStyle(badge);
  console.log('Badge:', {
    bg: style.backgroundColor,
    color: style.color,
    classes: badge.className
  });
});
```

---

## Test Execution Workflow

```
START
  ↓
[1. Functional Testing]
  └─→ PASS: Continue
  └─→ FAIL: Log defects, fix, re-test
  ↓
[2. Regression Testing]
  └─→ PASS: Continue
  └─→ FAIL: STOP, critical regression found
  ↓
[3. Unit Testing]
  └─→ PASS: Continue
  └─→ FAIL: Logic error, fix function
  ↓
[4. UI/UX Testing]
  └─→ PASS: Continue
  └─→ FAIL: Design issue, fix styling
  ↓
[5. Design System Testing]
  └─→ PASS: Continue
  └─→ FAIL: Token mismatch, fix values
  ↓
[Review TEST_RESULTS.md]
  ├─→ All PASS: Generate sign-off report
  ├─→ Some FAIL: Create action plan for fixes
  └─→ Critical issues: Escalate
  ↓
COMPLETE
```

---

## Defect Logging & Tracking

### Defect Template
```markdown
## Issue #[N]: [Component] - [Title]

**Severity:** [Critical/High/Medium/Low]
**Status:** Open

**Description:**
[What is wrong?]

**Steps to Reproduce:**
1. [First step]
2. [Second step]
3. [Expected result]

**Actual Result:**
[What actually happens?]

**Environment:**
- Browser: [Chrome/Firefox/Safari version]
- OS: [Windows/Mac/Linux]
- Viewport: [375/768/1280 etc.]

**Attachment:**
[Screenshot if visual issue]

**Root Cause Analysis:**
[If known - what's causing the issue?]

**Proposed Fix:**
[If known - how to fix it?]

---
```

### Severity Definitions
- **Critical:** Blocks core functionality, data loss, security issue → Fix immediately
- **High:** Major feature broken, workflow blocked → Fix before sign-off
- **Medium:** Minor issue, workaround exists → Track and prioritize
- **Low:** Cosmetic or enhancement → Defer if needed

---

## Performance Testing Baseline

### Expected Performance Metrics

| Metric | Target | How to Measure |
|--------|--------|----------------|
| Page Load | < 2 seconds | Chrome DevTools Network tab |
| Form Submit | < 1 second | Time from click to row appears |
| Table Operation | < 500ms | Time to insert/delete row |
| Calculation | < 100ms | Time to compute goal seek result |
| Navigation | < 300ms | Time to switch screens |

### Performance Test Commands
```javascript
// Measure page load
const perfData = window.performance.getEntriesByType("navigation")[0];
console.log('Load time:', perfData.loadEventEnd - perfData.fetchStart, 'ms');

// Measure function execution
console.time('submitParamRequest');
submitParamRequest();
console.timeEnd('submitParamRequest');

// Measure calculation
console.time('runGoalSeek');
runGoalSeek();
console.timeEnd('runGoalSeek');
```

---

## Browser Compatibility Matrix

Test in these browsers:

| Browser | Version | Status | Notes |
|---------|---------|--------|-------|
| Chrome | Latest | 🔄 | Primary target |
| Firefox | Latest | 🔄 | Secondary |
| Safari | Latest | 🔄 | Important for Mac users |
| Edge | Latest | 📋 | Optional if users on Windows |

---

## Accessibility Testing Checklist

- [ ] Keyboard navigation: Tab through all interactive elements
- [ ] Focus states: All buttons/inputs have visible focus ring
- [ ] Color contrast: All text passes WCAG AA (4.5:1 ratio)
- [ ] Screen reader: Test with NVDA/JAWS/VoiceOver
- [ ] Form labels: All inputs have associated labels
- [ ] Error messages: Clear and specific
- [ ] Images: Have alt text (if any)
- [ ] Modals: Can be closed with Escape key

---

## Sign-Off Criteria

Testing complete when:

✅ **Functional Tests:**
- All 97 test cases pass OR documented as known limitation
- All critical user workflows verified
- No blocking issues remaining

✅ **Regression Tests:**
- All 35 test cases pass
- No functionality broken from previous phases
- All features still work as before

✅ **Unit Tests:**
- All 38 test cases pass
- All functions execute correctly
- All calculations accurate to spec

✅ **UI/UX Tests:**
- All 44 test cases pass
- Responsive design verified (mobile/tablet/desktop)
- Visual design consistent

✅ **Design System Tests:**
- All 27 test cases pass
- Color palette consistent
- Typography correct
- Spacing on grid
- Icons proper

✅ **Defect Review:**
- Zero critical defects
- All high defects resolved
- Medium/low defects tracked with action items

✅ **Performance:**
- Page load < 2 seconds
- Operations complete in expected time
- No console errors

✅ **Accessibility:**
- WCAG AA compliance verified
- Keyboard navigation works
- Screen reader compatible

✅ **Documentation:**
- TEST_RESULTS.md completed
- All tests documented with results
- Defect log complete
- Sign-off report generated

---

## Next Steps After Testing

1. **Fix any identified defects**
   - Update index.html with fixes
   - Run regression tests on fixed code
   - Commit changes with defect fixes

2. **Generate QA Sign-Off Report**
   - Create QA_SIGN_OFF.md
   - Document all test results
   - List any known limitations
   - Recommend go/no-go decision

3. **Prepare for Production**
   - Verify all critical features working
   - Check performance on slow networks
   - Prepare deployment checklist

4. **Document Known Issues (if any)**
   - Create KNOWN_ISSUES.md
   - Prioritize future fixes
   - Document workarounds

---

## Helpful Resources

**Testing Tools:**
- Chrome DevTools: F12
- Firefox DevTools: F12
- Safari DevTools: Cmd+Option+I
- WCAG Color Contrast Checker: https://webaim.org/resources/contrastchecker/
- Responsive Design Checker: Built into browser DevTools

**Browser Console Commands (Helpful):**
```javascript
// Clear console
console.clear();

// Test all calculation functions
console.time('goalSeek');
runGoalSeek();
console.timeEnd('goalSeek');

// Check DOM state
console.log('Total tables:', document.querySelectorAll('table').length);
console.log('Total modals:', document.querySelectorAll('[role="dialog"]').length);
console.log('Total badges:', document.querySelectorAll('.badge').length);

// Monitor errors
window.addEventListener('error', e => console.error('ERROR:', e.message));
```

---

## Estimated Timeline

- **Functional Testing:** 2-3 hours
- **Regression Testing:** 1-2 hours
- **Unit Testing:** 1 hour
- **UI/UX Testing:** 1.5 hours
- **Design System Testing:** 0.5 hours
- **Defect Fixing (if needed):** 1-3 hours
- **Final Verification:** 0.5 hours

**Total:** 7-13 hours for complete QA cycle (depending on defects found)

---

## Questions?

Refer to:
- Functional details: FUNCTIONAL_TEST_CASES.md
- Code-level issues: UNIT_TEST_SPECS.md
- Design compliance: UI_UX_TEST_CASES.md
- Test status: TEST_RESULTS.md
- Overall plan: QA_TESTING_PLAN.md
