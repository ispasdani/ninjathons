function findMany(dataJson, queryJson) {
  const rows = JSON.parse(dataJson);
  const q = JSON.parse(queryJson);
  const test = (row, where) => Object.entries(where ?? {}).every(([key, cond]) => {
    if (key === "AND") return cond.every((w) => test(row, w));
    if (key === "OR") return cond.some((w) => test(row, w));
    if (key === "NOT") return !test(row, cond);
    const v = row[key];
    if (cond === null || typeof cond !== "object") return v === cond;
    return Object.entries(cond).every(([op, arg]) => {
      if (op === "equals") return v === arg;
      if (op === "not") return v !== arg;
      if (op === "in") return arg.includes(v);
      if (op === "notIn") return !arg.includes(v);
      if (op === "lt") return v !== null && v < arg;
      if (op === "lte") return v !== null && v <= arg;
      if (op === "gt") return v !== null && v > arg;
      if (op === "gte") return v !== null && v >= arg;
      const s = typeof v === "string" ? (cond.mode === "insensitive" ? v.toLowerCase() : v) : null;
      const a = typeof arg === "string" ? (cond.mode === "insensitive" ? arg.toLowerCase() : arg) : arg;
      if (op === "contains") return s !== null && s.includes(a);
      if (op === "startsWith") return s !== null && s.startsWith(a);
      if (op === "endsWith") return s !== null && s.endsWith(a);
      if (op === "mode") return true;
      return false;
    });
  });
  let result = rows.filter((r) => test(r, q.where));
  const orders = q.orderBy ? (Array.isArray(q.orderBy) ? q.orderBy : [q.orderBy]) : [];
  if (orders.length) {
    result = result.map((r, i) => [r, i]).sort((a, b) => {
      for (const o of orders) {
        const [k, dir] = Object.entries(o)[0];
        const x = a[0][k], y = b[0][k];
        if (x === y) continue;
        if (x === null) return 1;
        if (y === null) return -1;
        return (x < y ? -1 : 1) * (dir === "desc" ? -1 : 1);
      }
      return a[1] - b[1];
    }).map((p) => p[0]);
  }
  result = result.slice(q.skip ?? 0, q.take === undefined ? undefined : (q.skip ?? 0) + q.take);
  if (q.select) result = result.map((r) => Object.fromEntries(Object.keys(q.select).filter((k) => q.select[k]).map((k) => [k, r[k]])));
  return JSON.stringify(result);
}
