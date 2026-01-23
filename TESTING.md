# Testing Guide

## Manual Testing Checklist

### 1. Participant Management

#### Add Participant - Annual Salary
- [ ] Enter name "John Doe"
- [ ] Select "Annual Salary"
- [ ] Enter 100000
- [ ] Click "+ Add"
- [ ] Verify participant appears in list
- [ ] Verify hourly rate shows $48.08/hr (100000/2080)
- [ ] Verify participant count increases
- [ ] Verify hourly rate display updates

#### Add Participant - Hourly Rate
- [ ] Leave name blank
- [ ] Select "Hourly Rate"
- [ ] Enter 75
- [ ] Click "+ Add"
- [ ] Verify participant appears as "Hourly Employee"
- [ ] Verify hourly rate shows $75.00/hr

#### Add Multiple Participants
- [ ] Add 5 participants with different salaries
- [ ] Verify all appear in list
- [ ] Verify total hourly rate is sum of all rates
- [ ] Verify participant count is correct

#### Remove Participant
- [ ] Click × button on a participant
- [ ] Verify participant is removed
- [ ] Verify counts update
- [ ] Verify hourly rate recalculates

#### Validation
- [ ] Try to add participant with no salary amount
- [ ] Should focus on salary input
- [ ] Try to start meeting with 0 participants
- [ ] Button should be disabled

#### Quick Presets
- [ ] Click "Small Team" preset
- [ ] Verify 5 participants added
- [ ] Click "Engineering Team" preset
- [ ] Verify previous participants replaced
- [ ] Verify 8 new participants added
- [ ] Try each preset button

### 2. Meeting Timer

#### Start Meeting
- [ ] Add at least 2 participants
- [ ] Click "Start Meeting"
- [ ] Verify screen changes to meeting view
- [ ] Verify timer shows 00:00:00
- [ ] Verify timer starts counting up
- [ ] Verify cost starts at $0.00
- [ ] Verify cost increases smoothly

#### Timer Accuracy
- [ ] Let meeting run for 60 seconds
- [ ] Verify timer shows 00:01:00
- [ ] Calculate expected cost manually
- [ ] Verify cost matches expected (within $0.10)

#### Pause/Resume
- [ ] Click "Pause" button
- [ ] Verify timer stops
- [ ] Verify button text changes to "Resume"
- [ ] Verify cost stops increasing
- [ ] Wait 5 seconds
- [ ] Click "Resume"
- [ ] Verify timer continues from where it stopped
- [ ] Verify cost continues calculating correctly

#### Multiple Pause/Resume Cycles
- [ ] Pause and resume 3 times
- [ ] Verify timer accuracy maintained
- [ ] Verify cost calculation remains correct

### 3. Cost Calculations

#### Single Participant Test
- [ ] Add 1 participant: $120,000/year ($57.69/hr)
- [ ] Run meeting for 1 minute
- [ ] Expected cost: $0.96
- [ ] Verify actual cost matches

#### Multiple Participants Test
- [ ] Add 3 participants:
  - $80,000/year ($38.46/hr)
  - $100,000/year ($48.08/hr)
  - $120,000/year ($57.69/hr)
- [ ] Total hourly: $144.23/hr
- [ ] Run for 1 minute
- [ ] Expected cost: $2.40
- [ ] Verify accuracy

#### Long Meeting Test
- [ ] Add preset "Engineering Team" (8 × $100k = $384.62/hr)
- [ ] Run for 30 minutes
- [ ] Expected cost: $192.31
- [ ] Verify accuracy

### 4. Summary Screen

#### End Meeting
- [ ] Run a meeting for 2-3 minutes
- [ ] Click "End Meeting"
- [ ] Verify screen changes to summary
- [ ] Verify total cost is correct
- [ ] Verify duration matches timer
- [ ] Verify participant count is correct
- [ ] Verify cost per minute is correct

#### Summary Messages
- [ ] Meeting < $50: Should show efficiency message
- [ ] Meeting $50-200: Should show standard message
- [ ] Meeting $200-500: Should show significant message
- [ ] Meeting $500-1000: Should show high-cost message
- [ ] Meeting > $1000: Should show very expensive message

