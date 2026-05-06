# UI/UX Testing — Comprehensive Test Cases

## Purpose
Verify visual presentation, user experience, and design system compliance across all viewport sizes and browsers.

---

## Responsive Design Testing

### RT-RESPONSIVE-001: Mobile Layout (375px)
**Viewport:** 375px × 812px (iPhone SE)

**Test Steps:**
1. Resize browser to 375×812
2. Load application
3. Verify layout reflows to single column
4. Test navigation (sidebar collapse or drawer)
5. Test modals (full-width or adjusted)
6. Test tables (horizontal scroll or restructured)
7. Test buttons (touch-friendly size: 44px minimum)

**Expected Behavior:**
- ✅ No horizontal scroll
- ✅ All content accessible without panning
- ✅ Navigation accessible and usable
- ✅ Modals readable on small screen
- ✅ Form inputs finger-friendly (padding, size)
- ✅ Buttons at least 44×44px for touch
- ✅ Text readable (minimum 14px)
- ✅ Spacing appropriate for mobile

**Specific Checks:**
```
[ ] Sidebar collapsed or hidden (hamburger menu visible)
[ ] Navigation items stack vertically
[ ] Modal width ≤ 95% of viewport
[ ] Form fields full width (with padding)
[ ] Buttons full width or side-by-side with minimum 8px gap
[ ] Tables use horizontal scroll with sticky first column, OR
[ ] Tables restructured to vertical stack (card-based layout)
[ ] Badge sizing still readable
[ ] No text truncation (unless intentional)
```

**Status:** 🔄 PENDING

---

### RT-RESPONSIVE-002: Tablet Layout (768px)
**Viewport:** 768px × 1024px (iPad)

**Test Steps:**
1. Resize to 768×1024
2. Verify two-column layout if applicable
3. Test sidebar (visible, not collapsed)
4. Test modals (centered, appropriate width)
5. Test tables (more columns visible)
6. Test grid layouts

**Expected Behavior:**
- ✅ Sidebar visible (150-200px width)
- ✅ Content area responsive
- ✅ Modals ~90% viewport width, centered
- ✅ Tables show more columns
- ✅ Spacing appropriate for medium screen
- ✅ Form fields appropriately sized
- ✅ No text overflow

**Specific Checks:**
```
[ ] Sidebar visible and functional
[ ] Main content area proper width
[ ] Modal readable without zooming
[ ] Tables show at least 4-5 columns
[ ] Touch targets still adequate (minimum 40px)
[ ] Padding between elements appropriate
[ ] Grid layouts display 2 columns where applicable
```

**Status:** 🔄 PENDING

---

### RT-RESPONSIVE-003: Desktop Layout (1280px+)
**Viewport:** 1280px × 720px or larger

**Test Steps:**
1. Resize to 1280×720 or full screen
2. Verify full layout visible
3. Test sidebar (full width, all labels visible)
4. Test modals (centered, appropriate width ~500-600px)
5. Test tables (all columns visible without horizontal scroll)
6. Test multi-column grids

**Expected Behavior:**
- ✅ Full layout visible
- ✅ No horizontal scroll
- ✅ Sidebar fully visible with labels
- ✅ Main content area ample
- ✅ Tables readable without scroll
- ✅ Modals appropriately sized
- ✅ Spacing comfortable for reading

**Specific Checks:**
```
[ ] Sidebar fully expanded (200-280px)
[ ] All nav item text visible
[ ] Content area ≥ 60% of viewport
[ ] Modal width 500-600px
[ ] Tables show all columns
[ ] Margin and padding appropriate
[ ] No content bunched or stretched
```

**Status:** 🔄 PENDING

---

## Visual Design Testing

