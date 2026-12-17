import type { SchemaForeignKey, SchemaModel, SchemaTable } from "@/convex/lib/schemaJudge";

const COL_W = 228;
const GAP_X = 64;
const GAP_Y = 28;
const PAD = 8;
const HEADER = 36;
const ROW = 32;

type Box = {
  kind: "table" | "enum";
  name: string;
  x: number;
  y: number;
  h: number;
  rows: { label: string; detail: string; key: boolean }[];
  footer: string[];
};

/**
 * A schema drawn from the same model the judge compares. Tables sit on a
 * grid; a line is a foreign key. Layout is computed, so a lesson can render
 * this on the server.
 */
export function SchemaDiagram({ model, title }: { model: SchemaModel; title?: string }) {
  if (model.tables.length === 0 && model.enums.length === 0) {
    return <p className="px-3 py-6 text-[13px] text-muted-foreground">Nothing to draw yet.</p>;
  }
  const boxes = layout(model);
  const width = Math.max(...boxes.map((box) => box.x + COL_W)) + PAD;
  const height = Math.max(...boxes.map((box) => box.y + box.h)) + PAD;
  const byName = new Map(boxes.filter((box) => box.kind === "table").map((box) => [box.name, box]));

  return (
    <figure className="overflow-x-auto border bg-background">
      {title && (
        <figcaption className="border-b px-3 py-1.5 font-mono text-[11px] tracking-[0.12em] text-muted-foreground uppercase">
          {title}
        </figcaption>
      )}
      <svg
        role="img"
        aria-label={model.tables.map((table) => table.name).join(", ") || "Schema"}
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        className="block"
      >
        {model.foreignKeys.map((fk, i) => (
          <FkLine key={i} fk={fk} boxes={byName} />
        ))}
        {boxes.map((box) => (
          <g key={`${box.kind}-${box.name}`}>
            <rect
              x={box.x}
              y={box.y}
              width={COL_W}
              height={box.h}
              rx={2}
              fill="var(--bg-secondary)"
              stroke="var(--border-strong)"
            />
            <text x={box.x + 10} y={box.y + 16} fill="var(--foreground)" fontSize={13} fontFamily="ui-monospace, monospace">
              {box.name}
            </text>
            <text x={box.x + 10} y={box.y + 30} fill="var(--muted-foreground)" fontSize={10} fontFamily="ui-monospace, monospace">
              {box.kind === "enum" ? "enum" : (groupOf(model, box.name) ?? "table")}
            </text>
            {box.rows.map((row, index) => (
              <g key={row.label}>
                <text
                  x={box.x + 10}
                  y={box.y + HEADER + index * ROW + 12}
                  fill={row.key ? "var(--brand-text)" : "var(--foreground)"}
                  fontSize={12}
                  fontFamily="ui-monospace, monospace"
                >
                  {row.label}
                </text>
                <text
                  x={box.x + 10}
                  y={box.y + HEADER + index * ROW + 26}
                  fill="var(--muted-foreground)"
                  fontSize={11}
                  fontFamily="ui-monospace, monospace"
                >
                  {row.detail}
                </text>
              </g>
            ))}
            {box.footer.map((line, index) => (
              <text
                key={line}
                x={box.x + 10}
                y={box.y + HEADER + box.rows.length * ROW + 14 + index * 16}
                fill="var(--muted-foreground)"
                fontSize={11}
                fontFamily="ui-monospace, monospace"
              >
                {line}
              </text>
            ))}
          </g>
        ))}
      </svg>
    </figure>
  );
}

function groupOf(model: SchemaModel, table: string) {
  return model.groups.find((group) => group.tables.includes(table))?.name;
}

function layout(model: SchemaModel): Box[] {
  const boxes: Box[] = [
    ...model.enums.map((item) => ({
      kind: "enum" as const,
      name: item.name,
      x: 0,
      y: 0,
      h: HEADER + item.values.length * ROW + 8,
      rows: item.values.map((value) => ({ label: value, detail: "", key: false })),
      footer: [],
    })),
    ...model.tables.map((table) => boxFor(table)),
  ];
  const columns = boxes.length > 4 ? 3 : Math.max(1, Math.min(2, boxes.length));
  const rowHeights: number[] = [];
  boxes.forEach((box, index) => {
    const row = Math.floor(index / columns);
    rowHeights[row] = Math.max(rowHeights[row] ?? 0, box.h);
  });
  const rowY: number[] = [];
  rowHeights.forEach((height, row) => {
    rowY[row] = PAD + rowHeights.slice(0, row).reduce((sum, item) => sum + item + GAP_Y, 0);
  });
  return boxes.map((box, index) => {
    const column = index % columns;
    const row = Math.floor(index / columns);
    return { ...box, x: PAD + column * (COL_W + GAP_X), y: rowY[row] ?? PAD };
  });
}

function boxFor(table: SchemaTable): Box {
  const pk = new Set(table.primaryKey);
  const footer = [
    ...table.indexes.map((index) => `${index.unique ? "unique" : "index"} (${index.columns.join(", ")})`),
    ...table.checks.map((expr) => `check ${expr}`),
  ];
  return {
    kind: "table",
    name: table.name,
    x: 0,
    y: 0,
    h: HEADER + table.columns.length * ROW + footer.length * 16 + 10,
    rows: table.columns.map((column) => ({
      label: column.name,
      detail: [column.type, column.identity ? "identity" : "", pk.has(column.name) ? "pk" : "", column.unique ? "unique" : "", column.notNull ? "" : "null", column.defaultExpr ? `= ${column.defaultExpr}` : ""]
        .filter(Boolean)
        .join(" "),
      key: pk.has(column.name),
    })),
    footer,
  };
}

function FkLine({ fk, boxes }: { fk: SchemaForeignKey; boxes: Map<string, Box> }) {
  const from = boxes.get(fk.fromTable);
  const to = boxes.get(fk.toTable);
  if (!from || !to) return null;
  const y1 = rowCenter(from, fk.fromColumns[0]);
  const y2 = rowCenter(to, fk.toColumns[0]);
  const same = from.name === to.name;
  const forward = to.x >= from.x;
  const x1 = same || forward ? from.x + COL_W : from.x;
  const x2 = same ? from.x + COL_W : forward ? to.x : to.x + COL_W;
  const bend = same ? 36 : Math.max(24, Math.abs(x2 - x1) / 2);
  const c1 = x1 + (same || forward ? bend : -bend);
  const c2 = x2 + (same ? bend : forward ? -bend : bend);
  return (
    <path
      d={`M ${x1} ${y1} C ${c1} ${y1}, ${c2} ${y2}, ${x2} ${y2}`}
      fill="none"
      stroke="var(--foreground)"
      strokeOpacity={0.45}
      strokeWidth={1.25}
    />
  );
}

function rowCenter(box: Box, column: string | undefined) {
  const index = box.rows.findIndex((row) => row.label === column);
  return box.y + HEADER + (index < 0 ? 0 : index) * ROW + 16;
}
