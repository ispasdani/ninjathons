You built a small form in Programming basics. This lesson looks at what happens when it's **sent**, because that's what decides which attributes matter.

## What a form sends

When someone submits a form, the browser collects every field that has a `name`, pairs it with its value, and sends them as a request:

```html
<form action="/subscribe" method="post">
  <label for="email">Email</label>
  <input type="email" id="email" name="email">
  <button>Subscribe</button>
</form>
```

Submitting with `ada@example.com` sends `email=ada%40example.com` to `/subscribe`.

- **`action`** is the URL the data goes to. Leave it out and the form submits to the current page.
- **`method`** is `get` (the default) or `post`.
  - `get` puts the data in the URL (`/search?q=shoes`). Right for searches and filters: the result can be bookmarked and shared.
  - `post` sends it in the request body. Right for anything that changes something (signing up, ordering, posting a message) or that shouldn't end up in browser history.
- **`name`** is the key the server receives. A field with no `name` is **not sent at all**, even if it has an `id`.

`id` is for the page (labels, CSS, JavaScript); `name` is for the server. They're often the same word, but they do different jobs.

## Buttons

A `<button>` inside a form is a **submit** button by default. Write `type="submit"` to make that explicit, and `type="button"` for buttons that run JavaScript and must not submit. Pressing Enter in a text field also submits the form.

## Text fields

| Element | For |
|---|---|
| `<input type="text">` | one line |
| `<textarea rows="4">` | several lines; its starting text goes between the tags, not in `value` |
| `<input type="email">`, `"tel"`, `"url"`, `"search"` | the same box, plus checking and the right phone keyboard |
| `<input type="password">` | hides what's typed |

## Helping people fill it in

- **`autocomplete`** tells the browser what a field is (`name`, `email`, `tel`, `street-address`, `new-password`, `one-time-code`), so it can offer saved details. It's a huge help on phones.
- **`value`** sets a starting value; **`placeholder`** shows an example, but it disappears when typing starts, so it never replaces a label.
- **`readonly`** shows a value that can't be edited but is still sent; **`disabled`** greys a field out and does **not** send it.

## Labels, always

Every field needs a visible `<label>` connected by `for` and `id`, or by wrapping the field inside the label: `<label>Email <input …></label>`. Clicking the label focuses the field, and screen readers announce it. This one habit fixes most form accessibility problems.
