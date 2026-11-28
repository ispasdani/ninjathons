Mark up a gym's class timetable as a proper data table.

## What to match

- A `<table>` with the caption **Weekly classes**.
- A `<thead>` row of column headers: **Time**, **Monday**, **Wednesday**, **Friday**, each a `<th scope="col">`.
- A `<tbody>` with these rows. The first cell of each row is a `<th scope="row">`; the rest are `<td>`:

| Time | Monday | Wednesday | Friday |
|---|---|---|---|
| 07:00 | Yoga | Spin | Yoga |
| 12:30 | Boxing | Pilates | Boxing |
| 18:00 | Spin | HIIT | Spin |

- A last row whose first cell is a `<th scope="row">` **Sunday** and whose single `<td colspan="3">` reads **Closed**.
