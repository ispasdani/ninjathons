## Hint

Write `test(row, where)` recursively: `AND`, `OR` and `NOT` call it again on their sub-conditions.

## Hint

Under the hood Prisma turns this object into one SQL query with placeholders. Knowing what SQL it produces (enable query logging) helps you spot slow queries.
