Build a two-panel sign-up page for a fictional plant-care app called **Sprout**. Write both the HTML and the CSS.

## Layout

- `body`: no margin, `font-family: system-ui, sans-serif`.
- `.page` is a flex row filling the full viewport height (`min-height: 100vh`).
- `.brand` (an `<aside>`) is **360px** wide, background `#14532d`, white text, **48px** padding. It holds an `<h1>` **Sprout** (40px, no top margin) and a `<p>` **Never forget to water again.**
- `main` takes the rest of the width (`flex: 1`) with **48px** padding and background `#f9fafb`.

## The form (inside `main`)

- An `<h2>` **Create your account** (no top margin).
- A `<form class="grid">` laid out as a **two-column grid**, `1fr 1fr`, with a **16px** gap, at most **560px** wide:
  - **First name** (`id="first"`) and **Last name** (`id="last"`), text, required, side by side.
  - **Email** (`id="email"`, type email, required) and **Phone** (`id="phone"`, type tel) side by side.
  - **Password** (`id="password"`, minlength 8, required) and **Confirm password** (`id="confirm"`, minlength 8, required) side by side.
  - Each field is a `<div class="field">` holding a `<label>` (`display: block`, 14px, weight 600, 6px below) and its input (100% wide, border-box, 10px padding, 1px solid `#d1d5db` border, 6px radius).
  - A `<button>` **Create account** spanning **both** columns (`grid-column: 1 / -1`), 12px padding, background `#16a34a`, white text, no border, 6px radius.
