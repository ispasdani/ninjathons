function tokenBucket(capacity, refillPerTick, ops, ticks) {
  let tokens = capacity, last = 0;
  const out = [];
  for (let i = 0; i < ops.length; i++) {
    const t = ticks[i];
    if (t > last) {
      tokens = Math.min(capacity, tokens + (t - last) * refillPerTick);
      last = t;
    }
    const ok = ops[i] === 0 && tokens >= 1;
    out.push(ok);
    if (ok) tokens--;
  }
  return out;
}
