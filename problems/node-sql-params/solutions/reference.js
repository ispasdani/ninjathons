function namedToPositional(sql, paramsJson) {
  const params = JSON.parse(paramsJson);
  const order = [];
  let out = "", i = 0;
  while (i < sql.length) {
    const ch = sql[i];
    if (ch === "'") {
      const j = sql.indexOf("'", i + 1);
      const end = j === -1 ? sql.length : j + 1;
      out += sql.slice(i, end);
      i = end;
      continue;
    }
    if (ch === ":" && sql[i + 1] === ":") { out += "::"; i += 2; while (/\w/.test(sql[i] ?? "")) out += sql[i++]; continue; }
    if (ch === ":" && /[A-Za-z_]/.test(sql[i + 1] ?? "")) {
      let j = i + 1;
      while (/\w/.test(sql[j] ?? "")) j++;
      const name = sql.slice(i + 1, j);
      if (!(name in params)) return ["error: missing parameter " + name];
      let n = order.indexOf(name);
      if (n === -1) { order.push(name); n = order.length - 1; }
      out += "$" + (n + 1);
      i = j;
      continue;
    }
    out += ch;
    i++;
  }
  return [out, JSON.stringify(order.map((n) => params[n]))];
}
