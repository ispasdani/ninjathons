/**
 * Schema problems (database design roadmap). The player writes DBML or a
 * small subset of Postgres DDL. Both parse into one model — tables, columns,
 * keys, foreign keys, enums, indexes, checks and groups — and that model is
 * compared with the target. Positions and wording are not part of the model.
 * The target is always DBML, so a picture and a SQL answer describe the same
 * thing.
 */

export type OnAction = "no action" | "restrict" | "cascade" | "set null" | "set default";

export type SchemaColumn = {
  name: string;
  type: string;
  notNull: boolean;
  unique: boolean;
  identity: boolean;
  defaultExpr: string | null;
};

export type SchemaTable = {
  name: string;
  columns: SchemaColumn[];
  primaryKey: string[];
  checks: string[];
  indexes: { columns: string[]; unique: boolean }[];
};

export type SchemaForeignKey = {
  fromTable: string;
  fromColumns: string[];
  toTable: string;
  toColumns: string[];
  onDelete: OnAction;
  onUpdate: OnAction;
};

export type SchemaEnum = { name: string; values: string[] };
export type SchemaGroup = { name: string; tables: string[] };

export type SchemaModel = {
  tables: SchemaTable[];
  foreignKeys: SchemaForeignKey[];
  enums: SchemaEnum[];
  groups: SchemaGroup[];
};

export type SchemaEdit = "dbml" | "sql";

export const SCHEMA_CHECKS = [
  { id: "tables", label: "Tables" },
  { id: "columns", label: "Columns" },
  { id: "keys", label: "Keys" },
  { id: "relationships", label: "Relationships" },
  { id: "enums", label: "Enums" },
  { id: "extras", label: "Indexes, checks and groups" },
] as const;

export type SchemaCheckResult = { id: string; label: string; ok: boolean; messages: string[] };

export type SchemaVerdict = { passed: number; total: number; results: SchemaCheckResult[] };

export class SchemaSyntaxError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "SchemaSyntaxError";
  }
}

const CONSTRAINT_WORDS = new Set([
  "primary",
  "unique",
  "not",
  "null",
  "default",
  "generated",
  "references",
  "check",
  "constraint",
]);

/** Parse DBML. Throws SchemaSyntaxError on syntax the subset doesn't allow. */
export function parseDbml(source: string): SchemaModel {
  return finish(parseDbmlRaw(stripComments(source)));
}

/** Parse the Postgres subset: CREATE TABLE, CREATE TYPE, CREATE INDEX, ALTER TABLE … FOREIGN KEY. */
export function parseSql(source: string): SchemaModel {
  return finish(parseSqlRaw(stripComments(source)));
}

/**
 * Compare a player's source with the target DBML. A syntax error is a failed
 * verdict, not a throw, so the solve view can show it as a check.
 */
export function gradeSchema(targetDbml: string, source: string, edit: SchemaEdit): SchemaVerdict {
  let target: SchemaModel;
  try {
    target = parseDbml(targetDbml);
  } catch (error) {
    throw new SchemaSyntaxError(`target: ${(error as Error).message}`);
  }
  try {
    const model = edit === "sql" ? parseSql(source) : parseDbml(source);
    return diffSchema(target, model);
  } catch (error) {
    const message = (error as Error).message;
    return {
      passed: 0,
      total: SCHEMA_CHECKS.length,
      results: SCHEMA_CHECKS.map((check, i) => ({
        ...check,
        ok: false,
        messages: i === 0 ? [message] : ["Fix the syntax first."],
      })),
    };
  }
}

export function diffSchema(target: SchemaModel, got: SchemaModel): SchemaVerdict {
  const results: SchemaCheckResult[] = [
    check("tables", "Tables", tableMessages(target, got)),
    check("columns", "Columns", columnMessages(target, got)),
    check("keys", "Keys", keyMessages(target, got)),
    check("relationships", "Relationships", relationshipMessages(target, got)),
    check("enums", "Enums", enumMessages(target, got)),
    check("extras", "Indexes, checks and groups", extraMessages(target, got)),
  ];
  return { passed: results.filter((r) => r.ok).length, total: results.length, results };
}

function check(id: string, label: string, messages: string[]): SchemaCheckResult {
  return { id, label, ok: messages.length === 0, messages };
}

// ─── comments and scanning ───────────────────────────────────────────────────

function stripComments(source: string): string {
  let out = "";
  let i = 0;
  let quote: string | null = null;
  while (i < source.length) {
    const c = source[i];
    const n = source[i + 1];
    if (quote) {
      out += c;
      if (c === quote) quote = null;
      i++;
      continue;
    }
    if (c === "'" || c === '"' || c === "`") {
      quote = c;
      out += c;
      i++;
      continue;
    }
    if ((c === "-" && n === "-") || (c === "/" && n === "/")) {
      while (i < source.length && source[i] !== "\n") i++;
      continue;
    }
    if (c === "/" && n === "*") {
      i += 2;
      while (i < source.length && !(source[i] === "*" && source[i + 1] === "/")) i++;
      i += 2;
      out += " ";
      continue;
    }
    out += c;
    i++;
  }
  return out;
}

