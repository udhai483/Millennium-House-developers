# Accessibility Testing Guide

## ✅ WCAG 2.1 Level AA Compliance Checklist

### 1. Perceivable
- [x] **Text Alternatives**: All images have meaningful alt text
- [x] **Color Contrast**: 4.5:1 minimum for normal text, 3:1 for large text
- [x] **Responsive Text**: Text resizes up to 200% without loss of content
- [x] **Reflow**: Content reflows at 320px width without horizontal scrolling
- [x] **Images of Text**: Avoided except for logos

### 2. Operable
- [x] **Keyboard Navigation**: All interactive elements accessible via keyboard
- [x] **Focus Indicators**: Visible focus indicators on all interactive elements
- [x] **Skip Links**: "Skip to main content" link implemented
- [x] **Page Titles**: Unique, descriptive page titles
- [x] **Link Purpose**: Link text clearly describes destination
- [x] **Multiple Ways**: Navigation menu + footer links provide multiple ways to find content
- [x] **Headings**: Proper heading hierarchy (h1 → h2 → h3)

### 3. Understandable
- [x] **Language**: HTML lang attribute set to "en"
- [x] **Consistent Navigation**: Navigation is consistent across all pages
- [x] **Form Labels**: All form inputs have associated labels
- [x] **Error Identification**: Form errors are clearly identified
- [x] **Error Suggestions**: Helpful error messages provided
- [x] **Error Prevention**: Confirmation for important actions

### 4. Robust
- [x] **Valid HTML**: Semantic HTML5 elements used
- [x] **Name, Role, Value**: ARIA attributes where needed
- [x] **Status Messages**: ARIA live regions for dynamic content

## 🧪 Testing Tools

### Automated Testing

#### 1. Lighthouse (Chrome DevTools)
```bash
# Run in production mode
npm run build
npm run start
# Then open Chrome DevTools → Lighthouse → Run audit
```

**Target Scores:**
- Performance: 90+
- Accessibility: 95+
- Best Practices: 95+
- SEO: 100

#### 2. axe DevTools
Install: https://www.deque.com/axe/devtools/
- Open extension in Chrome/Firefox
- Click "Scan ALL of my page"
- Fix all critical and serious issues

#### 3. WAVE Web Accessibility Evaluation Tool
Visit: https://wave.webaim.org/
- Enter your deployed URL
- Review errors, alerts, and features
- Ensure 0 errors

### Manual Testing

#### Keyboard Navigation Test
1. **Tab Key Navigation**
   - Press Tab to navigate through all interactive elements
   - Verify visual focus indicator is always visible
   - Check tab order is logical (top to bottom, left to right)

2. **Enter/Space Key Activation**
   - Press Enter on links and buttons
   - Press Space on buttons
   - Verify all actions work

3. **Escape Key**
   - Press Escape to close modals/dropdowns
   - Verify focus returns to trigger element

#### Screen Reader Testing

##### macOS - VoiceOver
```bash
# Toggle VoiceOver: Cmd + F5
# Navigate: VO + Right Arrow
# Click: VO + Space
# Read all: VO + A
```

**Test Checklist:**
- [ ] Page title is announced
- [ ] Headings are announced with level
- [ ] Links announce destination
- [ ] Form labels are associated with inputs
- [ ] Buttons announce purpose
- [ ] Images announce alt text
- [ ] Form errors are announced

##### Windows - NVDA (Free)
Download: https://www.nvaccess.org/
```
# Toggle: Ctrl + Alt + N
# Navigate: Down Arrow
# Click: Enter
# Read all: Insert + Down Arrow
```

##### Mobile - TalkBack (Android) / VoiceOver (iOS)
Test on real devices for mobile screen reader experience.

#### Visual Testing

1. **Color Contrast**
   Use: https://webaim.org/resources/contrastchecker/
   - Check all text against backgrounds
   - Minimum 4.5:1 for normal text
   - Minimum 3:1 for large text (18pt+)

2. **Zoom Test**
   - Zoom to 200% (Ctrl/Cmd + "+")
   - Verify no content is cut off
   - Check horizontal scrolling is minimal

3. **Color Blindness Simulation**
   Chrome extension: Colorblindly
   Test with:
   - Protanopia (red-blind)
   - Deuteranopia (green-blind)
   - Tritanopia (blue-blind)

## 🎯 Component-Specific Tests

### Navigation
- [ ] Logo has alt text
- [ ] Menu items are keyboard accessible
- [ ] Mobile menu is keyboard accessible
- [ ] Active page is indicated
- [ ] Skip to content link works

