`json` is a JSON array of orders. Each order is an object like `{"customer": "ana", "items": [{"name": "tea", "qty": 2, "price": 3}]}`.

Return a JSON string of an object mapping each customer to the total they spent (`qty * price` summed over all their orders). Keys appear in the order each customer **first** appears; produce it with `JSON.stringify` and no extra spaces.

## Constraints

- Up to 200 orders, each with 0 to 10 items; quantities and prices are whole numbers from 0 to 1000.
