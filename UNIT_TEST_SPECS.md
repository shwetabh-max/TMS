# Unit Testing Specifications

## Purpose
Test individual functions in isolation to verify correct behavior of core logic, data collection, calculations, and DOM manipulation.

---

## Test 1: Form Data Collection Functions

### UT-FORM-001: submitParamRequest() - Valid Input
**Function:** `submitParamRequest()`  
**Location:** index.html (Parameter Request handling)

**Test Setup:**
```javascript
// Set up modal with test data
document.getElementById('rp-name').value = 'TEST_PARAM';
document.getElementById('rp-type').value = 'String';
document.getElementById('rp-values').value = 'Value1,Value2';
document.getElementById('rp-def').value = 'Test definition';
document.getElementById('rp-just').value = 'Test justification';
```

**Execution:**
```javascript
submitParamRequest();
```

**Expected Behavior:**
- New row inserted into #my-requests tbody
- Row structure: `<tr><td>TEST_PARAM</td><td>String</td><td>Value1,Value2</td><td>Test definition</td><td>Test justification</td><td>[date]</td><td><badge>Pending</badge></td></tr>`
- All input fields cleared (.value = '')
- Success notification displayed
- Console should have no errors

**Verification Steps:**
```javascript
// Check row inserted
const rows = document.querySelectorAll('#my-requests tbody tr');
console.log('Row count after submit:', rows.length);

// Check values
const lastRow = rows[rows.length - 1];
console.log('Row values:', {
  name: lastRow.cells[0].textContent,
  type: lastRow.cells[1].textContent,
  values: lastRow.cells[2].textContent
});

// Check fields cleared
console.log('rp-name cleared:', document.getElementById('rp-name').value === '');
```

**Pass Criteria:**
- ✅ Row count increased by 1
- ✅ All values present in row cells
- ✅ All input fields cleared
- ✅ Notification displayed
- ✅ No console errors

---

### UT-FORM-002: submitParamRequest() - Missing Required Field
**Function:** `submitParamRequest()`

**Test Setup:**
```javascript
// Leave rp-name empty
document.getElementById('rp-name').value = '';
document.getElementById('rp-type').value = 'String';
document.getElementById('rp-values').value = 'Value1';
document.getElementById('rp-def').value = 'Def';
document.getElementById('rp-just').value = 'Just';
```

**Execution:**
```javascript
submitParamRequest();
```

**Expected Behavior:**
- Validation error: "Parameter Name required"
- No row added to table
- Form not cleared
- Modal remains open

**Verification Steps:**
```javascript
const rowsBefore = document.querySelectorAll('#my-requests tbody tr').length;
submitParamRequest();
const rowsAfter = document.querySelectorAll('#my-requests tbody tr').length;
console.log('Rows unchanged:', rowsBefore === rowsAfter);
```

**Pass Criteria:**
- ✅ Error message displayed
- ✅ Row count unchanged
- ✅ Form not cleared
- ✅ Modal visible

---

### UT-FORM-003: submitKpiRequest() - All Fields Valid
**Function:** `submitKpiRequest()`

**Test Setup:**
```javascript
document.getElementById('kpi-code').value = 'APE_GROWTH';
document.getElementById('kpi-name').value = 'APE Growth %';
document.getElementById('kpi-unit').value = 'Percentage';
document.getElementById('kpi-family').value = 'Finance';
document.getElementById('kpi-desc').value = 'Annual APE growth metric';
```

**Execution:**
```javascript
submitKpiRequest();
```

