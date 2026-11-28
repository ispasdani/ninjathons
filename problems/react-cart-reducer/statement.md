Write the cart logic for a shop as a **reducer**: a pure function `(state, action) => newState`. The cart starts as `{ items: [], coupon: null }`. Each action is JSON:

| Action | Effect |
|---|---|
| `{"type":"add","id","price","qty"}` | add `qty` of the product (creating the line if new, with that price); a line holds at most 99 |
| `{"type":"setQty","id","qty"}` | set the line's quantity (at most 99); 0 or less removes the line; nothing if there's no such line |
| `{"type":"remove","id"}` | remove the line |
| `{"type":"coupon","code"}` | set the coupon code |
| `{"type":"clear"}` | empty the cart and remove the coupon |

After each action output `N items, total T` where `N` is the total quantity and `T` is in cents:

- subtotal = Σ qty × price;
- discount: `SAVE10` takes `floor(subtotal / 10)`; `FIVEOFF` takes 500 if the subtotal is at least 2000; other codes nothing;
- shipping: 499, except free when `subtotal − discount >= 5000` or the cart is empty;
- total = subtotal − discount + shipping.
