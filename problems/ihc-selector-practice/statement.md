The HTML for a settings panel has **no classes** and you may not change it. Style it with child, sibling and attribute selectors instead.

## What to match

- Only the **direct** `<p>` children of `section` are `#4b5563` (the `<p>` inside the `<label>` stays the default colour).
- Every `<p>` that comes **immediately after** an `<h2>` has **no top margin**.
- Every `<input>` whose `type` is `text` or `email` has a **1px solid `#9ca3af`** border and **6px** padding.
- Every link whose `href` **starts with** `https` is `#047857`; every link whose `href` **ends with** `.pdf` is **bold**.
- Every `<label>` that is a **later sibling** of the `<h2>` (anywhere after it, at the same level) is `display: block` with an **8px** bottom margin.
