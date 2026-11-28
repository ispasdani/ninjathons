Three tables are linked by foreign keys: `books.author_id → authors.id` and `reviews.book_id → books.id`. Each foreign key has an `ON DELETE` rule: `onDeleteBook` for books' reference to authors, `onDeleteReview` for reviews' reference to books. Each is `CASCADE` (delete the referencing rows too), `RESTRICT` (refuse the delete) or `SET NULL` (keep the rows, clear the reference).

`authors` lists author ids; `books` rows are `[id, author_id]`; `reviews` rows are `[id, book_id]`. Run each delete `TABLE ID` (`TABLE` is `authors`, `books` or `reviews`):

- No such row: `deleted 0`.
- If any rule along the way is `RESTRICT` and rows depend on a row being deleted, refuse the **whole** statement: `error: TABLE ID is referenced by OTHER`, naming the row that's still referenced (for a cascade from authors blocked by reviews, the first of the author's books, in table order, that has reviews).
- Otherwise delete, apply the rules, and output `deleted N`, counting every row deleted (cascades included; rows set to NULL don't count).

A reference set to NULL no longer points anywhere. Finally output `authors A, books B, reviews R` with the remaining row counts.