class Scan {
  i = 0;
  constructor(readonly s: string) {}
  get done() {
    return this.i >= this.s.length;
  }
  peek() {
    return this.s[this.i] ?? "";
  }
  skipWs() {
    while (/\s/.test(this.peek())) this.i++;
  }
  starts(word: string) {
    const slice = this.s.slice(this.i, this.i + word.length);
    const after = this.s[this.i + word.length] ?? "";
    return slice.toLowerCase() === word.toLowerCase() && !/[A-Za-z0-9_]/.test(after);
  }
  /** A constraint keyword at this position, so a type name doesn't swallow it. */
  atConstraint() {
    return [...CONSTRAINT_WORDS].some((word) => this.starts(word));
  }
  consume(word: string) {
    if (!this.starts(word)) this.fail(`expected ${word}`);
    this.i += word.length;
  }
  ident() {
    const match = /^[A-Za-z_][A-Za-z0-9_]*/.exec(this.s.slice(this.i));
    if (!match) this.fail("expected a name");
    this.i += match[0].length;
    return match[0].toLowerCase();
  }
  fail(message: string): never {
    const line = this.s.slice(0, this.i).split("\n").length;
    throw new SchemaSyntaxError(`Line ${line}: ${message}`);
  }
}

function readEnclosure(scan: Scan, open: string, close: string) {
  if (scan.peek() !== open) scan.fail(`expected ${open}`);
  scan.i++;
  const start = scan.i;
  let depth = 1;
  let quote: string | null = null;
  while (!scan.done) {
    const c = scan.peek();
    if (quote) {
      if (c === quote) quote = null;
      scan.i++;
      continue;
    }
    if (c === "'" || c === '"' || c === "`") {
      quote = c;
      scan.i++;
      continue;
    }
    if (c === open) depth++;
    if (c === close) {
      depth--;
      if (depth === 0) {
        const body = scan.s.slice(start, scan.i);
        scan.i++;
        return body;
      }
    }
    scan.i++;
  }
  scan.fail(`unclosed ${open}`);
}

function splitTop(source: string, separator: string) {
  const parts: string[] = [];
  let start = 0;
  let depth = 0;
  let quote: string | null = null;
  for (let i = 0; i < source.length; i++) {
    const c = source[i];
    if (quote) {
      if (c === quote) quote = null;
      continue;
    }
    if (c === "'" || c === '"' || c === "`") {
      quote = c;
      continue;
    }
    if (c === "(" || c === "[") depth++;
    if (c === ")" || c === "]") depth--;
    if (c === separator && depth === 0) {
      parts.push(source.slice(start, i));
      start = i + 1;
    }
  }
  parts.push(source.slice(start));
  return parts.map((part) => part.trim()).filter(Boolean);
}

// ─── DBML ────────────────────────────────────────────────────────────────────

function emptyTable(name: string): SchemaTable {
  return { name, columns: [], primaryKey: [], checks: [], indexes: [] };
}

function parseDbmlRaw(source: string): SchemaModel {
  const scan = new Scan(source);
  const model: SchemaModel = { tables: [], foreignKeys: [], enums: [], groups: [] };
  while (!scan.done) {
    scan.skipWs();
    if (scan.done) break;
    if (scan.starts("tablegroup")) {
      scan.consume("tablegroup");
      scan.skipWs();
      const name = scan.ident();
      scan.skipWs();
      const body = readEnclosure(scan, "{", "}");
      const tables = body
        .split(/\s+/)
        .map((part) => part.trim().toLowerCase())
        .filter((part) => /^[a-z_][a-z0-9_]*$/.test(part));
      model.groups.push({ name, tables });
      continue;
    }
    if (scan.starts("table")) {
      scan.consume("table");
      scan.skipWs();
      const name = scan.ident();
      scan.skipWs();
      const table = emptyTable(name);
      parseDbmlTable(readEnclosure(scan, "{", "}"), table, model);
      model.tables.push(table);
      continue;
    }
    if (scan.starts("enum")) {
      scan.consume("enum");
      scan.skipWs();
      const name = scan.ident();
      scan.skipWs();
      const values = readEnclosure(scan, "{", "}")
        .split(/\s+/)
        .map((part) => part.replace(/,$/, "").trim().toLowerCase())
        .filter((part) => /^[a-z_][a-z0-9_]*$/.test(part));
      model.enums.push({ name, values });
      continue;
    }
    if (scan.starts("ref")) {
      scan.consume("ref");
      scan.skipWs();
      if (scan.peek() === ":") scan.i++;
      const line = readRestOfLine(scan);
      model.foreignKeys.push(parseRef(line, scan));
      continue;
    }
    scan.fail("expected Table, Enum, Ref or TableGroup");
  }
  return model;
}

