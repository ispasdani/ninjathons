function runQuery(header, rows, query) {
  const cols = header.split(",");
  const types = cols.map((_, i) => rows.every((r) => r.split(",")[i] === "" || !Number.isNaN(Number(r.split(",")[i]))) ? "number" : "text");
  const table = rows.map((r) => r.split(",").map((v, i) => (types[i] === "number" && v !== "" ? Number(v) : v === "" ? null : v)));
  const idx = Object.fromEntries(cols.map((c, i) => [c, i]));
  const m = /^SELECT (.+?) FROM \w+(?: WHERE (.+?))?(?: ORDER BY (\w+)(?: (ASC|DESC))?)?(?: LIMIT (\d+))?$/.exec(query.trim());
  if (!m) return ["error: cannot parse"];
  const [, selectPart, wherePart, orderCol, orderDir, limitPart] = m;
  const selected = selectPart.trim() === "*" ? cols : selectPart.split(",").map((s) => s.trim());
  for (const c of selected.concat(orderCol ? [orderCol] : [])) if (!(c in idx)) return ["error: no column " + c];
  const literal = (t) => (/^'.*'$/.test(t) ? t.slice(1, -1) : Number(t));
  const condition = (text) => {
    const nm = /^(\w+) IS (NOT )?NULL$/.exec(text);
    if (nm) { if (!(nm[1] in idx)) throw new Error("no column " + nm[1]); return (row) => (row[idx[nm[1]]] === null) !== !!nm[2]; }
    const lm = /^(\w+) LIKE '(.*)'$/.exec(text);
    if (lm) {
      if (!(lm[1] in idx)) throw new Error("no column " + lm[1]);
      const re = new RegExp("^" + lm[2].split("").map((ch) => (ch === "%" ? ".*" : ch === "_" ? "." : ch.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))).join("") + "$", "i");
      return (row) => row[idx[lm[1]]] !== null && re.test(String(row[idx[lm[1]]]));
    }
    const cm = /^(\w+) (=|!=|<>|<=|>=|<|>) (.+)$/.exec(text);
    if (!cm) throw new Error("cannot parse");
    if (!(cm[1] in idx)) throw new Error("no column " + cm[1]);
    const v = literal(cm[3]);
    const op = cm[2] === "<>" ? "!=" : cm[2];
    return (row) => {
      const x = row[idx[cm[1]]];
      if (x === null) return false;
      return { "=": x === v, "!=": x !== v, "<": x < v, ">": x > v, "<=": x <= v, ">=": x >= v }[op];
    };
  };
  let test = () => true;
  if (wherePart) {
    try {
      const ors = wherePart.split(" OR ").map((part) => part.split(" AND ").map((c) => condition(c.trim())));
      test = (row) => ors.some((ands) => ands.every((f) => f(row)));
    } catch (e) {
      return ["error: " + e.message];
    }
  }
  let result = table.filter(test);
  if (orderCol) {
    const i = idx[orderCol], sign = orderDir === "DESC" ? -1 : 1;
    result = result.map((r, k) => [r, k]).sort((a, b) => {
      const x = a[0][i], y = b[0][i];
      if (x === y) return a[1] - b[1];
      if (x === null) return sign;
      if (y === null) return -sign;
      return sign * (x < y ? -1 : 1);
    }).map((p) => p[0]);
  }
  if (limitPart !== undefined) result = result.slice(0, Number(limitPart));
  const show = (v) => (v === null ? "NULL" : String(v));
  return [selected.join("|"), ...result.map((r) => selected.map((c) => show(r[idx[c]])).join("|"))];
}
