A product page renders a list derived from its data and the current filter controls. Compute what it shows.

`json` is an array of `{"name", "category", "price", "stock"}` (price in cents). Show the products that:

- are in stock (`stock > 0`), if `inStockOnly` is true, and
- match the search: the trimmed, lowercased `query` is empty, or appears in the lowercased name or category.

Then sort: `"name"` (alphabetical, `a.name.localeCompare(b.name, "en")`), `"price-asc"`, `"price-desc"`, or `"none"` (data order). Sorts are stable: equal items keep their data order.

Return each shown product as `NAME (PRICE)` with the price in units to 2 decimals, or `["No products match"]` if none are shown.

## Constraints

- Up to 1000 products.
