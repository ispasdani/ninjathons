Let the browser check a booking form before it's sent, using only HTML attributes.

## What to match

- **Username** (`id="username"`): text, **required**, **3 to 16** characters, letters, digits and underscores only: `pattern="[A-Za-z0-9_]+"`. It has a hint paragraph `<p id="username-hint">` reading **3 to 16 letters, numbers or underscores.**, linked from the input with `aria-describedby="username-hint"`.
- **Guests** (`id="guests"`): a number, **required**, from **1** to **8**.
- **Date** (`id="date"`): a date, **required**, no earlier than `2027-01-01`.
- **Website** (`id="website"`): a `url` field, optional.
- Each field has a `<label>` with a matching `for`. Labels read **Username**, **Guests**, **Date**, **Website**.
- A submit button **Book**.
