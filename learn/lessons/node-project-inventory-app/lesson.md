Build an inventory management app for an imaginary shop (a tea shop, a game store, a plant nursery), with **categories** and **items** stored in PostgreSQL. It's the classic CRUD app: Create, Read, Update, Delete, for two related tables.

## The data

```sql
CREATE TABLE categories (
  id   INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name TEXT NOT NULL UNIQUE
);
CREATE TABLE items (
  id          INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name        TEXT NOT NULL,
  qty         INTEGER NOT NULL CHECK (qty >= 0),
  price_cents INTEGER NOT NULL CHECK (price_cents >= 0),
  category_id INTEGER NOT NULL REFERENCES categories (id) ON DELETE RESTRICT
);
```

## Part 1: the rules (checked)

The exercise checks the behaviour of the app's endpoints: creating categories and items with validation, refusing duplicate category names, updating quantities, listing a category's items, and refusing to delete a category that still has items. Notice how each rule matches a database constraint: `UNIQUE`, `CHECK`, `REFERENCES … ON DELETE RESTRICT`. The app should check them first to give friendly messages, and the database enforces them regardless.

## Part 2: the app

1. **Routes**: `/categories`, `/categories/:id`, `/items/new`, `/items/:id/edit` and so on, with a router per resource and thin controllers.
2. **Queries** in `db/queries.js`, all parameterised.
3. **Views**: a list of categories with item counts (a `LEFT JOIN` with `COUNT`), a category's items, and forms for creating and editing both.
4. **Validation** with express-validator, re-rendering forms with errors and values.
5. **Deleting**: confirm before deleting, and explain why a category with items can't be removed.

HTML forms only send `GET` and `POST`. Use `POST /items/:id/delete` for deletes, or the `method-override` middleware.

## Protecting destructive actions

Anyone who finds your deployed app can delete everything. Before proper authentication (next modules), require an admin password, checked on the server, for updates and deletes.

## Stretch goals

- Search and filter items with query parameters, kept in the URL.
- Images for items (you'll handle uploads in the file uploader project).
- A low-stock page: items with `qty` below a threshold.
