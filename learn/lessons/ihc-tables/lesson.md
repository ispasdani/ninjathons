Some information really is a grid: a timetable, a price list, the results of a league. HTML tables exist for exactly that. They're **not** for laying out a page (that's what flexbox and grid are for): screen readers announce tables as data and read them cell by cell, which turns a table-based layout into a confusing mess.

## The parts

```html
<table>
  <caption>Opening hours</caption>
  <thead>
    <tr>
      <th scope="col">Day</th>
      <th scope="col">Opens</th>
      <th scope="col">Closes</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <th scope="row">Saturday</th>
      <td>09:00</td>
      <td>17:00</td>
    </tr>
  </tbody>
</table>
```

- `<tr>` is a row; cells go inside it.
- `<td>` is an ordinary data cell; `<th>` is a **header** cell.
- `<thead>`, `<tbody>` (and `<tfoot>` for totals) group the rows. Browsers add a `tbody` for you if you leave it out, but writing it makes your CSS selectors honest.
- `<caption>` is the table's title. It must be the first child of `<table>`, and it's what a screen reader announces when someone reaches the table.

## Headers and `scope`

A header cell labels either its column or its row. `scope="col"` and `scope="row"` say which, so assistive technology can announce "Saturday, Closes, 17:00" as someone moves through the cells. Row headers are usually the first cell of each row.

## Cells that span

`colspan="3"` makes a cell three columns wide; `rowspan="2"` makes it two rows tall. A spanning cell takes the place of the cells it covers, so that row has fewer `<td>`s:

```html
<tr>
  <th scope="row">Sunday</th>
  <td colspan="2">Closed</td>
</tr>
```

Count carefully: every row should add up to the same number of columns.

## Styling tables

By default each cell has its own border with gaps between them. `border-collapse: collapse` on the table merges neighbouring borders into single lines, which is almost always what you want:

```css
table { border-collapse: collapse; }
th, td { border: 1px solid #ddd; padding: 6px 12px; text-align: left; }
tbody tr:nth-child(even) { background: #f9fafb; }
```

Striped rows (`:nth-child(even)`) help the eye follow a long row across. On narrow screens, wrap a wide table in a container with `overflow-x: auto` so it scrolls sideways instead of breaking the page.
