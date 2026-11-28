You can't tell whether a page is accessible by looking at it. Testing takes three kinds of check, and each catches problems the others miss.

## 1. Automated tools

- **Lighthouse** (built into Chrome DevTools) gives an accessibility score with a list of failures.
- **axe DevTools** (a free browser extension) is thorough and explains every issue.
- **WAVE** overlays icons on the page where problems are.
- In code: **eslint-plugin-jsx-a11y** for React, and **axe-core** inside your automated tests.

They're fast and catch the mechanical problems: missing alt attributes, unlabelled fields, empty buttons, low contrast, duplicate IDs, skipped heading levels, positive tabindex. The exercise has you write a small checker for several of these rules.

But automated tools find only about a third of real issues. They can tell that an image has alt text, not whether the text is any good; that a button has a name, not whether pressing it works with a keyboard.

## 2. Manual checks

A short routine for every page:

1. **Keyboard only.** Unplug the mouse. Can you reach and use everything? Is focus always visible? Is the order logical? Can you escape every dialog?
2. **Zoom to 200%, then 400%.** Does text get cut off or overlap? At 400% on a laptop (320 CSS pixels wide) content should reflow into one column without horizontal scrolling.
3. **Headings.** List them (axe and WAVE can). Does the outline make sense on its own?
4. **Without CSS or images.** Does the content still read in a sensible order?
5. **Forms.** Submit with mistakes. Are errors clear, next to the field and announced?

## 3. Screen readers

Spend ten minutes with VoiceOver or NVDA on your key journeys: navigate by headings, list the links, fill in a form. Listen for unlabelled buttons ("button, button"), missing announcements and confusing reading order.

## Real users

Nothing replaces watching disabled people use your product. If you can include them in user research, do; they'll find things no checklist covers.

## Writing it up

An accessibility audit lists each issue with:

- **where** it is (page, element),
- **what** the problem is and **who** it affects,
- the **WCAG criterion** it fails,
- **how severe** it is (does it block a task, or just slow it down?),
- **how to fix** it.

Prioritise blockers on the most important journeys (sign-up, checkout, search) first.

## Build it in

Accessibility is cheapest when it's part of how you work: semantic HTML from the start, automated checks in CI, keyboard testing as part of "done". Retrofitting a finished site is always harder.