function readRestOfLine(scan: Scan) {
  const start = scan.i;
  let quote: string | null = null;
  let depth = 0;
  while (!scan.done) {
    const c = scan.peek();
    if (quote) {
      if (c === quote) quote = null;
      scan.i++;
      continue;
    }
    if (c === "'" || c === '"' || c === "`") {
      quote = c;
      scan.i++;
      continue;
    }
    if (c === "(" || c === "[") depth++;
    if ((c === ")" || c === "]") && depth > 0) depth--;
    if (c === "\n" && depth === 0) break;
    scan.i++;
  }
  const text = scan.s.slice(start, scan.i);
  if (scan.peek() === "\n") scan.i++;
  return text.trim();
}

function parseDbmlTable(body: string, table: SchemaTable, model: SchemaModel) {
  const scan = new Scan(body);
  while (!scan.done) {
    scan.skipWs();
    if (scan.done) break;
    if (scan.starts("indexes")) {
      scan.consume("indexes");
      scan.skipWs();
      for (const line of readEnclosure(scan, "{", "}").split("\n")) parseDbmlIndex(line.trim(), table);
      continue;
    }
    if (scan.starts("checks")) {
      scan.consume("checks");
      scan.skipWs();
      for (const line of readEnclosure(scan, "{", "}").split("\n")) {
        const expr = line.trim().replace(/,$/, "");
        if (expr) table.checks.push(normalizeExpr(expr));
      }
      continue;
    }
    const line = readRestOfLine(scan);
    if (line) parseDbmlColumn(line, table, model);
  }
}

function parseDbmlColumn(line: string, table: SchemaTable, model: SchemaModel) {
  const bracket = line.indexOf("[");
  const head = (bracket === -1 ? line : line.slice(0, bracket)).trim();
  const settings = bracket === -1 ? "" : line.slice(bracket);
  const match = /^([A-Za-z_][A-Za-z0-9_]*)\s+(.+)$/.exec(head);
  if (!match) throw new SchemaSyntaxError(`expected a column name and type in ${table.name}, got "${head}"`);
  const name = match[1].toLowerCase();
  const norm = normalizeType(match[2]);
  const column: SchemaColumn = {
    name,
    type: norm.type,
    notNull: false,
    unique: false,
    identity: norm.identity,
    defaultExpr: null,
  };
  let ref: { toTable: string; toColumns: string[] } | null = null;
  let onDelete: OnAction = "no action";
  let onUpdate: OnAction = "no action";
  if (settings) {
    if (!settings.startsWith("[") || !settings.endsWith("]")) {
      throw new SchemaSyntaxError(`expected settings in brackets for ${table.name}.${name}`);
    }
    for (const raw of splitTop(settings.slice(1, -1), ",")) {
      const piece = raw.trim();
      const colon = piece.indexOf(":");
      const key = (colon === -1 ? piece : piece.slice(0, colon)).trim().toLowerCase();
      const value = colon === -1 ? "" : piece.slice(colon + 1).trim();
      if (key === "pk" || key === "primary key") table.primaryKey = [name];
      else if (key === "increment") column.identity = true;
      else if (key === "unique") column.unique = true;
      else if (key === "not null") column.notNull = true;
      else if (key === "null") column.notNull = false;
      else if (key === "default") column.defaultExpr = normalizeExpr(value);
      else if (key === "note") continue;
      else if (key === "check") table.checks.push(normalizeExpr(value));
      else if (key === "delete") onDelete = parseAction(value);
      else if (key === "update") onUpdate = parseAction(value);
      else if (key === "ref") ref = parseInlineRef(value);
      else throw new SchemaSyntaxError(`unknown setting "${key}" on ${table.name}.${name}`);
    }
  }
  if (table.primaryKey.length === 1 && table.primaryKey[0] === name) column.notNull = true;
  table.columns.push(column);
  if (ref) {
    model.foreignKeys.push({
      fromTable: table.name,
      fromColumns: [name],
      toTable: ref.toTable,
      toColumns: ref.toColumns,
      onDelete,
      onUpdate,
    });
  }
}

function parseInlineRef(value: string) {
  const match = /^[>-]\s*([A-Za-z_][A-Za-z0-9_]*)\.(?:\(([A-Za-z_][A-Za-z0-9_]*)\)|([A-Za-z_][A-Za-z0-9_]*))$/.exec(
    value.trim(),
  );
  if (!match) throw new SchemaSyntaxError(`expected a ref like "> customers.id", got "${value}"`);
  return { toTable: (match[1] ?? "").toLowerCase(), toColumns: [(match[2] ?? match[3] ?? "").toLowerCase()] };
}

