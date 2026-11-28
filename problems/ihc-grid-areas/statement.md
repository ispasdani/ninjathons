Lay out a whole page with `grid-template-areas`.

## What to match

- `.app` is a grid **760px** wide and **480px** tall with a **12px** gap.
- Columns: **180px** and **1fr**. Rows: **64px**, **1fr** and **48px**.
- Areas:

```text
header  header
sidebar content
footer  footer
```

- `header`, `nav`, `main` and `footer` are placed with `grid-area: header`, `sidebar`, `content` and `footer`.