#### Copy Summary
- [ ] Click "Copy Summary" button
- [ ] Verify button text changes to "✓ Copied!"
- [ ] Paste into text editor
- [ ] Verify summary contains:
  - Total cost
  - Duration
  - Participant count
  - Cost per minute

#### New Meeting
- [ ] Click "Calculate Another Meeting"
- [ ] Verify returns to setup screen
- [ ] Verify all participants cleared
- [ ] Verify ready for new calculation

### 5. Responsive Design

#### Desktop (1920×1080)
- [ ] All elements visible
- [ ] No horizontal scroll
- [ ] Preset buttons in grid
- [ ] Summary stats in 2 columns

#### Tablet (768×1024)
- [ ] Layout adjusts appropriately
- [ ] Buttons remain clickable
- [ ] Text remains readable

#### Mobile (375×667)
- [ ] Preset buttons stack to 2 columns
- [ ] Form fields stack vertically
- [ ] Cost display remains prominent
- [ ] Summary stats stack to 1 column
- [ ] All buttons full width
- [ ] No horizontal scroll

### 6. Browser Compatibility

#### Chrome
- [ ] All features work
- [ ] Animations smooth
- [ ] No console errors

#### Firefox
- [ ] All features work
- [ ] Animations smooth
- [ ] No console errors

#### Safari
- [ ] All features work
- [ ] Animations smooth
- [ ] No console errors

#### Edge
- [ ] All features work
- [ ] Animations smooth
- [ ] No console errors

### 7. Performance

#### Load Time
- [ ] Initial page load < 2 seconds
- [ ] No render blocking resources
- [ ] All assets load properly

#### Runtime Performance
- [ ] Cost counter updates smoothly (60fps)
- [ ] No lag when adding participants
- [ ] No lag with 50+ participants
- [ ] Timer never stutters

### 8. Accessibility

#### Keyboard Navigation
- [ ] Tab through all form fields
- [ ] Tab to all buttons
- [ ] Enter key submits participant
- [ ] Space/Enter activates buttons

#### Screen Reader (Optional)
- [ ] Form labels are announced
- [ ] Button purposes are clear
- [ ] Cost updates are announced

### 9. Edge Cases

#### Extreme Values
- [ ] Add participant with $1,000,000 salary
- [ ] Verify no display issues
- [ ] Add participant with $10/hour
- [ ] Verify calculations work
- [ ] Add 100 participants
- [ ] Verify performance remains good

#### Special Characters
- [ ] Add participant name with emoji "👨‍💻 Developer"
- [ ] Verify displays correctly
- [ ] Add participant with special chars "O'Brien"
- [ ] Verify no errors

#### Zero and Negative
- [ ] Try to add $0 salary
- [ ] Should be prevented
- [ ] Try to add negative salary
- [ ] Should be prevented or handled

#### Very Long Meetings
- [ ] Run meeting for 1+ hours
- [ ] Verify timer still accurate
- [ ] Verify cost still calculating correctly
- [ ] Verify no memory leaks

### 10. Data Persistence

#### Refresh Behavior
- [ ] Add participants
- [ ] Refresh page
- [ ] Verify participants are cleared (expected - no persistence)
- [ ] No errors on refresh

#### Multiple Tabs
- [ ] Open app in 2 tabs
- [ ] Verify each operates independently
- [ ] No cross-tab interference

## Automated Testing (Future)

For a production version, consider:
- Unit tests for calculation functions
- Integration tests for user flows
- E2E tests with Playwright/Cypress
- Performance benchmarks
- Accessibility audits with axe-core

## Bug Reporting Template

When reporting bugs, include:
1. Browser and version
2. Device type (desktop/mobile)
3. Steps to reproduce
4. Expected behavior
5. Actual behavior
6. Screenshots if applicable
7. Console errors if any

## Performance Benchmarks

Target metrics:
- **First Contentful Paint**: < 1s
- **Largest Contentful Paint**: < 2s
- **Time to Interactive**: < 2s
- **Cumulative Layout Shift**: < 0.1
- **First Input Delay**: < 100ms

Test with:
- Chrome DevTools Lighthouse
- WebPageTest.org
- PageSpeed Insights