function parseDbmlIndex(line: string, table: SchemaTable) {
  if (!line || line.startsWith("//")) return;
  const cleaned = line.replace(/,$/, "").trim();
  if (!cleaned) return;
  const bracket = cleaned.indexOf("[");
  const head = (bracket === -1 ? cleaned : cleaned.slice(0, bracket)).trim();
  const flags = bracket === -1 ? "" : cleaned.slice(bracket + 1, cleaned.endsWith("]") ? -1 : undefined).toLowerCase();
  const columns = head.startsWith("(")
    ? head
        .slice(1, head.endsWith(")") ? -1 : undefined)
        .split(",")
        .map((part) => part.trim().toLowerCase())
        .filter(Boolean)
    : [head.toLowerCase()];
  if (columns.some((column) => !/^[a-z_][a-z0-9_]*$/.test(column))) {
    throw new SchemaSyntaxError(`bad index "${cleaned}" on ${table.name}`);
  }
  if (/\bpk\b/.test(flags) || /primary key/.test(flags)) {
    table.primaryKey = columns;
    for (const column of table.columns) if (columns.includes(column.name)) column.notNull = true;
    return;
  }
  table.indexes.push({ columns, unique: /\bunique\b/.test(flags) });
}

function parseRef(line: string, scan: Scan): SchemaForeignKey {
  const match =
    /^([A-Za-z_][\w]*)\.(?:\(([^)]+)\)|([A-Za-z_][\w]*))\s*[>-]\s*([A-Za-z_][\w]*)\.(?:\(([^)]+)\)|([A-Za-z_][\w]*))\s*(\[[^\]]*\])?\s*$/.exec(
      line.trim(),
    );
  if (!match) scan.fail(`expected a relationship like "orders.customer_id > customers.id", got "${line.trim()}"`);
  const cols = (value: string) =>
    value
      .split(",")
      .map((part) => part.trim().toLowerCase())
      .filter(Boolean);
  let onDelete: OnAction = "no action";
  let onUpdate: OnAction = "no action";
  const settings = match[7];
  if (settings) {
    for (const raw of splitTop(settings.slice(1, -1), ",")) {
      const colon = raw.indexOf(":");
      const key = raw.slice(0, colon).trim().toLowerCase();
      const value = raw.slice(colon + 1).trim();
      if (key === "delete") onDelete = parseAction(value);
      else if (key === "update") onUpdate = parseAction(value);
      else if (key !== "name") throw new SchemaSyntaxError(`unknown relationship setting "${key}"`);
    }
  }
  return {
    fromTable: match[1].toLowerCase(),
    fromColumns: cols(match[2] ?? match[3]),
    toTable: match[4].toLowerCase(),
    toColumns: cols(match[5] ?? match[6]),
    onDelete,
    onUpdate,
  };
}

// ─── SQL ─────────────────────────────────────────────────────────────────────

function parseSqlRaw(source: string): SchemaModel {
  const model: SchemaModel = { tables: [], foreignKeys: [], enums: [], groups: [] };
  for (const statement of splitTop(source, ";")) {
    const scan = new Scan(statement);
    scan.skipWs();
    if (scan.done) continue;
    if (!scan.starts("create") && !scan.starts("alter")) scan.fail("expected CREATE or ALTER");
    if (scan.starts("alter")) {
      parseAlter(statement, model);
      continue;
    }
    scan.consume("create");
    scan.skipWs();
    if (scan.starts("unique")) {
      parseCreateIndex(statement, model, true);
      continue;
    }
    if (scan.starts("index")) {
      parseCreateIndex(statement, model, false);
      continue;
    }
    if (scan.starts("type")) {
      parseCreateType(statement, model);
      continue;
    }
    if (!scan.starts("table")) scan.fail("expected CREATE TABLE, TYPE or INDEX");
    parseCreateTable(statement, model);
  }
  return model;
}

function parseCreateTable(statement: string, model: SchemaModel) {
  const scan = new Scan(statement);
  scan.consume("create");
  scan.skipWs();
  scan.consume("table");
  scan.skipWs();
  const name = scan.ident();
  scan.skipWs();
  const body = readEnclosure(scan, "(", ")");
  scan.skipWs();
  if (!scan.done) scan.fail("unexpected text after CREATE TABLE");
  const table = emptyTable(name);
  for (const item of splitTop(body, ",")) parseSqlItem(item, table, model);
  model.tables.push(table);
}

function parseSqlItem(item: string, table: SchemaTable, model: SchemaModel) {
  const scan = new Scan(item);
  scan.skipWs();
  if (scan.starts("constraint")) {
    scan.consume("constraint");
    scan.skipWs();
    scan.ident();
    scan.skipWs();
  }
  if (scan.starts("primary")) {
    scan.consume("primary");
    scan.skipWs();
    scan.consume("key");
    scan.skipWs();
    table.primaryKey = readNameList(scan);
    return;
  }
  if (scan.starts("unique")) {
    scan.consume("unique");
    scan.skipWs();
    table.indexes.push({ columns: readNameList(scan), unique: true });
    return;
  }
  if (scan.starts("foreign")) {
    model.foreignKeys.push(readForeignKey(scan, table.name));
    return;
  }
  if (scan.starts("check")) {
    scan.consume("check");
    scan.skipWs();
    table.checks.push(normalizeExpr(readEnclosure(scan, "(", ")")));
    return;
  }
  parseSqlColumn(scan, table, model);
}

