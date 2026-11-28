A shop wants to add new kinds of discount without rewriting checkout each time. Model each kind as an object with an `apply(cart, total)` method that returns the new total, and run the rules **in order**, each on the total left by the previous one.

`cart` lines are `SKU QTY PRICE` (price per item in cents). The subtotal is the sum of `QTY * PRICE`. `rules`:

| Rule | Effect on the running total |
|---|---|
| `percent P` | subtract `floor(total * P / 100)` |
| `bogo SKU` | buy one get one free on that SKU: subtract `floor(QTY / 2) * PRICE` for its line (nothing if it's not in the cart) |
| `threshold MIN OFF` | if the running total is at least `MIN`, subtract `OFF` |

Return the final total in cents, never below 0.

## Constraints

- Up to 100 cart lines (SKUs are unique) and 20 rules; quantities up to 100, prices up to 10^5 cents.
