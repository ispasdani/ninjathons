Forms are where accessibility problems hurt most: if someone can't sign up, nothing else on the site matters to them. In this project you'll write the HTML for a sign-up form, shown in the state **after a failed submit**, so you handle errors properly too.

## What it exercises

- **Labels** for every field, and a `fieldset` with a `legend` for the radio group.
- **Autocomplete** tokens so browsers and password managers can fill the form: `name`, `email`, `new-password`.
- **Hints** connected with `aria-describedby`, so they're read with the field.
- **Errors**: `aria-invalid="true"` on the problem field, a specific message connected with `aria-describedby`, and an **error summary** at the top with `role="alert"` and links to each problem field.

## The error pattern, step by step

When someone submits a form with mistakes:

1. Show a summary at the top: "There is 1 problem with this form", with a link to each field. `role="alert"` makes screen readers announce it immediately; moving focus to it works too.
2. Next to each field, show a message saying what's wrong **and** how to fix it.
3. Mark the field `aria-invalid="true"` and connect the message with `aria-describedby`.
4. Keep everything people typed. Never clear the form.

Clicking a summary link moves focus straight to the field, where its label and error are read together.

## Password fields

- Tell people the rules **before** they type ("At least 12 characters").
- `autocomplete="new-password"` lets password managers generate a strong password.
- Allow pasting. Blocking it punishes people who use password managers, the most secure option.
- A "show password" button (`type="button"`, with `aria-pressed`) helps people check what they typed.

## Stretch goals (not checked)

- Add the JavaScript: validate on submit, build the summary, set `aria-invalid`, and clear each error as soon as it's fixed.
- Test the whole flow with only a keyboard, then with a screen reader.
- Run axe or Lighthouse and fix anything they find.
