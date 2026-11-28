A spreadsheet-style `orders` table repeats customer and product details on every row: `ORDER_ID|CUSTOMER|EMAIL|PRODUCT|PRICE`. Repetition invites **update anomalies**: someone changes a customer's email on one row and forgets the others.

Find the inconsistencies:

- every customer with more than one distinct email: `customer NAME: E1, E2` (emails sorted as text),
- then every product with more than one distinct price: `product NAME: P1, P2` (prices sorted numerically, written as given).

Customers and products are each listed in alphabetical order. If there are none, return `["consistent"]`.

## Constraints

- Up to 5000 rows; fields contain no `|`; prices are whole numbers.
