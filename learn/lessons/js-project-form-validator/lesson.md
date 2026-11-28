In this project you'll build something you could drop into any website: a form validator driven by a **schema**, a plain object describing the rules for each field.

```js
const schema = {
  email: { required: true, pattern: "[^@\\s]+@[^@\\s]+\\.[^@\\s]+" },
  zip: { required: true, pattern: "\\d{5}" },
  password: { required: true, minLength: 8 },
  confirm: { required: true, equals: "password" },
};
```

## Part 1: the engine (checked)

The exercise checks the engine: given the schema and the current values, return every message for every invalid field, in a fixed order. Design it so that:

- each rule is a small, separate check,
- empty optional fields are skipped entirely (no "must be at least 8 characters" on a field the user may leave blank),
- adding a new rule (say `email: true`) means adding one check, not rewriting the function.

## Part 2: wiring it up

Write a function that connects the engine to a real `<form novalidate>`:

1. Read the values with `new FormData(form)` and `Object.fromEntries`.
2. On **blur**, validate and show that field's first message in its error element.
3. On **input**, if the field currently shows an error, re-validate so the error disappears as soon as it's fixed.
4. On **submit**, validate everything. If anything fails, prevent the submit, show all messages and focus the first invalid field; otherwise show a "high five" message.
5. Set `aria-invalid="true"` on invalid fields and connect each to its message with `aria-describedby`, so screen readers announce the problem.

## Design notes

- **Messages say how to fix it.** "Must be at least 8 characters" beats "Invalid password".
- **Don't punish early.** Wait until someone has left a field before complaining about it.
- **Don't rely on colour alone.** Pair red borders with text.

## Stretch goals

- A password-strength meter that updates as people type.
- Rules that depend on other fields, such as postcode formats that change with the selected country.
- Export the validator as an npm-ready module with its own tests (you'll learn testing in module 7).
