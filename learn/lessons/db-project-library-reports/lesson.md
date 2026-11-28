The final project of the course: design the database for a small lending library, then write the queries the librarians need, ending with an overdue-fines report.

## Part 1: the schema

Design tables for:

- **books** (title, author, ISBN, year) and **copies** (a library can own several copies of the same book),
- **members** (name, email, joined),
- **loans** (which copy, which member, when it was borrowed, when it's due, when it was returned).

Decide primary keys, foreign keys and their `ON DELETE` rules, `NOT NULL` and `UNIQUE` constraints, and a `CHECK` that a book can't be due before it was borrowed. Draw the diagram, then write the `CREATE TABLE` statements and load some sample data.

Questions to settle along the way:

- Can a copy be on loan to two people at once? How would you prevent it? (A partial unique index on `copy_id` where `returned_at IS NULL` is one neat answer.)
- What should happen to loans if a member is deleted? To the member if they have unpaid fines?
- Which columns will be searched often and deserve an index?

## Part 2: the queries

Write a query for each:

1. Books currently on loan, with the member's name and the due date.
2. Overdue loans, oldest first.
3. The ten most borrowed books this year.
4. Members who have never borrowed anything.
5. Each member's number of loans and average loan length.
6. Books with no copies currently available.

## Part 3: the fines report (checked)

The exercise checks the report: for each member with late loans, their total fine and the list of late books, sorted by fine. A loan's lateness counts up to today if it hasn't been returned; each late loan's fine is capped. It combines everything from this course:

- **joins** to get names and titles (an inner join, so loans for unknown members drop out),
- **date arithmetic** for days late,
- a **filter** on lateness,
- **aggregation** per member, and
- **sorting** by the total.

Solve it in code for the exercise, then write the same report as one SQL query against your schema and compare.

## What's next

You can now design a relational schema, query it confidently and keep it consistent. In the NodeJS course you'll connect to PostgreSQL from a server, first with raw SQL and then with an ORM, and build the back end of real apps on top.