function parseSqlColumn(scan: Scan, table: SchemaTable, model: SchemaModel) {
  const name = scan.ident();
  scan.skipWs();
  const type = readSqlType(scan);
  const norm = normalizeType(type);
  const column: SchemaColumn = {
    name,
    type: norm.type,
    notNull: false,
    unique: false,
    identity: norm.identity,
    defaultExpr: null,
  };
  let ref: Omit<SchemaForeignKey, "fromTable" | "fromColumns"> | null = null;
  while (!scan.done) {
    scan.skipWs();
    if (scan.done) break;
    if (scan.starts("primary")) {
      scan.consume("primary");
      scan.skipWs();
      scan.consume("key");
      if (table.primaryKey.length) scan.fail(`${table.name} has two primary keys`);
      table.primaryKey = [name];
    } else if (scan.starts("unique")) {
      scan.consume("unique");
      column.unique = true;
    } else if (scan.starts("not")) {
      scan.consume("not");
      scan.skipWs();
      scan.consume("null");
      column.notNull = true;
    } else if (scan.starts("null")) {
      scan.consume("null");
    } else if (scan.starts("default")) {
      scan.consume("default");
      scan.skipWs();
      column.defaultExpr = normalizeExpr(readUntilConstraint(scan));
    } else if (scan.starts("generated")) {
      readIdentity(scan);
      column.identity = true;
    } else if (scan.starts("references")) {
      const fk = readReferences(scan);
      ref = fk;
    } else if (scan.starts("check")) {
      scan.consume("check");
      scan.skipWs();
      table.checks.push(normalizeExpr(readEnclosure(scan, "(", ")")));
    } else if (scan.starts("constraint")) {
      scan.consume("constraint");
      scan.skipWs();
      scan.ident();
    } else scan.fail(`unexpected "${scan.peek()}" in ${table.name}.${name}`);
  }
  table.columns.push(column);
  if (ref) {
    model.foreignKeys.push({ fromTable: table.name, fromColumns: [name], ...ref });
  }
}

function readSqlType(scan: Scan) {
  const start = scan.i;
  if (scan.atConstraint() || scan.done) scan.fail("expected a type");
  while (!scan.done && !scan.atConstraint()) {
    if (scan.peek() === "(") {
      readEnclosure(scan, "(", ")");
      break;
    }
    scan.ident();
    scan.skipWs();
  }
  return scan.s.slice(start, scan.i).trim();
}

function readUntilConstraint(scan: Scan) {
  const start = scan.i;
  let quote: string | null = null;
  let depth = 0;
  while (!scan.done) {
    const c = scan.peek();
    if (quote) {
      if (c === quote) quote = null;
      scan.i++;
      continue;
    }
    if (c === "'" || c === '"') {
      quote = c;
      scan.i++;
      continue;
    }
    if (c === "(") depth++;
    if (c === ")") {
      if (depth === 0) break;
      depth--;
    }
    if (depth === 0 && scan.atConstraint()) break;
    scan.i++;
  }
  return scan.s.slice(start, scan.i).trim();
}

function readIdentity(scan: Scan) {
  scan.consume("generated");
  scan.skipWs();
  if (scan.starts("always")) scan.consume("always");
  else {
    scan.consume("by");
    scan.skipWs();
    scan.consume("default");
  }
  scan.skipWs();
  scan.consume("as");
  scan.skipWs();
  scan.consume("identity");
}

function readNameList(scan: Scan) {
  const body = readEnclosure(scan, "(", ")");
  const names = body.split(",").map((part) => part.trim().toLowerCase());
  if (names.some((name) => !/^[a-z_][a-z0-9_]*$/.test(name))) {
    throw new SchemaSyntaxError("expected a list of column names");
  }
  return names;
}

function readReferences(scan: Scan): Omit<SchemaForeignKey, "fromTable" | "fromColumns"> {
  scan.consume("references");
  scan.skipWs();
  const toTable = scan.ident();
  scan.skipWs();
  const toColumns = readNameList(scan);
  const actions = readActions(scan);
  return { toTable, toColumns, ...actions };
}

function readForeignKey(scan: Scan, fromTable: string): SchemaForeignKey {
  scan.consume("foreign");
  scan.skipWs();
  scan.consume("key");
  scan.skipWs();
  const fromColumns = readNameList(scan);
  scan.skipWs();
  const ref = readReferences(scan);
  return { fromTable, fromColumns, ...ref };
}

