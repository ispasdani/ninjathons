The **Web Content Accessibility Guidelines** (WCAG), published by the W3C, are the standard for web accessibility. Laws and contracts usually reference them: "must meet WCAG 2.2 level AA" is a common requirement.

## Four principles: POUR

Content must be:

1. **Perceivable**: people can perceive it with the senses they have: text alternatives for images, captions for video, enough colour contrast.
2. **Operable**: people can use it however they navigate: everything works with a keyboard, there's enough time, nothing flashes dangerously.
3. **Understandable**: text is readable, behaviour is predictable, forms help people avoid and fix mistakes.
4. **Robust**: it works with current and future tools, including assistive technology. In practice: valid, semantic HTML and correct ARIA.

## Levels

Each guideline has **success criteria**, testable statements at three levels:

- **A**: the minimum. Without these, some people can't use the site at all.
- **AA**: the usual target for real sites and most legal requirements.
- **AAA**: the highest; not expected for whole sites, but worth meeting where you can.

## Criteria worth knowing by heart

| Criterion | In short |
|---|---|
| 1.1.1 Non-text content (A) | images have text alternatives |
| 1.3.1 Info and relationships (A) | structure is in the markup: headings, lists, labels, tables |
| 1.4.3 Contrast (AA) | text has at least 4.5:1 contrast (3:1 for large text) |
| 1.4.4 Resize text (AA) | works at 200% zoom |
| 2.1.1 Keyboard (A) | everything works with a keyboard |
| 2.4.1 Bypass blocks (A) | a way to skip repeated content like the header |
| 2.4.4 Link purpose (A) | link text makes sense |
| 2.4.7 Focus visible (AA) | you can see where keyboard focus is |
| 3.3.2 Labels or instructions (A) | form fields are labelled |
| 4.1.2 Name, role, value (A) | custom controls expose what they are and their state |

## Bypass blocks: the skip link

Keyboard users press Tab to move from link to link. A site with a 15-link header makes them press Tab 15 times on **every page** before reaching the content. A **skip link** fixes that: the first focusable element on the page jumps straight to the main content.

```html
<a class="skip-link" href="#main">Skip to main content</a>
…
<main id="main" tabindex="-1">…</main>
```

```css
.skip-link { position: absolute; top: -48px; left: 16px; }
.skip-link:focus { top: 16px; }
```

It stays off-screen until it receives focus. Don't hide it with `display: none`: that would remove it for keyboard users too.

## WCAG is a floor

Meeting every criterion doesn't guarantee a site is pleasant to use, and failing one doesn't mean it's unusable. Treat WCAG as a baseline and a shared vocabulary, and test with real people and real assistive technology whenever you can.
