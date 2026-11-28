Writing SQL by hand gives full control, but a lot of it is repetitive, and mapping rows to objects is tedious. An **ORM** (object-relational mapper) lets you describe your data model once and query it with code. **Prisma** is one of the most popular for Node.

## The schema

```prisma
// prisma/schema.prisma
model User {
  id    Int     @id @default(autoincrement())
  email String  @unique
  name  String?
  posts Post[]
}

model Post {
  id        Int      @id @default(autoincrement())
  title     String
  published Boolean  @default(false)
  author    User     @relation(fields: [authorId], references: [id], onDelete: Cascade)
  authorId  Int
  createdAt DateTime @default(now())
}
```

One file describes the tables, columns, types, constraints and relations.

## Migrations

```bash
npx prisma migrate dev --name add-posts
```

Prisma compares the schema with the database and writes a **migration**: a SQL file that changes the database step by step. Migrations are committed to Git, so every developer and every server can bring its database to the same state with `prisma migrate deploy`. Never change a production database by hand.

## Querying

```js
import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

const posts = await prisma.post.findMany({
  where: {
    published: true,
    OR: [{ title: { contains: "node", mode: "insensitive" } }, { author: { name: "Ana" } }],
  },
  orderBy: [{ createdAt: "desc" }],
  skip: 20,
  take: 10,
  select: { id: true, title: true, author: { select: { name: true } } },
});

await prisma.post.create({ data: { title: "Hello", authorId: 1 } });
await prisma.post.update({ where: { id: 7 }, data: { published: true } });
await prisma.post.delete({ where: { id: 7 } });
```

The query object maps closely onto SQL (`where` → `WHERE`, `orderBy` → `ORDER BY`, `take`/`skip` → `LIMIT`/`OFFSET`, `select` → the column list), but it's type-checked, and the editor autocompletes field names. The exercise has you implement `findMany`'s filtering, sorting and paging rules, which is a good way to learn exactly what each option does.

## Relations

`include: { posts: true }` loads related rows in the same query. Beware the **N+1 problem**: loading 50 users and then querying each user's posts in a loop is 51 queries; `include` (or a join) does it in one or two.

## Transactions

```js
await prisma.$transaction([
  prisma.account.update({ where: { id: 1 }, data: { balance: { decrement: 100 } } }),
  prisma.account.update({ where: { id: 2 }, data: { balance: { increment: 100 } } }),
]);
```

## When to use SQL

ORMs are great for everyday CRUD. For complex reports, window functions or performance-critical queries, write SQL (`prisma.$queryRaw` with tagged templates, which are still parameterised). Know what SQL your ORM produces: turn on query logging while developing.
