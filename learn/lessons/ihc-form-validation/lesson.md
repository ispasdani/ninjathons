Before a form is sent, the browser can check it and stop people with a message next to the problem field. You get that by adding attributes, with no JavaScript.

## The validation attributes

| Attribute | On | Checks |
|---|---|---|
| `required` | most fields | not empty (for radios: one of the group is chosen) |
| `minlength`, `maxlength` | text fields | number of characters |
| `min`, `max` | number, date, range | the value's limits |
| `step` | number, date | allowed increments (`step="0.01"` for money) |
| `pattern` | text fields | a regular expression the **whole** value must match |
| `type="email"`, `"url"` | inputs | the format |

```html
<label for="postcode">Postcode</label>
<input id="postcode" name="postcode" required
       pattern="[0-9]{5}" inputmode="numeric"
       aria-describedby="postcode-hint">
<p id="postcode-hint">Five digits, like 01234.</p>
```

- `pattern` is matched against the entire value, so `[0-9]{5}` means *exactly* five digits.
- `inputmode="numeric"` shows a number keypad on phones while keeping a text field (so leading zeros survive).
- `aria-describedby` points to the hint's `id`, so screen readers read the hint when the field is focused.

## Tell people the rules up front

Validation messages arrive only *after* someone gets it wrong. Put the rules in a visible hint next to the field ("At least 8 characters") so they get it right the first time. The browser's default messages are generic ("Please match the requested format"); a hint makes them make sense.

## Styling valid and invalid fields

CSS can react to validation state:

```css
input:user-invalid {
  border-color: crimson;
}
input:user-invalid + .error {
  display: block;
}
```

Use `:user-invalid` rather than `:invalid`. `:invalid` matches a required field the moment the page loads, before anyone has typed, so a fresh form starts out covered in red. `:user-invalid` waits until the person has interacted with the field.

## Opting out

`novalidate` on the `<form>` turns the browser's checks off, which teams do when they show their own messages with JavaScript (you'll do that in the JavaScript course). The attributes are still worth writing: they document the rules and keep working if the script fails.

## The server checks too

Client-side validation is a convenience for people filling in the form. Anyone can send a request without your page, so the **server must check everything again**. Never trust data just because the form validated it.
