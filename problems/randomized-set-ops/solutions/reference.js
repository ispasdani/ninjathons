function randomizedSet(ops, vals) {
  const present = new Set();
  let vi = 0;
  const out = [];
  for (const op of ops) {
    if (op === 0) {
      const x = vals[vi++];
      if (present.has(x)) out.push(0);
      else {
        present.add(x);
        out.push(1);
      }
    } else if (op === 1) {
      const x = vals[vi++];
      if (present.has(x)) {
        present.delete(x);
        out.push(1);
      } else out.push(0);
    } else {
      out.push(Math.min(...present));
    }
  }
  return out;
}
