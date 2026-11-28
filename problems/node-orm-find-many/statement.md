An ORM like Prisma lets you describe queries as objects: `prisma.book.findMany({ where, orderBy, skip, take, select })`. Implement `findMany` over an array of rows (`dataJson`) and return the result as JSON.

**where**: every key must hold (an empty or missing `where` matches everything):

- `field: value`: equals.
- `field: { equals, not, in: [...], notIn: [...], lt, lte, gt, gte, contains, startsWith, endsWith }`: every operator given must hold. Comparisons with `lt`… never match `null`; `contains`/`startsWith`/`endsWith` only match strings, case-insensitively when the same object has `mode: "insensitive"`.
- `AND: [where, …]`, `OR: [where, …]`, `NOT: where`.

**orderBy**: `{ field: "asc" | "desc" }` or an array of them (later ones break ties); `null`s sort last; otherwise stable.

**skip** / **take**: skip that many, then keep at most `take`.

**select**: `{ field: true, … }`, keep only those fields, in the select's order.
