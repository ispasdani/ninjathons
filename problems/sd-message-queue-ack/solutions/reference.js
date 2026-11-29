function messageQueue(ops, vals) {
  const q = [], out = [];
  let vi = 0;
  for (const op of ops) {
    if (op === 0) q.push(vals[vi++]);
  else if (op === 1) out.push(q.length ? q.shift() : -1);
    else out.push(q.length ? q[0] : -1);
  }
  return out;
}
