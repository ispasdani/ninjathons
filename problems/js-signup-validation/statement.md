Check a sign-up form in JavaScript, beyond what HTML attributes can do. Return the error messages, in this order (an empty list if everything's fine):

**username**
- empty: `username: required`
- otherwise, if not 3 to 20 characters: `username: 3 to 20 characters`
- otherwise, if it has anything but lowercase letters, digits and `_`: `username: lowercase letters, digits and _ only`

**email**
- empty: `email: required`
- otherwise, unless it's `SOMETHING@SOMETHING.SOMETHING` (each part non-empty, no spaces, exactly one `@`): `email: invalid`

**password**
- empty: `password: required`
- otherwise **each** of these that applies, in this order: shorter than 8 → `password: at least 8 characters`; no uppercase letter → `password: needs an uppercase letter`; no digit → `password: needs a digit`; contains the username, ignoring case (when the username isn't empty) → `password: must not contain the username`

**confirm**
- different from the password: `confirm: does not match`

## Constraints

- Each field is up to 100 printable characters.
