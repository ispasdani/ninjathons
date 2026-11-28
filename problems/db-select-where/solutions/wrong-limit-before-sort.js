function selectRows(columns, rows, select, where, orderBy, limit) {
  const idx = Object.fromEntries(columns.map((c, i) => [c, i]));
  let result = rows;
  if (where) {
    const conds = where.split(" AND ").map((c) => c.split(" "));
    const test = { "=": (a, b) => a === b, "!=": (a, b) => a !== b, "<": (a, b) => a < b, "<=": (a, b) => a <= b, ">": (a, b) => a > b, ">=": (a, b) => a >= b };
    result = result.filter((row) => conds.every(([col, op, val]) => test[op](row[idx[col]], Number(val))));
  }
  if (limit >= 0) result = result.slice(0, limit);
  if (orderBy) {
    const [col, dir] = orderBy.split(" ");
    const sign = dir === "DESC" ? -1 : 1;
    result = result.map((row, i) => [row, i]).sort((a, b) => sign * (a[0][idx[col]] - b[0][idx[col]]) || a[1] - b[1]).map((x) => x[0]);
  }
  const pick = select[0] === "*" ? columns.map((_, i) => i) : select.map((c) => idx[c]);
  return result.map((row) => pick.map((i) => row[i]));
}
