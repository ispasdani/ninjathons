function ttlCache(ops, keys, values, times, ttl) {
  const cache = new Map();
  const out = [];
  let ki = 0, vi = 0, ti = 0;
  for (const op of ops) {
    if (op === 0) {
      const k = keys[ki++], v = values[vi++], t = times[ti++];
      cache.set(k, [v, t + ttl]);
    } else {
      const k = keys[ki++], t = times[ti++];
      const e = cache.get(k);
      out.push(e && t < e[1] ? e[0] : -1);
    }
  }
  return out;
}
