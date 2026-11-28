## Hint

Map each request to a handler by method and path shape first; then each handler is a few checks and a change.

## Hint

In the real app, the `409` for deleting a category with items comes straight from PostgreSQL's foreign-key error (`23503`), turned into a friendly message.
