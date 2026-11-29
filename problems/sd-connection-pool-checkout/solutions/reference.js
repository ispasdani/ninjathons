function connectionPool(size, ops, ids) {
  const free = new Set();
  for (let i = 0; i < size; i++) free.add(i);
  const out = [];
  let ii = 0;
  for (const op of ops) {
    if (op === 0) {
      if (free.size === 0) out.push(-1);
      else {
        let conn = Infinity;
        for (const x of free) if (x < conn) conn = x;
        free.delete(conn);
        out.push(conn);
      }
    } else {
      const conn = ids[ii++];
      if (conn >= 0 && conn < size) free.add(conn);
    }
  }
  return out;
}
