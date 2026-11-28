Time to replace in-memory arrays with a real database. **PostgreSQL** is the relational database used throughout this course, and **node-postgres** (`pg`) is the standard way to talk to it from Node.

## Setting up

Install PostgreSQL locally (the official installers, Homebrew on macOS, or a Docker container), or create a free database with a hosting provider. Create a database and a user, and put the connection string in your `.env`:

```bash
DATABASE_URL=postgresql://app_user:secret@localhost:5432/message_board
```

```bash
npm install pg
```

## Your first query

```js
// db/pool.js
import pg from "pg";
export const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });

// db/queries.js
import { pool } from "./pool.js";

export async function getMessages() {
  const { rows } = await pool.query("SELECT id, author, text, created_at FROM messages ORDER BY created_at DESC LIMIT 20");
  return rows;
}

export async function addMessage(author, text) {
  await pool.query("INSERT INTO messages (author, text) VALUES ($1, $2)", [author, text]);
}
```

Keep all SQL in a `db/` module. Controllers call `getMessages()`; they never contain SQL. That makes queries easy to find, test and change.

## Parameterised queries

Look at the `INSERT`: the values are **not** in the SQL string. `$1` and `$2` are placeholders, and the values travel separately in an array. The database never interprets them as SQL, so whatever a user types (`'; DROP TABLE messages; --`) is stored as text. This is the defence against **SQL injection**, and it's not optional:

```js
// Never, ever
pool.query(`SELECT * FROM users WHERE email = '${req.body.email}'`);
```

`pg` uses numbered placeholders. Named parameters (`:email`) read better in long queries, and some libraries convert them to numbers for you; the exercise has you write that conversion, including the tricky parts (strings and `::casts` that contain colons).

## Creating the tables

Keep the schema in a script you can rerun, such as `db/populate.js` that runs `CREATE TABLE IF NOT EXISTS …` and inserts sample data. Then `node db/populate.js` sets up a fresh database on any machine. (Later you'll use migrations, with an ORM.)

## Checking it worked

Connect with `psql` (or a GUI like DBeaver or TablePlus) and query the table directly while you develop. Seeing the data yourself catches many bugs before you even look at the page.
