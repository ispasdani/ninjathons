A restaurant's site builds its menu page with JavaScript. Write the function that turns menu data into HTML.

Each entry in `items` is `SECTION|NAME|CENTS|TAGS`, where `TAGS` is a comma-separated list (possibly empty). Return one HTML string, with no spaces or newlines between tags:

- One `<section>` per section, in the order sections first appear, containing `<h2>SECTION</h2>` and a `<ul>`.
- One `<li>` per item, in input order: `<span class="name">NAME</span>`, then one `<span class="tag">TAG</span>` per tag, then `<span class="price">PRICE</span>` with the price in units to 2 decimal places (`1250` → `12.50`).
- In section names, item names and tags, replace `&` with `&amp;`, `<` with `&lt;` and `>` with `&gt;`, so text can never become markup.

## Constraints

- Up to 500 items; `0 <= CENTS <= 100000`; no field contains `|`.