**Expected Behavior:**
- New row in #kpi-catalog-body with:
  - Code: APE_GROWTH
  - Name: APE Growth %
  - Unit: Percentage
  - Family: Finance
  - Status: Pending badge (blue, #cdddff)
  - Color token: Finance color applied
- Form cleared
- Success notification

**Verification Steps:**
```javascript
const rows = document.querySelectorAll('#kpi-catalog-body tr');
const lastRow = rows[rows.length - 1];
const statusCell = lastRow.cells[7]; // Status column
console.log('Badge classes:', statusCell.querySelector('.badge').className);
```

**Pass Criteria:**
- ✅ Row added with all values
- ✅ Status badge: badge-pending class
- ✅ Color token applied
- ✅ Form cleared
- ✅ No errors

---

### UT-FORM-004: submitAllRatings() - No Ratings Entered
**Function:** `submitAllRatings()`

**Test Setup:**
```javascript
// All rating inputs empty
const ratingInputs = document.querySelectorAll('input[type="number"][name="rating"]');
ratingInputs.forEach(input => input.value = '');
```

**Execution:**
```javascript
submitAllRatings();
```

**Expected Behavior:**
- Validation error: "Please enter at least one rating"
- Form not submitted
- Inputs remain enabled

**Pass Criteria:**
- ✅ Error message displayed
- ✅ Inputs still enabled
- ✅ No status badge added

---

### UT-FORM-005: submitAllRatings() - Valid Ratings
**Function:** `submitAllRatings()`

**Test Setup:**
```javascript
// Fill some ratings
document.querySelector('input[name="rating"][data-rm="RM001"]').value = 8;
document.querySelector('input[name="rating"][data-rm="RM002"]').value = 9;
```

**Execution:**
```javascript
submitAllRatings();
// Click confirm in dialog
document.querySelector('.confirm-dialog button.primary').click();
```

**Expected Behavior:**
- All rating inputs disabled (readonly=true or disabled=true)
- All comment inputs disabled
- Status cells updated to "Submitted" badge (green)
- Submit button disabled
- Success notification shown

**Verification Steps:**
```javascript
const statusCells = document.querySelectorAll('table tr td:nth-child(6)');
statusCells.forEach(cell => {
  console.log('Badge:', cell.querySelector('.badge').className);
});

const inputs = document.querySelectorAll('input[type="number"][name="rating"]');
console.log('All inputs disabled:', Array.from(inputs).every(i => i.disabled || i.readOnly));
```

**Pass Criteria:**
- ✅ All inputs disabled
- ✅ All badges updated
- ✅ Button disabled
- ✅ Success notification shown

---

## Test 2: Row Manipulation Functions

### UT-DOM-001: insertAdjacentHTML() - Row Creation
**Test Scenario:** Create parameter row in #all-params

**Test Setup:**
```javascript
const newRow = `
  <tr>
    <td><strong>TEST_PARAM</strong></td>
    <td>String</td>
    <td>Val1,Val2</td>
    <td><span class="badge badge-active">Live</span></td>
    <td><button onclick="editParam()">Edit</button></td>
  </tr>
`;
const tbody = document.querySelector('#all-params tbody');
const rowsBefore = tbody.querySelectorAll('tr').length;
```

**Execution:**
```javascript
tbody.insertAdjacentHTML('beforeend', newRow);
```

**Expected Behavior:**
- Row appears at end of tbody
- All cells contain correct content
- Button is clickable
- No HTML injection

**Verification Steps:**
```javascript
const rowsAfter = tbody.querySelectorAll('tr').length;
const lastRow = tbody.querySelector('tr:last-child');
console.log('Row added:', rowsAfter === rowsBefore + 1);
console.log('Content preserved:', lastRow.cells[0].textContent.includes('TEST_PARAM'));
console.log('Button functional:', lastRow.querySelector('button') !== null);
```

**Pass Criteria:**
- ✅ Row count increased
- ✅ Content preserved
- ✅ Positioning correct (at end)
- ✅ No HTML errors

---

### UT-DOM-002: .remove() - Row Deletion
**Test Scenario:** Delete parameter from table

**Test Setup:**
```javascript
// Add a row first
const tbody = document.querySelector('#all-params tbody');
const testRow = document.createElement('tr');
testRow.innerHTML = `<td>TEMP</td><td>Test</td><td>Data</td>`;
tbody.appendChild(testRow);
const rowsBefore = tbody.querySelectorAll('tr').length;
```

**Execution:**
```javascript
testRow.remove();
```

**Expected Behavior:**
- Row removed from DOM
- Row count decreased by 1
- Remaining rows intact
- No errors

**Verification Steps:**
```javascript
const rowsAfter = tbody.querySelectorAll('tr').length;
console.log('Row removed:', rowsAfter === rowsBefore - 1);
console.log('Row exists:', document.contains(testRow)); // Should be false
```

**Pass Criteria:**
- ✅ Row removed from DOM
- ✅ Row count correct
- ✅ Other rows unaffected

---

### UT-DOM-003: Array.find() - Row Location
**Test Scenario:** Locate parameter by name

**Test Setup:**
```javascript
const tbody = document.querySelector('#all-params tbody');
const rows = Array.from(tbody.querySelectorAll('tr'));
```

**Execution:**
```javascript
const targetRow = rows.find(row => 
  row.querySelector('td strong').textContent === 'MAX_APE'
);
```

**Expected Behavior:**
- Correct row found
- Returns null if not found
- Case-sensitive matching

**Verification Steps:**
```javascript
console.log('Found correct row:', targetRow !== undefined);
console.log('Row content:', targetRow?.cells[0].textContent);
```

**Pass Criteria:**
- ✅ Correct row located
- ✅ Returns falsy if not found
- ✅ No errors

---

### UT-DOM-004: Badge Status Update
**Test Scenario:** Change parameter status from Pending to Active

**Test Setup:**
```javascript
const row = document.querySelector('tr:has(td strong:contains("MIN_APE"))');
const statusCell = row.cells[3];
```

**Execution:**
```javascript
statusCell.innerHTML = '<span class="badge badge-active">Live</span>';
```

**Expected Behavior:**
- Badge class changes from badge-pending to badge-active
- Background changes from blue to green
- Text updates to "Live"

**Verification Steps:**
```javascript
const badge = statusCell.querySelector('.badge');
console.log('Badge classes:', badge.className);
console.log('Has active class:', badge.classList.contains('badge-active'));
console.log('Text is "Live":', badge.textContent.trim() === 'Live');
```

**Pass Criteria:**
- ✅ Correct badge class applied
- ✅ Visual change (background color)
- ✅ Text updated

---

## Test 3: Calculation Functions

### UT-CALC-001: Achievement Percentage (Single KPI)
**Function:** Achievement calculation: `(actual/target)*100`

**Test Case:** APE Achievement
```javascript
const actual = 110000;
const target = 120000;
const achievement = (actual / target) * 100;
```

**Expected Behavior:**
```
achievement = (110000 / 120000) * 100 = 91.6667%
```

**Verification:**
```javascript
console.log('APE Achievement:', achievement.toFixed(2)); // Should be 91.67
```

**Pass Criteria:**
- ✅ Result: 91.67% ± 0.01

---

### UT-CALC-002: Weighted Score
**Function:** Weighted goal seek calculation

**Test Setup:**
```javascript
const apeAchievement = 91.67;
const partnersAchievement = 80.00;
const activationAchievement = 90.00;
const ratingScore = 80.00;

const weights = {
  ape: 0.40,
  partners: 0.25,
  activation: 0.25,
  rating: 0.10
};
```

**Execution:**
```javascript
const weightedScore = 
  (apeAchievement * weights.ape) +
  (partnersAchievement * weights.partners) +
  (activationAchievement * weights.activation) +
  (ratingScore * weights.rating);
```

**Expected Calculation:**
```
= (91.67 * 0.40) + (80 * 0.25) + (90 * 0.25) + (80 * 0.10)
= 36.668 + 20 + 22.5 + 8
= 87.168
```

**Pass Criteria:**
- ✅ Result: 87.17 ± 0.01

---

### UT-CALC-003: Band Mapping from Score
**Function:** Score to band label mapping

**Test Cases:**
```javascript
const bandMapping = {
  0: 'Band 1',
  20: 'Band 2',
  40: 'Band 3',
  60: 'Band 4',
  80: 'Band 5',
  100: 'Band 6'
};

function getband(score) {
  if (score >= 80) return 'Band 6';
  if (score >= 60) return 'Band 5';
  if (score >= 40) return 'Band 4';
  if (score >= 20) return 'Band 3';
  return 'Band 2';
}
```

**Test Scenarios:**
```javascript
console.log(getBand(87.17)); // Should be 'Band 6' (≥80)
console.log(getBand(75.00)); // Should be 'Band 5' (≥60)
console.log(getBand(30.00)); // Should be 'Band 3' (≥20)
console.log(getBand(5.00));  // Should be 'Band 2' (<20)
```

**Pass Criteria:**
- ✅ All scores map to correct bands

---

### UT-CALC-004: Reverse Goal Seek
**Function:** Calculate required APE for target score

**Test Setup:**
```javascript
const targetScore = 75;
const assumedPartnersAchievement = 100; // 100%
const assumedRatingScore = 80; // 80%

const otherContribution = 
  (assumedPartnersAchievement * 0.25) +
  (assumedPartnersAchievement * 0.25) +
  (assumedRatingScore * 0.10);
```

**Calculation:**
```
otherContribution = (100 * 0.25) + (100 * 0.25) + (80 * 0.10)
                  = 25 + 25 + 8
                  = 58

requiredAPEScore = (targetScore - otherContribution) / 0.40
                 = (75 - 58) / 0.40
                 = 17 / 0.40
                 = 42.5%

requiredAPE = (requiredAPEScore / 100) * targetAPE
            = (42.5 / 100) * 120000
            = 51000

currentAPE = 104660
delta = requiredAPE - currentAPE
      = 51000 - 104660
      = -53660
```

**Execution:**
```javascript
const targetAPE = 120000;
const requiredAPEActual = (requiredAPEScore / 100) * targetAPE;
const delta = requiredAPEActual - currentAPE;
```

**Pass Criteria:**
- ✅ requiredAPE: 51000 ± 100
- ✅ delta: -53660 ± 100

---

### UT-CALC-005: Reverse Goal Seek - Target 100
**Test Scenario:** Maximum target score

**Setup:**
```javascript
const targetScore = 100;
const otherContribution = 58; // From previous calculation
const requiredAPEScore = (100 - 58) / 0.40; // = 105
const requiredAPE = (105 / 100) * 120000; // = 126000
```

**Expected Result:**
- requiredAPE: 126000
- delta: 21340

**Pass Criteria:**
- ✅ Calculation correct for maximum target

---

## Test 4: State Management

### UT-STATE-001: currentUserRole Update
**Test Scenario:** Login sets global role variable

**Setup:**
```javascript
let currentUserRole = null;

function doLogin(role) {
  currentUserRole = role;
  // ... show screens ...
}
```

**Execution:**
```javascript
doLogin('SUPER_ADMIN');
console.log('Role set:', currentUserRole);
```

**Pass Criteria:**
- ✅ currentUserRole === 'SUPER_ADMIN'

---

### UT-STATE-002: Modal Data Attributes
**Test Scenario:** Store manager name in drawer data attribute

**Setup:**
```javascript
const drawer = document.getElementById('ratings-drawer');
drawer.dataset.managerName = 'John Doe';
```

**Retrieval:**
```javascript
const managerName = drawer.dataset.managerName;
```

**Pass Criteria:**
- ✅ Data retrieved correctly: 'John Doe'

---

## Test Execution Tools

### Browser Console Testing
```javascript
// Run all calculations
const tests = {
  apeAchievement: (110000 / 120000) * 100,
  weightedScore: (91.67 * 0.40) + (80 * 0.25) + (90 * 0.25) + (80 * 0.10),
  band: getBand(87.17),
  reverseAPE: (42.5 / 100) * 120000,
  delta: 51000 - 104660
};
console.table(tests);
```

### DOM Testing Tools
```javascript
// Check all rows created
function testRowCreation() {
  const table = document.querySelector('#all-params tbody');
  console.log('Total rows:', table.querySelectorAll('tr').length);
}

// Check all badges
function testBadges() {
  const badges = document.querySelectorAll('.badge');
  console.log('Total badges:', badges.length);
  badges.forEach(b => console.log(b.className));
}
```

---

## Sign-Off Criteria

All unit tests pass when:
- ✅ All form data collected correctly
- ✅ All row manipulations work
- ✅ All calculations accurate to ± 0.01
- ✅ All state changes tracked
- ✅ No console errors during testing
