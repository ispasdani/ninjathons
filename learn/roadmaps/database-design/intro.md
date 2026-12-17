This roadmap is about the shape of a database: which tables exist, what one row means, and how the rows point at each other.

You write DBML, and a diagram is drawn from the same text the checker reads. Later lessons write the same shape as Postgres `CREATE TABLE`. Querying with `SELECT` stays on the Databases roadmap. The two fit together: you design the tables here, and you ask them questions there.

Postgres is the dialect. Types are `text`, `integer`, `numeric`, `boolean`, `timestamptz` and `date`. A delete is `restrict`, `cascade` or `set null`.

The first module is free. The picture beside the editor is the target when the problem shows it, and only your own schema when the problem is a brief.
