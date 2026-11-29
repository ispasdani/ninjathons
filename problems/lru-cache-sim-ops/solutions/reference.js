function lruCache(capacity, ops, keys, values) {
  const map = new Map();
  const out = [];
  for (let i = 0; i < ops.length; i++) {
    const op = ops[i];
    const k = keys[i];
    if (op === 0) {
      if (!map.has(k)) out.push(-1);
      else {
        const v = map.get(k);
        map.delete(k);
        map.set(k, v);
        out.push(v);
      }
    } else {
      const v = values[i];
      if (map.has(k)) map.delete(k);
      map.set(k, v);
      if (map.size > capacity) {
        const first = map.keys().next().value;
        map.delete(first);
      }
    }
  }
  return out;
}
