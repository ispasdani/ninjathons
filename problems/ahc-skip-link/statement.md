Keyboard users have to tab through every link in a site's header before reaching the content. Add a **skip link** that jumps straight to it (WCAG's "Bypass Blocks").

## HTML

- The **first** element in the body is `<a class="skip-link" href="#main">Skip to main content</a>`.
- Then the given header (a `<header>` with a `<nav>` of three links: **Shop** `/shop`, **Journal** `/journal`, **About** `/about`).
- Then `<main id="main" tabindex="-1">` containing `<h1>New arrivals</h1>`. (`tabindex="-1"` lets the browser move focus to it without adding it to the tab order.)

## CSS

- `.skip-link` is positioned absolutely at `left: 16px` and `top: -48px` (off-screen) until it's focused, with **8px 12px** padding, background `#111827`, white text, and **6px** radius.
- `.skip-link:focus` brings it to `top: 16px`.
- `nav` is a flex row with a **16px** gap; `body` has no margin and `header` has **16px** padding.