### RT-VISUAL-001: Color Palette Consistency
**Test Steps:**
1. Login and navigate each screen
2. Identify primary color usage (#00296d - dark blue)
3. Identify secondary color usage (#4f5f7b - muted blue)
4. Check badge colors:
   - Active (green): #adf1ca background, #003521 text
   - Pending (blue): #cdddff background, #00296d text
   - Draft (orange): #fff3e0 background, #e65100 text
   - Archived (gray): #e1e2e5 background, #434652 text
   - Error (red): #ffdad6 background, #93000a text

**Expected Results:**
- ✅ Primary color used for:
  - Active nav items
  - Primary buttons
  - Links
  - Active badges
- ✅ Secondary color used for:
  - Body text
  - Secondary elements
  - Muted content
- ✅ All badge colors match specification
- ✅ Color contrast meets WCAG AA standard

**Verification:**
```javascript
// Check primary color usage
const primaryElements = document.querySelectorAll('[style*="#00296d"]');
console.log('Primary color count:', primaryElements.length);

// Check badge colors
const badges = document.querySelectorAll('.badge');
badges.forEach(b => {
  const classes = b.className;
  console.log('Badge:', classes);
});
```

**Status:** 🔄 PENDING

---

### RT-VISUAL-002: Typography Consistency
**Test Steps:**
1. Verify headline font (Manrope) on all h1-h6 elements
2. Verify body font (DM Sans) on all p, td, label elements
3. Check font sizes:
   - h1: 28px
   - h2: 24px
   - h3: 20px
   - h4: 18px
   - h5: 16px
   - h6: 14px
   - Body: 14px
   - Small text: 12px
4. Check font weights:
   - Headlines: 600, 700
   - Body: 400, 500, 600
5. Check line heights (should be 1.5-1.75)

**Expected Results:**
- ✅ All headlines use Manrope
- ✅ All body text uses DM Sans
- ✅ Font sizes follow hierarchy
- ✅ Font weights appropriate
- ✅ Line heights readable

**Verification:**
```javascript
// Check fonts
document.querySelectorAll('h1,h2,h3,h4,h5,h6').forEach(h => {
  const style = window.getComputedStyle(h);
  console.log(h.tagName, {
    font: style.fontFamily,
    size: style.fontSize,
    weight: style.fontWeight
  });
});

// Check body font
document.querySelectorAll('p').forEach(p => {
  const style = window.getComputedStyle(p);
  console.log('P:', { font: style.fontFamily, size: style.fontSize });
});
```

**Status:** 🔄 PENDING

---

### RT-VISUAL-003: Icon Consistency
**Test Steps:**
1. Verify all icons use Material Symbols Outlined
2. Check icon sizes:
   - Navigation: 20px
   - Buttons/cards: 16px
   - Modals: 16px
3. Check icon weight/fill:
   - Outline icons: FILL 0 (not solid)
   - Navigation icons: weight 400
4. Verify icon colors match text

**Expected Results:**
- ✅ All icons Material Symbols Outlined
- ✅ Correct sizes per context
- ✅ Outline style (not solid)
- ✅ Colors match adjacent text
- ✅ No missing icons

**Verification:**
```javascript
// Check icon font
document.querySelectorAll('.material-symbols-outlined').forEach(icon => {
  const style = window.getComputedStyle(icon);
  console.log('Icon:', {
    font: style.fontFamily,
    size: style.fontSize,
    color: style.color
  });
});
```

**Status:** 🔄 PENDING

---

### RT-VISUAL-004: Spacing & Padding Consistency
**Test Steps:**
1. Measure padding on components:
   - Card padding: 20px (5 × 4px base)
   - Button padding: 12px 16px
   - Input padding: 12px
   - Modal padding: 20-24px
   - Sidebar padding: 16px
2. Measure gaps in flex layouts:
   - Item gaps: 8px, 12px, 16px
   - Section gaps: 20px, 24px
3. Check margin consistency
4. Verify alignment to 4px/8px grid

**Expected Results:**
- ✅ All padding values follow 4px increments (4, 8, 12, 16, 20, 24)
- ✅ Spacing consistent within component types
- ✅ No odd spacing values (3px, 5px, 7px, etc.)
- ✅ Flex gaps standard values
- ✅ Margins follow grid

**Status:** 🔄 PENDING

---

### RT-VISUAL-005: Border Radius Consistency
**Test Steps:**
1. Check nav items: 12px
2. Check cards: 16px
3. Check badges: 999px (full round)
4. Check button border-radius: 12px or 16px
5. Check input border-radius: 12px

**Expected Results:**
- ✅ All nav items: 12px
- ✅ All cards: 16px
- ✅ All badges: 999px (round)
- ✅ Consistency within component types
- ✅ No random border radius values

**Status:** 🔄 PENDING

---

## Component-Level UI Testing

### RT-COMPONENT-001: Button Styling
**Test Steps:**
1. Primary button (.btn-primary)
   - Background: #00296d (primary blue)
   - Text: white
   - Padding: 12px 16px
   - Border-radius: 12px
   - Hover: darker blue or shadow increase
   - Active: darker still
2. Secondary button (.btn-secondary)
   - Background: light (surface-container)
   - Text: #00296d
   - Border: 1px outline
3. Ghost button (.btn-ghost)
   - Background: transparent
   - Text: #00296d
   - Hover: light background

**Expected:**
- ✅ Button styling matches design
- ✅ Hover states visible and obvious
- ✅ Active states clear
- ✅ All button types consistent
- ✅ Text centered and readable

**Status:** 🔄 PENDING

---

### RT-COMPONENT-002: Input Field Styling
**Test Steps:**
1. Verify input style:
   - Background: white or light surface
   - Border: 1px #e7e8eb (outline-variant)
   - Padding: 12px
   - Border-radius: 12px
   - Font: DM Sans, 14px
2. Focus state:
   - Border color: #00296d (primary)
   - Shadow: subtle focus ring
3. Disabled state:
   - Background: lighter (#f2f4f6)
   - Color: grayed out (#747783)

**Expected:**
- ✅ All inputs consistent style
- ✅ Focus visible and accessible
- ✅ Disabled state clear
- ✅ Placeholder text helpful
- ✅ No misaligned inputs

**Status:** 🔄 PENDING

---

### RT-COMPONENT-003: Card Styling
**Test Steps:**
1. Check card background: white (#ffffff)
2. Check card border: 1px #e7e8eb
3. Check card border-radius: 16px
4. Check card padding: 20px
5. Check card shadow: subtle (optional)
6. Verify no card styling regressions

**Expected:**
- ✅ All cards consistent white background
- ✅ Subtle border visible
- ✅ Proper border-radius
- ✅ Internal padding applied
- ✅ No layout shift in cards

**Status:** 🔄 PENDING

---

### RT-COMPONENT-004: Badge Styling
**Test Steps:**
1. badge-active (green): #adf1ca bg, #003521 text
2. badge-pending (blue): #cdddff bg, #00296d text
3. badge-draft (orange): #fff3e0 bg, #e65100 text
4. badge-archived (gray): #e1e2e5 bg, #434652 text
5. badge-error (red): #ffdad6 bg, #93000a text
6. Check size: 11px font, 3px 10px padding, border-radius 999px
7. Check all badge instances display correctly

**Expected:**
- ✅ All badge colors correct
- ✅ All badges same size
- ✅ Text readable on background
- ✅ Border-radius creates pill shape
- ✅ Consistent styling throughout app

**Status:** 🔄 PENDING

---

### RT-COMPONENT-005: Modal/Dialog Styling
**Test Steps:**
1. Open any modal/dialog
2. Check:
   - Modal centered on screen
   - Modal width appropriate (~500px on desktop)
   - Modal has shadow/elevation
   - Modal background: white
   - Modal border-radius: 16px
   - Modal padding: 20px
   - Overlay: dark semi-transparent background
   - Overlay clickable to close
   - Close button positioned (top-right)
3. Check on different viewport sizes

**Expected:**
- ✅ Modal centered
- ✅ Modal properly sized
- ✅ Overlay visible
- ✅ Close button obvious
- ✅ Responsive on mobile/tablet
- ✅ No layout issues

**Status:** 🔄 PENDING

---

### RT-COMPONENT-006: Table Styling
**Test Steps:**
1. Check table header:
   - Background: surface-container (#eceef0)
   - Text: bold, darker color
   - Padding: 12px
   - Border-bottom: 1px #e7e8eb
2. Check table rows:
   - Background: white (alternating rows optional)
   - Padding: 12px
   - Border-bottom: 1px #e7e8eb
3. Check alignment:
   - Headers centered
   - Rows align with headers
   - No cell misalignment
4. Check action buttons:
   - Positioned in last column
   - Properly spaced
   - Clickable

**Expected:**
- ✅ Table readable
- ✅ Headers align with columns
- ✅ Rows properly formatted
- ✅ Spacing consistent
- ✅ Action buttons accessible
- ✅ Long content handled (wrap/truncate)

**Status:** 🔄 PENDING

---

## Interaction & Animation Testing

### RT-INTERACTION-001: Hover States
**Test Steps:**
1. Hover over nav items
   - Verify background color change
   - Verify text color change (if applicable)
   - Verify smooth transition (0.15s)
2. Hover over buttons
   - Verify color/shadow change
   - Verify cursor: pointer
3. Hover over links (if any)
   - Verify underline or color change
4. Hover over table rows
   - Verify highlight (if applicable)

**Expected:**
- ✅ All hoverable elements show feedback
- ✅ Transitions smooth (0.15-0.3s)
- ✅ Hover states obvious
- ✅ No jarring changes
- ✅ Cursor changes appropriately

**Status:** 🔄 PENDING

---

### RT-INTERACTION-002: Focus States
**Test Steps:**
1. Tab through form inputs
2. Verify focus ring visible on:
   - Input fields
   - Buttons
   - Links
   - Form controls
3. Check focus ring color (should be primary blue)
4. Check focus ring not obscured

**Expected:**
- ✅ Focus visible for keyboard users
- ✅ Focus ring color consistent (#00296d)
- ✅ Focus ring at least 2px
- ✅ Sufficient contrast
- ✅ Focus ring not cut off

**Status:** 🔄 PENDING

---

### RT-INTERACTION-003: Form Interactions
**Test Steps:**
1. Click input field
   - Verify border color changes to primary
   - Verify text cursor appears
2. Type in input
   - Verify text appears
   - Verify placeholder fades (if applicable)
3. Leave input (blur)
   - Verify border returns to normal
4. Disable input
   - Verify disabled styling applied
   - Verify input no longer editable

**Expected:**
- ✅ All inputs respond to interaction
- ✅ Focus/blur states clear
- ✅ Disabled state obvious
- ✅ Placeholder helpful
- ✅ No layout shift on focus

**Status:** 🔄 PENDING

---

## Accessibility Testing

### RT-A11Y-001: Color Contrast
**Test Steps:**
1. Use contrast checker tool (WebAIM, Color Contrast Analyzer)
2. Check:
   - Text on background (WCAG AA: 4.5:1 for normal, 3:1 for large)
   - Badges (text on background)
   - Links (text on background)
   - Buttons (text on background)
   - Form labels

**Expected:**
- ✅ All text: WCAG AA compliant (4.5:1 minimum)
- ✅ All badges: sufficient contrast
- ✅ All interactive elements: sufficient contrast
- ✅ Error messages clearly visible

**Status:** 🔄 PENDING

---

### RT-A11Y-002: Keyboard Navigation
**Test Steps:**
1. Tab through entire page
2. Verify tab order logical (left-to-right, top-to-bottom)
3. Verify all interactive elements reachable by keyboard:
   - Buttons
   - Links
   - Form inputs
   - Modal controls
4. Verify Escape closes modals
5. Verify Enter submits forms

**Expected:**
- ✅ All interactive elements keyboard-accessible
- ✅ Tab order logical
- ✅ Focus visible
- ✅ No keyboard traps
- ✅ Standard shortcuts work (Escape, Enter)

**Status:** 🔄 PENDING

---

### RT-A11Y-003: Screen Reader Compatibility
**Test Steps:**
1. Use screen reader (NVDA, JAWS, or macOS VoiceOver)
2. Navigate page
3. Verify:
   - Headings announced correctly
   - Form labels associated with inputs
   - Buttons have text or aria-label
   - Images have alt text (if any)
   - Tables have proper header/row associations
   - Badges have meaningful text

**Expected:**
- ✅ All content readable by screen reader
- ✅ Form labels properly associated
- ✅ Buttons identifiable
- ✅ Navigation structure clear
- ✅ Tables understandable

**Status:** 🔄 PENDING

---

## Notification & Feedback Testing

### RT-FEEDBACK-001: Success Notifications
**Test Steps:**
1. Perform successful action (create, update, approve)
2. Verify notification:
   - Appears (typically top-right)
   - Shows success message (green, checkmark icon)
   - Readable and prominent
   - Auto-dismisses after ~3-5 seconds
   - Doesn't overlay critical content

**Expected:**
- ✅ Notification visible
- ✅ Success styling clear (green)
- ✅ Message relevant to action
- ✅ Duration appropriate
- ✅ No notification pile-up

**Status:** 🔄 PENDING

---

### RT-FEEDBACK-002: Error Notifications
**Test Steps:**
1. Perform invalid action (missing field, invalid input)
2. Verify notification:
   - Error message displayed
   - Error styling clear (red)
   - Location obvious
   - Message helpful and specific
   - Inline errors on form fields (if applicable)

**Expected:**
- ✅ Error clearly visible
- ✅ Error message specific
- ✅ Error color distinct (red)
- ✅ Form error highlights
- ✅ Solution suggested if possible

**Status:** 🔄 PENDING

---

### RT-FEEDBACK-003: Form Validation Feedback
**Test Steps:**
1. Fill form with invalid data
2. Try to submit
3. Verify feedback:
   - Field highlights (red border or background)
   - Error message appears
   - Message specific (not just "invalid")
   - User knows how to fix
4. Fix field and re-test

**Expected:**
- ✅ Invalid fields clearly marked
- ✅ Error messages helpful
- ✅ Validation happens at right time
- ✅ User can easily correct

**Status:** 🔄 PENDING

---

## Loading & Performance Indicators

### RT-PERF-IND-001: Page Load Indication
**Test Steps:**
1. Load application
2. Verify user sees loading indicator (if applicable)
3. Content loads smoothly
4. No blank screen
5. Page responsive after load

**Expected:**
- ✅ No blank white screen
- ✅ Content loads in <2 seconds
- ✅ Page responsive after load
- ✅ Fonts loaded (no FOUT - Flash of Unstyled Text)

**Status:** 🔄 PENDING

---

## Print Style Testing

### RT-PRINT-001: Print Stylesheet
**Test Steps:**
1. Open any screen
2. Press Ctrl+P (or Cmd+P) for print preview
3. Verify:
   - Essential content visible
   - Sidebar hidden or minimal
   - Colors appropriate for print (black text on white)
   - Modals/overlays not printed
   - Page breaks logical
   - No content cut off

**Expected:**
- ✅ Printable content clear
- ✅ No extraneous elements
- ✅ Good print-specific styling
- ✅ Page layout sensible

**Status:** 🔄 PENDING

---

## Cross-Browser Visual Testing

### RT-BROWSER-VISUAL-001: Chrome Latest
**Test Steps:**
1. Open in Chrome (latest version)
2. Run all visual tests above
3. Compare rendered output
4. Check console for warnings

**Status:** 🔄 PENDING

---

### RT-BROWSER-VISUAL-002: Firefox Latest
**Test Steps:**
1. Open in Firefox (latest version)
2. Run visual smoke tests
3. Compare rendering

**Status:** 🔄 PENDING

---

### RT-BROWSER-VISUAL-003: Safari Latest
**Test Steps:**
1. Open in Safari (latest version)
2. Run visual smoke tests
3. Compare rendering

**Status:** 🔄 PENDING

---

## Summary

| Category | Tests | Status |
|----------|-------|--------|
| Responsive | 3 | 🔄 PENDING |
| Visual Design | 5 | 🔄 PENDING |
| Components | 6 | 🔄 PENDING |
| Interaction | 3 | 🔄 PENDING |
| Accessibility | 3 | 🔄 PENDING |
| Feedback | 3 | 🔄 PENDING |
| Performance | 1 | 🔄 PENDING |
| Print | 1 | 🔄 PENDING |
| Browser | 3 | 🔄 PENDING |
| **TOTAL** | **28** | **🔄 PENDING** |

---

## UI/UX Testing Checklist

Before sign-off, verify:

- [ ] All responsive breakpoints tested (375, 768, 1280px)
- [ ] All colors match design tokens
- [ ] All typography correct (Manrope/DM Sans)
- [ ] All spacing follows 4px grid
- [ ] All icons are Material Symbols Outlined
- [ ] All border radius values correct
- [ ] All buttons functional with visible states
- [ ] All inputs properly styled and functional
- [ ] All cards styled consistently
- [ ] All badges colored correctly
- [ ] All modals properly centered and responsive
- [ ] All tables well-formatted
- [ ] All hover states visible
- [ ] All focus states visible and accessible
- [ ] All keyboard navigation works
- [ ] Color contrast WCAG AA compliant
- [ ] Success/error notifications functional
- [ ] Form validation feedback clear
- [ ] No visual regressions from previous versions
- [ ] Looks good in Chrome, Firefox, Safari
