This project combines the last few lessons: a small online shop with a home page, a shop page and a cart, built with React Router, products from a fake store API, and a cart that updates everywhere at once.

## Part 1: the cart reducer (checked)

Cart logic is easy to get subtly wrong (adding an item twice, quantities going to zero, discounts and shipping), so write it as a **reducer** and test it on its own. The exercise checks it: add, change quantity, remove, apply a coupon, clear, and the totals after each action.

A reducer takes the current state and an action and returns the new state, without changing the old one:

```js
function cartReducer(state, action) {
  switch (action.type) {
    case "add": …
    case "remove":
      return { ...state, items: state.items.filter((i) => i.id !== action.id) };
    default:
      return state;
  }
}
```

The totals are **derived** from the items, not stored.

## Part 2: the shop

1. **Routes**: `/` (home), `/shop` and `/cart` inside a layout with a navigation bar that shows the number of items in the cart.
2. **Products**: fetch them from a fake store API (FakeStoreAPI, DummyJSON) with loading and error states.
3. **Product cards** with a quantity input, increment and decrement buttons, and "Add to cart".
4. **The cart**: hold it with `useReducer` in the layout, and pass `cart` and `dispatch` down (via the `Outlet` context, or the context API from the next module).
5. **Checkout**: a button that just clears the cart and shows a thank-you message; no payment needed.

## Tests

Write tests for:

- the reducer (pure functions are the easiest thing to test),
- the product card: typing a quantity and clicking "Add to cart" calls the callback with the right values,
- the navigation badge updating when something is added.

## Stretch goals

- Persist the cart in `localStorage`.
- Filter and sort products with the filters kept in the URL's query string.
- Deploy it, with a rewrite rule so refreshing on `/shop` doesn't give a 404 (static hosts need to send every path to `index.html` for client-side routing).
