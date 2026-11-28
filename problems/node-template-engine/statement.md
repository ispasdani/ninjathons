Server-rendered pages come from **templates**. Implement a small Mustache-style engine.

- `{{name}}` inserts a value, **HTML-escaped** (`&`, `<`, `>`, `"`, `'` become `&amp;`, `&lt;`, `&gt;`, `&quot;`, `&#39;`). `{{{name}}}` inserts it **raw**. `null` or missing values insert nothing. Spaces inside the braces are ignored.
- Names can be dotted (`user.name`), and `.` means the current item.
- `{{#name}}…{{/name}}` is a **section**: if the value is an array, render the inside once per item with that item as the current context; if it's truthy (not `false`, `null`, `0`, `""` or an empty array), render the inside once (with the value as the context if it's an object); otherwise skip it.
- `{{^name}}…{{/name}}` renders the inside only if the value is falsy (an empty array counts).
- Name lookup starts in the innermost context and moves outwards until a context has the first part of the name.

## Constraints

- Templates up to 5000 characters; sections nest properly.