function readActions(scan: Scan): { onDelete: OnAction; onUpdate: OnAction } {
  let onDelete: OnAction = "no action";
  let onUpdate: OnAction = "no action";
  for (;;) {
    scan.skipWs();
    if (!scan.starts("on")) break;
    scan.consume("on");
    scan.skipWs();
    const kind = scan.starts("delete") ? "delete" : scan.starts("update") ? "update" : "";
    if (!kind) scan.fail("expected ON DELETE or ON UPDATE");
    scan.consume(kind);
    scan.skipWs();
    const action = readAction(scan);
    if (kind === "delete") onDelete = action;
    else onUpdate = action;
  }
  return { onDelete, onUpdate };
}

function readAction(scan: Scan): OnAction {
  if (scan.starts("no")) {
    scan.consume("no");
    scan.skipWs();
    scan.consume("action");
    return "no action";
  }
  if (scan.starts("cascade")) {
    scan.consume("cascade");
    return "cascade";
  }
  if (scan.starts("restrict")) {
    scan.consume("restrict");
    return "restrict";
  }
  if (scan.starts("set")) {
    scan.consume("set");
    scan.skipWs();
    if (scan.starts("null")) {
      scan.consume("null");
      return "set null";
    }
    scan.consume("default");
    return "set default";
  }
  scan.fail("expected a delete or update action");
}

function parseCreateType(statement: string, model: SchemaModel) {
  const match = /^create\s+type\s+([A-Za-z_][\w]*)\s+as\s+enum\s*\(([\s\S]*)\)\s*$/i.exec(statement.trim());
  if (!match) throw new SchemaSyntaxError("expected CREATE TYPE name AS ENUM (...)");
  const values = splitTop(match[2], ",").map((part) => {
    const text = part.trim();
    if (text.startsWith("'") && text.endsWith("'")) return text.slice(1, -1).toLowerCase();
    throw new SchemaSyntaxError(`enum value ${text} should be a quoted string`);
  });
  model.enums.push({ name: match[1].toLowerCase(), values });
}

function parseCreateIndex(statement: string, model: SchemaModel, unique: boolean) {
  const match = /^create\s+(?:unique\s+)?index\s+[A-Za-z_][\w]*\s+on\s+([A-Za-z_][\w]*)\s*\(([^)]+)\)\s*$/i.exec(
    statement.trim(),
  );
  if (!match) throw new SchemaSyntaxError("expected CREATE INDEX name ON table (columns)");
  const table = model.tables.find((item) => item.name === match[1].toLowerCase());
  if (!table) throw new SchemaSyntaxError(`index on unknown table ${match[1]}`);
  table.indexes.push({
    columns: match[2].split(",").map((part) => part.trim().toLowerCase()),
    unique,
  });
}

function parseAlter(statement: string, model: SchemaModel) {
  const match =
    /^alter\s+table\s+([A-Za-z_][\w]*)\s+add\s+constraint\s+[A-Za-z_][\w]*\s+foreign\s+key\s*\(([^)]+)\)\s+references\s+([A-Za-z_][\w]*)\s*\(([^)]+)\)([\s\S]*)$/i.exec(
      statement.trim(),
    );
  if (!match) throw new SchemaSyntaxError("expected ALTER TABLE … ADD CONSTRAINT … FOREIGN KEY");
  const scan = new Scan(match[5] ?? "");
  const actions = readActions(scan);
  scan.skipWs();
  if (!scan.done) scan.fail("unexpected text after FOREIGN KEY");
  model.foreignKeys.push({
    fromTable: match[1].toLowerCase(),
    fromColumns: match[2].split(",").map((part) => part.trim().toLowerCase()),
    toTable: match[3].toLowerCase(),
    toColumns: match[4].split(",").map((part) => part.trim().toLowerCase()),
    ...actions,
  });
}

// ─── normalisation ───────────────────────────────────────────────────────────

function normalizeType(raw: string): { type: string; identity: boolean } {
  let text = raw.trim().toLowerCase().replace(/\s+/g, " ");
  let identity = false;
  if (text === "serial" || text === "serial4") {
    text = "integer";
    identity = true;
  } else if (text === "bigserial" || text === "serial8") {
    text = "bigint";
    identity = true;
  } else if (text === "smallserial" || text === "serial2") {
    text = "smallint";
    identity = true;
  }
  const sized = /^([a-z ]+?)(\([^)]*\))?$/.exec(text);
  const base = (sized?.[1] ?? text).trim();
  const args = sized?.[2]?.replace(/\s+/g, "") ?? "";
  const aliases: Record<string, string> = {
    int: "integer",
    int4: "integer",
    integer: "integer",
    bigint: "bigint",
    int8: "bigint",
    smallint: "smallint",
    int2: "smallint",
    bool: "boolean",
    boolean: "boolean",
    text: "text",
    varchar: "text",
    "character varying": "text",
    char: "text",
    character: "text",
    timestamptz: "timestamptz",
    "timestamp with time zone": "timestamptz",
    timestamp: "timestamp",
    "timestamp without time zone": "timestamp",
    numeric: "numeric",
    decimal: "numeric",
    date: "date",
    uuid: "uuid",
    json: "json",
    jsonb: "jsonb",
    real: "real",
    float4: "real",
    "double precision": "double precision",
    float8: "double precision",
  };
  if (base === "varchar" || base === "character varying") {
    return { type: args ? `varchar${args}` : "text", identity };
  }
  if (base === "numeric" || base === "decimal") return { type: args ? `numeric${args}` : "numeric", identity };
  return { type: (aliases[base] ?? base) + (aliases[base] && aliases[base] !== "numeric" ? "" : ""), identity };
}

