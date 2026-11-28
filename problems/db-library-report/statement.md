A library's database has three tables. Produce the overdue-fines report, the kind of query that joins, filters and aggregates:

- `books`: `ID|TITLE`
- `members`: `ID|NAME` (names are unique)
- `loans`: `MEMBER_ID|BOOK_ID|DUE|RETURNED` (dates `YYYY-MM-DD`; `RETURNED` is empty if the book is still out)

A loan is **late** by `(returned date, or today if not returned) − due` days, when that's positive. Each late loan's fine is 25 cents per day, at most 1000 cents. Loans for members who aren't in `members` are left out (an inner join).

For each member with at least one late loan, output
`NAME: FINE for TITLE (D days), TITLE (D days, not returned)`
with the member's total fine in units to 2 decimals and their late loans in input order. Sort members by total fine, highest first, then by name. Finish with `total T`, the sum of all fines. If no loans are late, return `["no overdue loans"]`.

In SQL, the heart of it is:

```sql
SELECT m.name, SUM(LEAST(25 * days_late, 1000)) AS fine
FROM loans l JOIN members m ON m.id = l.member_id JOIN books b ON b.id = l.book_id
WHERE days_late > 0
GROUP BY m.name
ORDER BY fine DESC, m.name;
```
