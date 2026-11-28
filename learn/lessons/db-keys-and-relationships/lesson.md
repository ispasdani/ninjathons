Relational databases are about **relationships**: an order belongs to a customer, a book has many reviews, students take many courses. Keys make those relationships explicit and enforceable.

## Primary keys

Every table should have a **primary key**: a column (or combination) that uniquely identifies each row and never changes.

```sql
CREATE TABLE authors (
  id   INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name TEXT NOT NULL
);
```

Most tables use a meaningless auto-generated number or a UUID (a **surrogate** key). Natural values like email addresses are tempting but they change, and then every reference to them has to change too.

## Foreign keys

A **foreign key** is a column that refers to another table's primary key:

```sql
CREATE TABLE books (
  id        INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  title     TEXT NOT NULL,
  author_id INTEGER NOT NULL REFERENCES authors (id) ON DELETE RESTRICT
);
```

The database now guarantees that every `author_id` points to a real author. You can't insert a book for author 99 if there's no author 99.

## Kinds of relationship

- **One-to-many**: one author, many books. The foreign key goes on the "many" side (`books.author_id`).
- **One-to-one**: a user and their settings. A foreign key that is also `UNIQUE`.
- **Many-to-many**: students and courses. Neither side can hold the key, so you add a **join table**:

```sql
CREATE TABLE enrolments (
  student_id INTEGER REFERENCES students (id) ON DELETE CASCADE,
  course_id  INTEGER REFERENCES courses (id) ON DELETE CASCADE,
  enrolled_at DATE NOT NULL DEFAULT CURRENT_DATE,
  PRIMARY KEY (student_id, course_id)
);
```

The join table can carry facts about the relationship itself, like when the student enrolled.

## What happens on delete

If you delete an author, what about their books? The foreign key's `ON DELETE` rule decides:

| Rule | Effect |
|---|---|
| `RESTRICT` / `NO ACTION` (default) | refuse to delete the author while books refer to them |
| `CASCADE` | delete the books too (and anything that cascades from them) |
| `SET NULL` | keep the books, set `author_id` to NULL (the column must allow NULL) |

Choose deliberately: `CASCADE` suits things that make no sense alone (an order's lines, a post's comments); `RESTRICT` protects important data from accidental deletion. Cascades chain: deleting an author can delete books, which deletes their reviews. And if any step along the chain is `RESTRICT`, the whole delete is refused. The exercise has you trace these rules.

## Soft deletes

Many apps never really delete important rows: they set a `deleted_at` timestamp and filter it out in queries. This keeps history and makes "undo" possible, at the cost of remembering `WHERE deleted_at IS NULL` everywhere.

## Draw it

Before creating tables, sketch an **entity-relationship diagram**: boxes for tables, lines for relationships, with "one" and "many" marked at each end. Tools like dbdiagram.io turn a short text description into a diagram. Ten minutes of drawing saves hours of migrations later.
