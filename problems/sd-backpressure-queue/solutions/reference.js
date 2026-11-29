function backpressure(capacity, ops, vals) {
  const q = [];
  let vi = 0;
  const out = [];
  for (const op of ops) {
    if (op === 0) {
      if (q.length < capacity) { q.push(vals[vi++]); out.push(1); }
      else { vi++; out.push(0); }
    } else out.push(q.length ? q.shift() : -1);
  }
  return out;
}