### Forms (Contact, Inquiry)
- [ ] All inputs have labels
- [ ] Required fields are marked
- [ ] Errors are announced to screen readers
- [ ] Success message is announced
- [ ] Validation works without mouse
- [ ] Autocomplete attributes set

### Cards (Property, Agent, City)
- [ ] Images have descriptive alt text
- [ ] Cards are keyboard focusable
- [ ] Action buttons are clearly labeled
- [ ] Hover states also work on focus

### Modals/Dialogs
- [ ] Focus is trapped within modal
- [ ] Escape key closes modal
- [ ] Focus returns to trigger on close
- [ ] Modal has role="dialog"
- [ ] Modal has aria-labelledby

## 📱 Responsive Testing

### Breakpoints
- [ ] 320px (Small mobile)
- [ ] 375px (iPhone SE)
- [ ] 390px (iPhone 12/13/14)
- [ ] 414px (iPhone Plus)
- [ ] 768px (Tablet)
- [ ] 1024px (iPad Pro)
- [ ] 1280px (Desktop)
- [ ] 1920px (Large desktop)

### Touch Targets
Minimum 44x44px for all interactive elements:
- [ ] Buttons
- [ ] Links
- [ ] Form inputs
- [ ] Navigation items

### Orientation
- [ ] Test portrait mode
- [ ] Test landscape mode
- [ ] Verify no horizontal scroll in both orientations

## 🔍 Browser Testing

### Desktop
- [ ] Chrome (Latest)
- [ ] Firefox (Latest)
- [ ] Safari (Latest)
- [ ] Edge (Latest)

### Mobile
- [ ] Safari iOS (Latest)
- [ ] Chrome Android (Latest)
- [ ] Samsung Internet

## 📊 Performance Testing

### Core Web Vitals
```bash
# Use Lighthouse or PageSpeed Insights
# https://pagespeed.web.dev/
```

**Targets:**
- **LCP** (Largest Contentful Paint): < 2.5s
- **FID** (First Input Delay): < 100ms
- **CLS** (Cumulative Layout Shift): < 0.1

### Network Conditions
Test with throttling:
- [ ] Fast 3G
- [ ] Slow 3G
- [ ] Offline (verify error handling)

## 🐛 Common Issues & Fixes

### Issue: Low color contrast
**Fix:** Use contrast checker, adjust colors in tailwind.config.ts

### Issue: Missing alt text
**Fix:** Add descriptive alt attributes to all `<img>` and `<Image>` components

### Issue: Form not keyboard accessible
**Fix:** Ensure proper `<label>` elements, add `htmlFor` attributes

### Issue: Missing focus indicators
**Fix:** Already implemented in globals.css with `*:focus-visible`

### Issue: Unclear link purpose
**Fix:** Use descriptive link text, add `aria-label` if needed

### Issue: Images not loading on slow connections
**Fix:** Implemented with Next.js Image component and blur placeholders

## 📝 Test Report Template

```markdown
# Accessibility Test Report
**Date:** [Date]
**Tester:** [Name]
**URL:** [Deployed URL]

## Automated Tests
- Lighthouse Score: ___/100
- axe DevTools: ___ issues found
- WAVE: ___ errors

## Manual Tests
- Keyboard Navigation: Pass/Fail
- Screen Reader (VoiceOver): Pass/Fail
- Color Contrast: Pass/Fail
- Responsive (320px-1920px): Pass/Fail

## Issues Found
1. [Description] - Severity: Critical/Serious/Moderate/Minor
2. [Description] - Severity: Critical/Serious/Moderate/Minor

## Recommendations
1. [Recommendation]
2. [Recommendation]
```

## ✅ Pre-Launch Checklist

- [ ] Run Lighthouse audit (all pages)
- [ ] Test with axe DevTools (all pages)
- [ ] Verify with WAVE (all pages)
- [ ] Complete keyboard navigation test
- [ ] Complete screen reader test
- [ ] Test on mobile devices
- [ ] Verify all images have alt text
- [ ] Check color contrast
- [ ] Test form validation
- [ ] Verify focus indicators
- [ ] Test with zoom at 200%
- [ ] Test on slow network
- [ ] Cross-browser testing
- [ ] Generate test report

## 🎓 Resources

- [WCAG 2.1 Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
- [WebAIM Contrast Checker](https://webaim.org/resources/contrastchecker/)
- [axe DevTools](https://www.deque.com/axe/devtools/)
- [Lighthouse](https://developers.google.com/web/tools/lighthouse)
- [ARIA Authoring Practices](https://www.w3.org/WAI/ARIA/apg/)
- [MDN Accessibility](https://developer.mozilla.org/en-US/docs/Web/Accessibility)
