Write the HTML for a sign-up form that works for everyone: keyboard users, screen reader users, people who use autofill. It's shown **after a failed submit**, so one field is marked invalid. The CSS is given.

## What to match

- `<h1 id="signup-title">Create your account</h1>`, then a `<form aria-labelledby="signup-title" novalidate>`.
- An error summary at the top of the form: `<div role="alert">` containing `<p>There is 1 problem with this form.</p>` and a list with one link: `<a href="#email">Enter an email address in the right format, like name@example.com</a>`.
- **Full name**: `<label for="name">`, `<input id="name" name="name" type="text" autocomplete="name" required>`.
- **Email**: label, `<input id="email" name="email" type="email" autocomplete="email" required aria-invalid="true" aria-describedby="email-error">`, followed by `<p id="email-error" class="error">Enter an email address in the right format, like name@example.com</p>`.
- **Password**: label, `<input id="password" name="password" type="password" autocomplete="new-password" minlength="12" required aria-describedby="password-hint">`, followed by `<p id="password-hint" class="hint">At least 12 characters. A short sentence works well.</p>`.
- A `<fieldset>` with `<legend>Newsletter</legend>` and two radios named `newsletter`: **Weekly** (`value="weekly"`, `id="nl-weekly"`) and **Never** (`value="never"`, `id="nl-never"`, `checked`), each followed by its label.
- `<button type="submit">Create account</button>`.

Wrap each label and input pair (with its hint or error) in a `<div class="field">`.
