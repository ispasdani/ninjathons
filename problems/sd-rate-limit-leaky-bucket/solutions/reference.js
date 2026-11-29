function leakyBucket(capacity, leakPerTick, ops, ticks) {
  let level = 0, last = 0;
  const out = [];
  for (let i = 0; i < ops.length; i++) {
    const t = ticks[i];
    if (t > last) {
      level = Math.max(0, level - (t - last) * leakPerTick);
      last = t;
    }
    const ok = ops[i] === 0 && level + 1 <= capacity;
    out.push(ok);
    if (ok) level++;
  }
  return out;
}
