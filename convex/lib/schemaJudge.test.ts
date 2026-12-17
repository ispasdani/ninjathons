import { describe, expect, it } from "vitest";

import { gradeSchema, parseDbml, parseSql } from "./schemaJudge";

const customers = `
Table customers {
  id integer [pk]
  email text [unique, not null]
  name text [not null]
}
`;

describe("parse", () => {
  it("treats DBML and Postgres as the same model", () => {
    const sql = `
      CREATE TABLE customers (
        id integer PRIMARY KEY,
        email text NOT NULL UNIQUE,
        name text NOT NULL
      );
    `;
    expect(parseSql(sql)).toEqual(parseDbml(customers));
  });

  it("folds type aliases, identity and defaults", () => {
    const dbml = `
      Table tasks {
        id serial [pk]
        done boolean [not null, default: \`false\`]
        created_at timestamptz [not null, default: \`now()\`]
      }
    `;
    const sql = `
      CREATE TABLE tasks (
        id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
        done boolean NOT NULL DEFAULT false,
        created_at timestamp with time zone NOT NULL DEFAULT current_timestamp
      );
    `;
    const model = parseDbml(dbml);
    expect(model.tables[0].columns.map((column) => [column.name, column.type, column.identity, column.defaultExpr])).toEqual([
      ["id", "integer", true, null],
      ["done", "boolean", false, "false"],
      ["created_at", "timestamptz", false, "now()"],
    ]);
    expect(parseSql(sql)).toEqual(model);
  });

  it("reads relationships, enums, checks, indexes and groups", () => {
    const dbml = `
      Enum order_status { pending paid cancelled }
      Table orders {
        id integer [pk]
        customer_id integer [not null]
        status order_status [not null]
        quantity integer [not null, check: \`quantity > 0\`]
        indexes { (customer_id, status) }
      }
      Table customers { id integer [pk] }
      Ref: orders.customer_id > customers.id [delete: restrict]
      TableGroup sales { orders customers }
    `;
    const model = parseDbml(dbml);
    expect(model.enums).toEqual([{ name: "order_status", values: ["pending", "paid", "cancelled"] }]);
    expect(model.foreignKeys[0]).toMatchObject({ onDelete: "restrict", fromTable: "orders", toTable: "customers" });
    expect(model.tables.find((table) => table.name === "orders")?.checks).toEqual(["quantity > 0"]);
    expect(model.tables.find((table) => table.name === "orders")?.indexes).toEqual([
      { columns: ["customer_id", "status"], unique: false },
    ]);
    expect(model.groups).toEqual([{ name: "sales", tables: ["orders", "customers"] }]);
  });

  it("reads a composite key and a composite foreign key from SQL", () => {
    const sql = `
      CREATE TABLE cities (
        country_code text NOT NULL,
        name text NOT NULL,
        PRIMARY KEY (country_code, name)
      );
      CREATE TABLE venues (
        id integer PRIMARY KEY,
        country_code text NOT NULL,
        city_name text NOT NULL
      );
      ALTER TABLE venues ADD CONSTRAINT venues_city_fk
        FOREIGN KEY (country_code, city_name) REFERENCES cities (country_code, name) ON DELETE RESTRICT;
    `;
    const model = parseSql(sql);
    expect(model.tables.find((table) => table.name === "cities")?.primaryKey).toEqual(["country_code", "name"]);
    expect(model.foreignKeys[0].fromColumns).toEqual(["country_code", "city_name"]);
    expect(model.foreignKeys[0].onDelete).toBe("restrict");
  });
});

describe("gradeSchema", () => {
  it("accepts a matching answer and names a near miss", () => {
    const ok = gradeSchema(customers, customers, "dbml");
    expect(ok.passed).toBe(ok.total);

    const wrong = gradeSchema(customers, "Table customers {\n  id integer [pk]\n  email text [not null]\n  name text [not null]\n}\n", "dbml");
    expect(wrong.passed).toBeLessThan(wrong.total);
    expect(wrong.results.find((result) => result.id === "columns")?.messages.join(" ")).toContain("unique");
  });

  it("turns a syntax error into a failed verdict", () => {
    const verdict = gradeSchema(customers, "Table {", "dbml");
    expect(verdict.passed).toBe(0);
    expect(verdict.results[0].messages[0]).toContain("Line");
  });

  it("accepts SQL that describes the DBML target", () => {
    const sql = `
      CREATE TABLE customers (
        id int PRIMARY KEY,
        email text UNIQUE NOT NULL,
        name text NOT NULL
      );
    `;
    expect(gradeSchema(customers, sql, "sql").passed).toBe(6);
  });
});
