HTML attributes like `required` and `pattern` cover a lot. JavaScript adds the rest: checks that depend on other fields (does the password match?), friendlier messages shown where you want them, and validating as people type.

## Turn off the browser's bubbles, keep its checks

```html
<form novalidate>
  <label for="email">Email</label>
  <input id="email" name="email" type="email" required>
  <span class="error" id="email-error" aria-live="polite"></span>
  <button>Sign up</button>
</form>
```

`novalidate` stops the browser showing its own message bubbles, but the attributes still work, and JavaScript can ask about them through the **Constraint Validation API**:

```js
const email = document.querySelector("#email");
email.validity.valueMissing;  // true if required and empty
email.validity.typeMismatch;  // true if it isn't an email
email.checkValidity();        // true if every constraint passes
```

## Showing messages

```js
function showEmailError() {
  const error = document.querySelector("#email-error");
  if (email.validity.valueMissing) error.textContent = "Enter your email address.";
  else if (email.validity.typeMismatch) error.textContent = "That doesn't look like an email address.";
  else error.textContent = "";
}

email.addEventListener("blur", showEmailError);
form.addEventListener("submit", (event) => {
  if (!form.checkValidity()) {
    event.preventDefault();
    showEmailError();
    form.querySelector(":invalid")?.focus();
  }
});
```

- `aria-live="polite"` makes screen readers announce the message when it changes.
- On submit, move focus to the first invalid field, so people know where to go.

## Custom rules

For checks HTML can't express, compute the result yourself. If you want the field to count as invalid (so `:invalid` styles and `checkValidity()` agree), use `setCustomValidity`:

```js
confirm.addEventListener("input", () => {
  confirm.setCustomValidity(confirm.value === password.value ? "" : "Passwords don't match.");
});
```

An empty string means valid; any other string marks the field invalid with that message.

## When to validate

- **On submit**: always.
- **On blur** (leaving a field): a good moment for the first message.
- **On input** (every keystroke): only to *clear* an error once it's fixed. Showing "too short" after the first letter is annoying.

## Keep the rules in one place

It's tempting to scatter `if`s through event handlers. Better: write validation as plain functions that take values and return messages (like the exercise), and let the DOM code only display the results. The functions are then easy to test, and the server can use the same rules if it's written in JavaScript too, which it should, because client-side checks can always be bypassed.
