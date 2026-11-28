## Hint

Handle each table's delete separately: reviews have nothing depending on them; books have reviews; authors have books, which have reviews.

## Hint

Check for RESTRICT before deleting anything, so a refused statement changes nothing at all, just like a real database.
