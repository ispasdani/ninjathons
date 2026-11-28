Style a leaderboard list using pseudo-classes and pseudo-elements, with no extra HTML.

## What to match

- `.board li`: **10px 14px** padding.
- Even rows (`:nth-child(even)`) have background `#f3f4f6`.
- The **first** row is weight **700** and its background is `#fef3c7`.
- The **last** row has **opacity 0.6**.
- Every row gets a `::before` showing the text `"#"`, coloured `#9ca3af`, with a **6px** right margin.
- The `.you` row (whatever its position) gets an `::after` showing `" (you)"` in `#2563eb`.
- The list has no bullets and no padding or margin.
