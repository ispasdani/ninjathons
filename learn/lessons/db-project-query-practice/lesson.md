The best way to learn SQL is to write a lot of queries. The best way to understand it is to build something that runs them. This project does both.

## Part 1: practise

Pick an interactive SQL practice site with a sample database (SQLBolt, the SQL Murder Mystery, or a tutorial database you load into your own PostgreSQL) and work through at least thirty queries: filtering, sorting, `LIKE` patterns, `NULL` handling, aggregates, joins and subqueries. When one surprises you, figure out why before moving on.

A good set of questions for a table of countries (name, continent, area, population, gdp):

- Which countries have a population over 200 million?
- Which European countries have a GDP per person over 30,000? (Compute it in the `SELECT`.)
- Which countries' names start with `C` and end with `a`?
- Which countries have no GDP recorded?
- What are the ten largest countries by area, and the next ten?
- What's the total population of each continent, for continents with more than 100 million people?

## Part 2: build the engine (checked)

The exercise asks you to build a small query engine for a CSV table: parse a `SELECT` and run it. It's a satisfying project because each SQL rule you've learnt becomes a few lines of code:

- **Parsing**: split the query into its clauses (`SELECT`, `FROM`, `WHERE`, `ORDER BY`, `LIMIT`).
- **Types**: decide whether each column is numeric, so `population > 5000000` compares numbers and `name = 'Peru'` compares text.
- **WHERE**: compile the conditions into a function. `AND` binds tighter than `OR`, just as in real SQL, so `a OR b AND c` means `a OR (b AND c)`.
- **NULL**: comparisons with NULL are never true (only `IS NULL` matches), and NULLs sort last.
- **LIKE**: translate `%` and `_` into a regular expression.
- **ORDER BY** with a stable sort, then **LIMIT**, then pick the columns.

Real databases add a query **planner** that chooses indexes and join orders, which is where most of their cleverness lives. But the semantics are what you've just implemented.

## Stretch goals

- `SELECT COUNT(*)`, and `GROUP BY` with `COUNT`, `SUM` and `AVG`.
- Brackets in `WHERE`.
- `OFFSET`.
- A small REPL in Node that loads a CSV file and runs queries typed at the prompt.
