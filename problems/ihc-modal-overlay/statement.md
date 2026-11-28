Show a dialog on top of the page with a dimmed backdrop, and make sure it sits above the page's sticky toolbar.

## What to match

- `.toolbar` is `position: sticky`, `top: 0`, `z-index: 10`, background `#111827`, white text, **12px** padding.
- `.backdrop` is `position: fixed` covering the whole viewport (`inset: 0`), background `rgba(0, 0, 0, 0.5)`, `z-index: 100`, and centres its child with `display: grid; place-items: center`.
- `.dialog` is white, **320px** wide, **24px** padding, **12px** radius.
