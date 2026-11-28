**ARIA** (Accessible Rich Internet Applications) is a set of HTML attributes that change how elements appear in the accessibility tree. It fills gaps HTML doesn't cover, such as tabs, comboboxes and live updates, but it **only changes what assistive technology is told**. It never adds behaviour: no focus, no keyboard handling, no styling.

## The rules of ARIA

1. **If a native element does the job, use it.** `<button>` beats `<div role="button">` every time.
2. Don't change native semantics unless you must (`<h2 role="tab">` is wrong; wrap it instead).
3. Every interactive ARIA control must work with the keyboard.
4. Don't hide focusable elements from assistive technology (`aria-hidden="true"` on a button).
5. Every interactive element needs an accessible name.

"No ARIA is better than bad ARIA": surveys of real sites consistently find that pages using ARIA have **more** accessibility errors on average than pages without it, because it's so often used wrongly.

## The three kinds of attribute

- **Roles** say what something is: `role="tab"`, `role="dialog"`, `role="alert"`.
- **Properties** describe relationships and characteristics: `aria-label`, `aria-labelledby`, `aria-describedby`, `aria-controls`.
- **States** change as people interact: `aria-expanded`, `aria-selected`, `aria-checked`, `aria-invalid`, `aria-current`.

Keep states in sync with what's shown: if a menu opens, set `aria-expanded="true"` on its button in the same line of code.

## A common one: disclosure

```html
<button type="button" aria-expanded="false" aria-controls="faq-1">Shipping</button>
<div id="faq-1" hidden>…</div>
```

The script toggles `hidden` and `aria-expanded` together. (The native `<details>` and `<summary>` elements do all this without any script, so prefer them when they fit.)

## The tabs pattern

```html
<div role="tablist" aria-label="Plan details">
  <button role="tab" id="t1" aria-controls="p1" aria-selected="true">Overview</button>
  <button role="tab" id="t2" aria-controls="p2" aria-selected="false" tabindex="-1">Pricing</button>
</div>
<div role="tabpanel" id="p1" aria-labelledby="t1" tabindex="0">…</div>
<div role="tabpanel" id="p2" aria-labelledby="t2" tabindex="0" hidden>…</div>
```

The expected keyboard behaviour: Tab moves **into** the tab list (to the selected tab) and out to the panel; **arrow keys** move between tabs. So only the selected tab is in the tab order. The W3C's *ARIA Authoring Practices Guide* documents patterns like this one, with keyboard behaviour and working examples, for every common widget.

## Live regions

Content that changes without a page load (a toast, a cart count, a search result count) isn't announced unless you say so:

```html
<p aria-live="polite" id="results-count">24 results</p>
<div role="alert">Your session will expire in 2 minutes.</div>
```

`polite` waits for the screen reader to finish speaking; `role="alert"` (assertive) interrupts, so save it for things that really are urgent. The live region must exist in the page **before** its content changes.
