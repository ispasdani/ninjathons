function runStatements(statements) {
  const rows = [];
  const out = [];
  const parseWhere = (w) => {
    if (!w) return () => true;
    const conds = w.split(" AND ").map((c) => {
      const m = /^(\w+)(<=|>=|!=|=|<|>)(.+)$/.exec(c.trim());
      return [m[1], m[2], m[3]];
    });
    const cmp = (a, op, b) => {
      const x = typeof a === "number" ? b : b; a = String(a);
      return { "=": a === x, "!=": a !== x, "<": a < x, ">": a > x, "<=": a <= x, ">=": a >= x }[op];
    };
    return (row) => conds.every(([col, op, v]) => cmp(row[col], op, v));
  };
  for (const s of statements) {
    if (s.startsWith("INSERT ")) {
      const [id, name, age] = s.slice(7).split(" ");
      if (rows.some((r) => r.id === Number(id))) { out.push("error: duplicate key " + id); continue; }
      rows.push({ id: Number(id), name, age: Number(age) });
      out.push("INSERT 1");
    } else if (s.startsWith("UPDATE ")) {
      const m = /^UPDATE (\w+)=(\S+)(?: WHERE (.+))?$/.exec(s);
      const col = m[1], value = col === "name" ? m[2] : Number(m[2]);
      const match = rows.filter(parseWhere(m[3]));
      if (col === "id" && match.length) {
        const others = rows.filter((r) => !match.includes(r));
        if (match.length > 1 || others.some((r) => r.id === value)) { out.push("error: duplicate key " + value); continue; }
      }
      for (const r of match) r[col] = value;
      out.push("UPDATE " + match.length);
    } else if (s.startsWith("DELETE")) {
      const m = /^DELETE(?: WHERE (.+))?$/.exec(s);
      const test = parseWhere(m[1]);
      let n = 0;
      for (let i = rows.length - 1; i >= 0; i--) if (test(rows[i])) { rows.splice(i, 1); n++; }
      out.push("DELETE " + n);
    } else if (s.startsWith("SELECT")) {
      const m = /^SELECT(?: WHERE (.+))?$/.exec(s);
      const found = rows.filter(parseWhere(m[1])).sort((a, b) => a.id - b.id);
      out.push(found.length ? found.map((r) => r.id + ":" + r.name + ":" + r.age).join(" ") : "(0 rows)");
    }
  }
  return out;
}
