function freqStack(ops, vals) {
  const freq = new Map();
  const buckets = new Map();
  let maxF = 0;
  let vi = 0;
  const out = [];
  for (const op of ops) {
    if (op === 0) {
      const v = vals[vi++];
      const f = (freq.get(v) || 0) + 1;
      freq.set(v, f);
      if (!buckets.has(f)) buckets.set(f, []);
      buckets.get(f).push(v);
      maxF = Math.max(maxF, f);
    } else {
      const stack = buckets.get(maxF);
      const v = stack.pop();
      freq.set(v, freq.get(v) - 1);
      out.push(v);
      if (!stack.length) maxF--;
    }
  }
  return out;
}
