function validateRows(columns, rows) {
  const cols = columns.map((c) => {
    const [name, type, ...flags] = c.split(" ");
    return { name, type, notNull: flags.includes("NOT_NULL"), unique: flags.includes("UNIQUE") };
  });
  const seen = cols.map(() => new Set());
  const out = [];
  rows.forEach((row, r) => {
    const cells = row.split(",");
    if (cells.length !== cols.length) { out.push("row " + (r + 1) + ": expected " + cols.length + " values, got " + cells.length); return; }
    cols.forEach((c, i) => {
      const v = cells[i].trim();
      if (v === "NULL") { if (c.notNull) out.push("row " + (r + 1) + ": " + c.name + " cannot be NULL"); else if (c.unique) { if (seen[i].has(v)) out.push("row " + (r + 1) + ": duplicate " + c.name + " " + v); seen[i].add(v); } return; }
      let ok = true;
      if (c.type === "INTEGER") ok = /^-?\d+$/.test(v);
      else if (c.type === "BOOLEAN") ok = v === "true" || v === "false";
      else if (c.type === "DATE") {
        const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(v);
        ok = !!m && (() => { const d = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3])); return d.getUTCMonth() === +m[2] - 1 && d.getUTCDate() === +m[3]; })();
      }
      if (!ok) { out.push("row " + (r + 1) + ": " + c.name + " is not a valid " + c.type); return; }
      if (c.unique) {
        if (seen[i].has(v)) out.push("row " + (r + 1) + ": duplicate " + c.name + " " + v);
        seen[i].add(v);
      }
    });
  });
  return out.length ? out : ["ok"];
}