function normalizeExpr(raw: string): string {
  let text = raw.trim();
  if (text.startsWith("`") && text.endsWith("`")) text = text.slice(1, -1).trim();
  text = text.toLowerCase().replace(/\s+/g, " ").trim();
  text = text.replace(/::[a-z0-9_ ]+$/, "").trim();
  if (text === "current_timestamp" || text === "current_timestamp()") text = "now()";
  if (text.startsWith("(") && text.endsWith(")") && balanced(text.slice(1, -1))) text = normalizeExpr(text.slice(1, -1));
  return text;
}

function balanced(text: string) {
  let depth = 0;
  for (const c of text) {
    if (c === "(") depth++;
    if (c === ")") depth--;
    if (depth < 0) return false;
  }
  return depth === 0;
}

function parseAction(raw: string): OnAction {
  const text = raw.trim().toLowerCase().replace(/[_-]+/g, " ").replace(/\s+/g, " ");
  if (text === "cascade" || text === "restrict" || text === "no action" || text === "set null" || text === "set default") {
    return text;
  }
  throw new SchemaSyntaxError(`unknown action "${raw}"`);
}

function finish(model: SchemaModel): SchemaModel {
  for (const table of model.tables) {
    const pk = new Set(table.primaryKey);
    for (const column of table.columns) if (pk.has(column.name)) column.notNull = true;
    // A one-column primary key is already unique; the flag would disagree
    // between `id integer [pk]` and `id integer [pk, unique]`.
    if (table.primaryKey.length === 1) {
      const column = table.columns.find((item) => item.name === table.primaryKey[0]);
      if (column) column.unique = false;
    }
    for (const column of table.columns) {
      const solePk = table.primaryKey.length === 1 && table.primaryKey[0] === column.name;
      if (column.unique && !solePk) table.indexes.push({ columns: [column.name], unique: true });
    }
    for (const index of table.indexes) {
      if (index.unique && index.columns.length === 1) {
        const column = table.columns.find((item) => item.name === index.columns[0]);
        const solePk = table.primaryKey.length === 1 && table.primaryKey[0] === index.columns[0];
        if (column && !solePk) column.unique = true;
      }
    }
    const seen = new Set<string>();
    table.indexes = table.indexes.filter((index) => {
      const key = `${index.unique ? "u" : "i"}:${index.columns.join(",")}`;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
    table.checks = [...new Set(table.checks)];
  }
  return model;
}

// ─── diff ────────────────────────────────────────────────────────────────────

function tableMessages(target: SchemaModel, got: SchemaModel) {
  return setMessages(
    target.tables.map((table) => table.name),
    got.tables.map((table) => table.name),
    (name) => `missing table ${name}`,
    (name) => `unexpected table ${name}`,
  );
}

function columnMessages(target: SchemaModel, got: SchemaModel) {
  const messages: string[] = [];
  const gotTables = new Map(got.tables.map((table) => [table.name, table]));
  for (const table of target.tables) {
    const other = gotTables.get(table.name);
    if (!other) {
      messages.push(`missing table ${table.name}`);
      continue;
    }
    const theirs = new Map(other.columns.map((column) => [column.name, column]));
    for (const column of table.columns) {
      const gotColumn = theirs.get(column.name);
      if (!gotColumn) {
        messages.push(`${table.name} is missing ${column.name}`);
        continue;
      }
      if (gotColumn.type !== column.type) {
        messages.push(`${table.name}.${column.name} is ${gotColumn.type}; expected ${column.type}`);
      }
      if (gotColumn.notNull !== column.notNull) {
        messages.push(`${table.name}.${column.name} should ${column.notNull ? "be NOT NULL" : "allow null"}`);
      }
      if (gotColumn.unique !== column.unique) {
        messages.push(`${table.name}.${column.name} should ${column.unique ? "be unique" : "not be unique"}`);
      }
      if (gotColumn.identity !== column.identity) {
        messages.push(`${table.name}.${column.name} should ${column.identity ? "be an identity" : "not be an identity"}`);
      }
      if (gotColumn.defaultExpr !== column.defaultExpr) {
        messages.push(
          `${table.name}.${column.name} default is ${gotColumn.defaultExpr ?? "empty"}; expected ${column.defaultExpr ?? "none"}`,
        );
      }
    }
    for (const column of other.columns) {
      if (!table.columns.some((item) => item.name === column.name)) {
        messages.push(`${table.name} has an unexpected column ${column.name}`);
      }
    }
  }
  for (const table of got.tables) {
    if (!target.tables.some((item) => item.name === table.name)) messages.push(`unexpected table ${table.name}`);
  }
  return messages;
}

function keyMessages(target: SchemaModel, got: SchemaModel) {
  const messages: string[] = [];
  const gotTables = new Map(got.tables.map((table) => [table.name, table]));
  for (const table of target.tables) {
    const other = gotTables.get(table.name);
    const want = table.primaryKey.join(", ") || "none";
    if (!other) {
      messages.push(`${table.name} should have primary key (${want})`);
      continue;
    }
    const have = other.primaryKey.join(", ") || "none";
    if (want !== have) messages.push(`${table.name} primary key is (${have}); expected (${want})`);
  }
  return messages;
}

function fkLabel(fk: SchemaForeignKey) {
  return `${fk.fromTable} (${fk.fromColumns.join(", ")}) → ${fk.toTable} (${fk.toColumns.join(", ")})`;
}

function relationshipMessages(target: SchemaModel, got: SchemaModel) {
  const messages: string[] = [];
  const key = (fk: SchemaForeignKey) =>
    `${fk.fromTable}|${fk.fromColumns.join(",")}|${fk.toTable}|${fk.toColumns.join(",")}`;
  const gotBy = new Map(got.foreignKeys.map((fk) => [key(fk), fk]));
  const targetKeys = new Set(target.foreignKeys.map(key));
  for (const fk of target.foreignKeys) {
    const other = gotBy.get(key(fk));
    if (!other) {
      messages.push(`missing foreign key ${fkLabel(fk)}`);
      continue;
    }
    if (other.onDelete !== fk.onDelete) {
      messages.push(`${fkLabel(fk)} on delete is ${other.onDelete}; expected ${fk.onDelete}`);
    }
    if (other.onUpdate !== fk.onUpdate) {
      messages.push(`${fkLabel(fk)} on update is ${other.onUpdate}; expected ${fk.onUpdate}`);
    }
  }
  for (const fk of got.foreignKeys) {
    if (!targetKeys.has(key(fk))) messages.push(`unexpected foreign key ${fkLabel(fk)}`);
  }
  return messages;
}

function enumMessages(target: SchemaModel, got: SchemaModel) {
  const messages: string[] = [];
  const gotBy = new Map(got.enums.map((item) => [item.name, item]));
  for (const item of target.enums) {
    const other = gotBy.get(item.name);
    if (!other) {
      messages.push(`missing enum ${item.name}`);
      continue;
    }
    if (other.values.join(",") !== item.values.join(",")) {
      messages.push(`${item.name} values are ${other.values.join(", ") || "empty"}; expected ${item.values.join(", ")}`);
    }
  }
  for (const item of got.enums) {
    if (!target.enums.some((want) => want.name === item.name)) messages.push(`unexpected enum ${item.name}`);
  }
  return messages;
}

function extraMessages(target: SchemaModel, got: SchemaModel) {
  const indexKey = (table: string, index: SchemaTable["indexes"][number]) =>
    `${table}|${index.unique ? "unique" : "index"}|${index.columns.join(",")}`;
  const indexes = (model: SchemaModel) =>
    model.tables.flatMap((table) => table.indexes.map((index) => indexKey(table.name, index)));
  const checks = (model: SchemaModel) =>
    model.tables.flatMap((table) => table.checks.map((expr) => `${table.name}|${expr}`));
  const groups = (model: SchemaModel) => model.groups.map((group) => `${group.name}|${[...group.tables].sort().join(",")}`);
  return [
    ...setMessages(indexes(target), indexes(got), (key) => `missing ${prettyIndex(key)}`, (key) => `unexpected ${prettyIndex(key)}`),
    ...setMessages(checks(target), checks(got), (key) => `missing check ${prettyCheck(key)}`, (key) => `unexpected check ${prettyCheck(key)}`),
    ...setMessages(groups(target), groups(got), (key) => `missing group ${prettyGroup(key)}`, (key) => `unexpected group ${prettyGroup(key)}`),
  ];
}

function prettyIndex(key: string) {
  const [table, kind, columns] = key.split("|");
  return `${kind} (${columns}) on ${table}`;
}
function prettyCheck(key: string) {
  const [table, expr] = key.split("|");
  return `${expr} on ${table}`;
}
function prettyGroup(key: string) {
  const [name, tables] = key.split("|");
  return `${name} (${tables})`;
}

function setMessages(want: string[], have: string[], missing: (key: string) => string, extra: (key: string) => string) {
  const haveSet = new Set(have);
  const wantSet = new Set(want);
  return [
    ...want.filter((key) => !haveSet.has(key)).map(missing),
    ...have.filter((key) => !wantSet.has(key)).map(extra),
  ];
}
