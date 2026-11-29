function hitCounter(ops, times) {
  const hits = [];
  const out = [];
  let ti = 0;
  for (const op of ops) {
    const t = times[ti++];
    if (op === 0) hits.push(t);
    else {
      const lo = t - 300;
      while (hits.length && hits[0] <= lo) hits.shift();
      out.push(hits.length);
    }
  }
  return out;
}
